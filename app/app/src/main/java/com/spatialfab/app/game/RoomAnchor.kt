package com.spatialfab.app.game

import android.util.Log
import com.pico.spatial.core.ecs.Entity
import com.pico.spatial.core.ecs.TransformComponent
import com.pico.spatial.core.math.Vector3
import com.pico.spatial.sense.base.AnchorUpdate
import com.pico.spatial.sense.plane.PlaneAnchor
import com.pico.spatial.sense.plane.PlaneOrientation
import com.pico.spatial.sense.plane.PlaneTrackingManager
import com.pico.spatial.sense.base.SemanticLabelType
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.launch

/**
 * 房间地面锚定——把虚拟房间落到「你的真实地板」上。
 *
 * ## 为什么是这一层
 *
 * 墙透光（见 [RoomShell]）解决了"看得见真房间"，但房间本身还钉在世界原点
 * （`ROOM_POSITION = (0,0,0)`）。那意味着它是"贴在脸上"的一个盒子，
 * 而不是"放在你家地板上"的一间屋子。**放到地板上，才是字面意义上的嵌套。**
 *
 * ## 怎么做到
 *
 * PICO Spatial SDK 的 `PlaneTrackingManager` 会持续上报语义平面锚点
 * （`PlaneAnchor`），带 `semantics`（FLOOR / TABLE / WALL…）与
 * `planeOrientation`。我们取**朝上且语义为 FLOOR** 的最大平面，
 * 把房间 holder 的 Y 对齐到它的中心高度，并按平面朝向旋转房间，
 * 让虚拟房间的墙贴着真实房间的墙转。
 *
 * ## 降级策略（重要）
 *
 * 官方样例明确注明空间感知**仅真机可用**，模拟器上没有平面锚点。
 * 所以：
 *
 *  - 没权限 / 没平面 / 状态异常 → 房间留在原点，一切照旧，**不崩不卡**；
 *  - 拿到地面 → 只移动房间 holder，不动遗物与箱子的局部坐标（它们是房间的子节点，跟着走）。
 *
 * 真机上现场可查：adb logcat | grep BREATH_ANCHOR
 */
class RoomAnchor {

    /** 房间在真实地板上的落位结果。 */
    data class FloorPlacement(
        val position: Vector3,
        val yawDegrees: Float,
        val sizeMeters: Float,
    )

    /** 已解析出的地面落位；null = 还没拿到（模拟器 / 无权限 / 还没扫到地面）。 */
    @Volatile
    var floor: FloorPlacement? = null
        private set

    /** 扫描状态，供 UI / 广播查询。 */
    @Volatile
    var trackingState: String = "IDLE"
        private set

    private var scope: CoroutineScope? = null
    private var subscription: com.pico.spatial.core.lifecycle.Cancellable? = null
    private var boxHomes: List<Vector3> = emptyList()
    private var onBoxes: ((BoxSeat) -> Unit)? = null
    private var lastSeat: BoxSeat? = null

    /** 语义平面的最新快照：uuid -> 锚点。 */
    private val planes = HashMap<String, PlaneAnchor>()

    /**
     * 启动平面扫描。
     *
     * @param onFloor 拿到可用地面时的回调（主线程），参数是落位结果
     * @param onFail 启动失败时的回调（主线程），参数是原因
     */
    fun start(
        boxHomes: List<Vector3>,
        onFloor: (FloorPlacement) -> Unit,
        onBoxes: (BoxSeat) -> Unit,
        onFail: (String) -> Unit,
    ) {
        stop()
        this.boxHomes = boxHomes
        this.onBoxes = onBoxes
        scope = CoroutineScope(Dispatchers.Main.immediate + SupervisorJob())

        try {
            PlaneTrackingManager.start()
            trackingState = "STARTED"
        } catch (t: Throwable) {
            // 模拟器 / 无 SPATIAL_DATA 权限 / 设备不支持
            trackingState = "START_FAILED"
            Log.w(TAG, "start failed: ${t.toString()}")
            onFail(t.toString())
            return
        }

        subscription = PlaneTrackingManager.subscribeAnchorUpdate { update: AnchorUpdate<PlaneAnchor> ->
            val scope = this.scope ?: return@subscribeAnchorUpdate
            scope.launch {
                when (update.event) {
                    AnchorUpdate.Event.ADDED, AnchorUpdate.Event.UPDATED -> {
                        val anchor = update.anchor
                        planes[anchor.anchorUUID.toString()] = anchor
                        publishBoxes()
                        tryResolveFloor(onFloor)
                    }
                    AnchorUpdate.Event.REMOVED -> {
                        planes.remove(update.anchor.anchorUUID.toString())
                        publishBoxes()
                    }
                    else -> {}
                }
            }
        }
        EventLog.anchorState("subscribe", trackingState, planes.size)
    }

    /** 停止扫描（释放资源）。 */
    fun stop() {
        try {
            subscription?.cancel()
        } catch (_: Throwable) {
        }
        subscription = null
        try {
            PlaneTrackingManager.stop()
        } catch (_: Throwable) {
        }
        scope?.cancel()
        scope = null
        onBoxes = null
        lastSeat = null
        planes.clear()
        if (trackingState != "START_FAILED") trackingState = "STOPPED"
    }

    /**
     * 从当前平面快照里挑出「朝上的地板」，算成房间落位。
     *
     * 选择规则：
     *  - 语义为 FLOOR（或 UNKNOWN 但朝上）
     * - 朝向为 HORIZONTAL_UPWARD
     * - 面积最大的一块（boundingBoxSize 面积）
     */
    private fun tryResolveFloor(onFloor: (FloorPlacement) -> Unit) {
        var best: PlaneAnchor? = null
        var bestArea = 0f
        for (anchor in planes.values) {
            if (!isFloorLike(anchor)) continue
            val size = anchor.boundingBoxSize
            val area = size.x * size.y
            if (area > bestArea) {
                bestArea = area
                best = anchor
            }
        }
        val anchor = best ?: return
        val t = anchor.transform
        val placement = FloorPlacement(
            position = Vector3(t.position.x, t.position.y, t.position.z),
            yawDegrees = yawOf(t),
            sizeMeters = kotlin.math.sqrt(bestArea),
        )
        floor = placement
        trackingState = "FLOOR_LOCKED"
        EventLog.anchorFloor(
            x = placement.position.x,
            y = placement.position.y,
            z = placement.position.z,
            yaw = placement.yawDegrees,
            size = placement.sizeMeters,
            planes = planes.size,
        )
        onFloor(placement)
    }

    /** 有桌子就把箱子放到桌上，否则贴着真实地板的高度。 */
    private fun publishBoxes() {
        val homes = boxHomes
        val callback = onBoxes ?: return
        if (homes.isEmpty()) return
        val samples = planes.values.map { anchor ->
            val size = anchor.boundingBoxSize
            val position = anchor.transform.position
            PlaneSample(
                semantics = anchor.semantics,
                orientation = anchor.planeOrientation,
                x = position.x,
                y = position.y,
                z = position.z,
                area = size.x * size.y,
            )
        }
        val seat = MrPlacement.seatBoxes(samples, homes) ?: return
        val previous = lastSeat
        if (previous != null && previous.surface == seat.surface && !seatMoved(previous, seat)) return
        lastSeat = seat
        EventLog.mrBoxes(seat.surface, seat.positions.firstOrNull()?.y ?: 0f)
        callback(seat)
    }

    private fun seatMoved(before: BoxSeat, after: BoxSeat): Boolean {
        if (before.positions.size != after.positions.size) return true
        return before.positions.zip(after.positions).any { (left, right) ->
            val dx = left.x - right.x
            val dy = left.y - right.y
            val dz = left.z - right.z
            dx * dx + dy * dy + dz * dz > 0.0004f
        }
    }

    /** 是不是一块可以当地板用的朝上平面。 */
    private fun isFloorLike(anchor: PlaneAnchor): Boolean {
        val orientationOk = anchor.planeOrientation == PlaneOrientation.HORIZONTAL_UPWARD
        val semanticsOk = anchor.semantics == SemanticLabelType.FLOOR ||
            anchor.semantics == SemanticLabelType.UNKNOWN
        return orientationOk && semanticsOk
    }

    /** 从变换里取 yaw（度）。EulerAngles 的分量是弧度，这里转成度。 */
    private fun yawOf(transform: com.pico.spatial.core.math.Transform): Float {
        return try {
            Math.toDegrees(transform.rotation.yaw.toDouble()).toFloat()
        } catch (t: Throwable) {
            0f
        }
    }

    /**
     * 把房间 holder 落到真实地板上。
     *
     * @param holder 挂 GLB 的房间实体（[SortScene.attachRoom] 里建的那个）
     * @param placement 落位信息
     * @param keepOriginalRotation 保留房间自身朝向（只降高度）——房间是照着网页版摆的，
     *        硬转会让人找不到"桌面墙在正前方"；默认只对齐高度与位置。
     */
    fun applyTo(holder: Entity, placement: FloorPlacement, keepOriginalRotation: Boolean = true) {
        val tc = holder.components.get<TransformComponent>() ?: return
        tc.position = Vector3(
            placement.position.x,
            placement.position.y,
            placement.position.z,
        )
        if (!keepOriginalRotation && placement.yawDegrees != 0f) {
            try {
                // EulerAngles 分量是弧度；setEulerAngles 是本 SDK 设置朝向的正路
                val yawRad = Math.toRadians(placement.yawDegrees.toDouble()).toFloat()
                tc.setEulerAngles(com.pico.spatial.core.math.EulerAngles(0f, yawRad, 0f))
            } catch (t: Throwable) {
                Log.w(TAG, "rotate failed: ${t.toString()}")
            }
        }
        EventLog.anchorApplied(
            x = placement.position.x,
            y = placement.position.y,
            z = placement.position.z,
            yaw = placement.yawDegrees,
        )
    }

    companion object {
        private const val TAG = "BREATH_ANCHOR"

        /** 判定"这块平面能不能当地板"的纯逻辑，抽出来便于单测。 */
        fun isUsableFloor(
            semantics: SemanticLabelType,
            orientation: PlaneOrientation,
        ): Boolean =
            orientation == PlaneOrientation.HORIZONTAL_UPWARD &&
                (semantics == SemanticLabelType.FLOOR || semantics == SemanticLabelType.UNKNOWN)
    }
}
