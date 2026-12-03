package com.spatialfab.app.game

import android.util.Log
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import com.pico.spatial.core.ecs.Entity
import com.pico.spatial.core.math.Quat
import com.pico.spatial.core.math.Vector3
import com.pico.spatial.tracking.DataProvider.DataListener
import com.pico.spatial.tracking.controller.ControllerActionData
import com.pico.spatial.tracking.controller.ControllerTrackingData
import com.pico.spatial.tracking.controller.ControllerTrackingProvider
import com.pico.spatial.tracking.hand.HandTrackingData
import com.pico.spatial.tracking.hand.HandTrackingProvider

/**
 * 射线起点与方向。
 *
 * [position]/[rotation] 是 SDK 给的**原始世界坐标**，
 * 坐标转换推迟到使用点做（见 [IPointerSource.convertPose]）——
 * 监听器里长期持有场景 Entity 引用，场景重建后那个引用就失效了，
 * 会在 native 层报 `Entity ... invalid at nativeConvertPositionFrom`。
 */
data class PointerPose(val position: Vector3, val direction: Vector3, val rotation: Quat)

/**
 * 输入源抽象。
 *
 * 任务书要求「把输入拆开，不要绑死在某个输入 SDK」。三个实现：
 *  - [ClickPointerSource]：planar 容器内的 Compose 点击，模拟器 100% 可用，M1/M2 默认。
 *  - [RayPointerSource]：FullSpace 下的手柄/手势射线（真机用）。
 */
interface IPointerSource {
    /** 当前射线起点与方向；用不到射线的实现返回 null。 */
    fun currentPose(): PointerPose?
    /** 本帧是否有一次「确认」边沿。 */
    fun consumeConfirm(): Boolean
    /** 供 UI 显示当前输入模式。 */
    val label: String
    /** 诊断：最近一次原始输入样本（用于现场排障）。 */
    val lastRawSample: String

    /**
     * 用**当下仍然活着的**场景实体把原始射线坐标转到场景空间。
     * 返回 null 表示没有可用的射线。
     */
    fun convertPose(reference: Entity): PointerPose?
}

/**
 * 模拟器与 planar 容器专用的点击输入源。
 *
 * Spatial SDK 的 `ControllerTrackingProvider` / `HandTrackingProvider` 都标注 `@RequiredFullSpace`，
 * 在 planar 容器里拿不到数据；Compose 点击在任何容器都能工作，所以它是默认实现。
 */
class ClickPointerSource : IPointerSource {
    override val label: String = "点击"
    override val lastRawSample: String = "n/a (tap)"

    override fun convertPose(reference: Entity): PointerPose? = null

    private var confirmed = false

    override fun currentPose(): PointerPose? = null

    override fun consumeConfirm(): Boolean {
        val v = confirmed
        confirmed = false
        return v
    }

    /** 由 UI 的 onClick 调用。 */
    fun onClick() {
        confirmed = true
    }
}

/**
 * FullSpace 手柄 / 手势射线源（真机用）。
 *
 * 射线直接用 SDK 算好的 `HandAim.aimPose`（眼手交互那条射线），
 * 而不是自己拿 INDEX_TIP 的位置反推方向 —— 前者就是系统指针用的同一条射线，
 * 命中区域和用户看到的准星一致。
 *
 * 确认动作两个来源：右手捏合上升沿（pinchValue >= 0.6）或右手柄扳机上升沿。
 */
/**
 * FullSpace 下的手柄 / 手势射线源。
 *
 * `referenceEntity` 必须是**已经挂进场景**的实体（例如 SpatialView 的 root）：
 * `convertPositionFrom(pos, null)` 是把世界坐标转成该实体所在 SpatialContainer 的空间，
 * 游离实体没有容器，转换得不到正确结果。
 */
class RayPointerSource : IPointerSource {
    override val label: String = "眼手射线"

    /** SDK 给的原始世界坐标，转换推迟到使用点做。 */
    private val rawState = mutableStateOf<PointerPose?>(null)

    private val state = mutableStateOf<PointerPose?>(null)
    private var triggerHeld = false
    private var pinchHeld = false
    private var confirmEdge = false
    private var warnedInvalid = false

    @Composable
    fun bind() {
        val handProvider = remember { HandTrackingProvider() }
        val handListener = remember {
            DataListener<HandTrackingData> { data ->
                val aim = data.rightAim ?: return@DataListener
                if (!aim.isReady) return@DataListener
                val aimPose = aim.aimPose
                lastRawSample = "hand aim=${aimPose.position}"
                rawState.value = PointerPose(aimPose.position, Vector3.BACK, aimPose.rotation)

                // 捏合上升沿 = 一次确认
                val pinching = (data.rightPinch?.pinchValue ?: 0f) >= PINCH_ON
                if (pinching && !pinchHeld) confirmEdge = true
                pinchHeld = pinching
            }
        }
        val controllerProvider = remember { ControllerTrackingProvider() }
        val controllerListener = remember {
            DataListener<ControllerTrackingData> { data ->
                val right = data.right ?: return@DataListener
                lastRawSample = "controller pos=${right.position}"
                rawState.value = PointerPose(right.position, Vector3.BACK, right.rotation)
            }
        }
        val actionListener = remember {
            object : ControllerTrackingProvider.ControllerActionListener {
                override fun onControllerAction(action: ControllerActionData) {
                    val pressed = action.right.triggerPressed
                    if (pressed && !triggerHeld) confirmEdge = true
                    triggerHeld = pressed
                }
            }
        }
        DisposableEffect(Unit) {
            handProvider.start()
            handProvider.addListener(handListener)
            controllerProvider.start()
            controllerProvider.addListener(controllerListener)
            controllerProvider.addControllerActionListener(actionListener)
            onDispose {
                handProvider.removeListener(handListener)
                handProvider.stop()
                controllerProvider.removeListener(controllerListener)
                controllerProvider.removeControllerActionListener(actionListener)
                controllerProvider.stop()
            }
        }
    }

    /**
     * 诊断信息：区分「没收到任何手柄/手势数据」与「收到数据但坐标转换失败」。
     * 真机排障时这两个问题的处置完全不同。
     */
    override var lastRawSample: String = "none"
        private set

    override fun currentPose(): PointerPose? = state.value

    override fun convertPose(reference: Entity): PointerPose? {
        val raw = rawState.value ?: return null
        // 参考实体可能已随场景重建失效，先挡一道，
        // 否则 native 层会刷 `Entity ... invalid at nativeConvertPositionFrom`。
        if (!reference.valid) {
            if (!warnedInvalid) {
                warnedInvalid = true
                Log.w("BREATH_", "INPUT_ANOMALY reference entity invalid, pose dropped")
            }
            return null
        }
        val pos = reference.convertPositionFrom(raw.position, null)
        val rot = reference.convertRotationFrom(raw.rotation, null)
        return PointerPose(pos, rot.rotateVector(Vector3.BACK), rot)
    }

    override fun consumeConfirm(): Boolean {
        val v = confirmEdge
        confirmEdge = false
        return v
    }

    companion object {
        /** pinchValue 0..1，超过这个比例算一次捏合按下。 */
        private const val PINCH_ON = 0.6f
    }
}
