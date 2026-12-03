package com.spatialfab.app.game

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
import com.pico.spatial.tracking.hand.HandJoint
import com.pico.spatial.tracking.hand.HandTrackingData
import com.pico.spatial.tracking.hand.HandTrackingProvider

/** 射线起点与方向。 */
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
 * 按官方 sample_raycast.md 的 getPointer() 结构实现。
 */
/**
 * FullSpace 下的手柄 / 手势射线源。
 *
 * `referenceEntity` 必须是**已经挂进场景**的实体（例如 SpatialView 的 root）：
 * `convertPositionFrom(pos, null)` 是把世界坐标转成该实体所在 SpatialContainer 的空间，
 * 游离实体没有容器，转换得不到正确结果。
 */
class RayPointerSource : IPointerSource {
    override val label: String = "射线"

    /**
     * 参考实体：在场景装配后由 [bindScene] 注入。
     * 必须挂进场景，`convertPositionFrom` 才有正确的目标空间。
     */
    var referenceEntity: Entity? = null

    fun bindScene(entity: Entity) {
        referenceEntity = entity
    }

    private val state = mutableStateOf<PointerPose?>(null)
    private var triggerHeld = false
    private var confirmEdge = false

    @Composable
    fun bind() {
        val handProvider = remember { HandTrackingProvider() }
        val handListener = remember {
            DataListener<HandTrackingData> { data ->
                val right = data.right ?: return@DataListener
                val tip = right[HandJoint.Index.INDEX_TIP]
                lastRawSample = "hand tip=${tip.position}"
                val ref = referenceEntity ?: return@DataListener
                val pos = ref.convertPositionFrom(tip.position, null)
                val rot = ref.convertRotationFrom(tip.rotation, null)
                state.value = PointerPose(pos, rot.rotateVector(Vector3.BACK), rot)
            }
        }
        val controllerProvider = remember { ControllerTrackingProvider() }
        val controllerListener = remember {
            DataListener<ControllerTrackingData> { data ->
                val right = data.right ?: return@DataListener
                lastRawSample = "controller pos=${right.position}"
                val ref = referenceEntity ?: return@DataListener
                val pos = ref.convertPositionFrom(right.position, null)
                val rot = ref.convertRotationFrom(right.rotation, null)
                state.value = PointerPose(pos, rot.rotateVector(Vector3.BACK), rot)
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

    override fun consumeConfirm(): Boolean {
        val v = confirmEdge
        confirmEdge = false
        return v
    }
}
