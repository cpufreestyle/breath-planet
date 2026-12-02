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
}

/**
 * 模拟器与 planar 容器专用的点击输入源。
 *
 * Spatial SDK 的 `ControllerTrackingProvider` / `HandTrackingProvider` 都标注 `@RequiredFullSpace`，
 * 在 planar 容器里拿不到数据；Compose 点击在任何容器都能工作，所以它是默认实现。
 */
class ClickPointerSource : IPointerSource {
    override val label: String = "点击"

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
class RayPointerSource(private val referenceEntity: Entity) : IPointerSource {
    override val label: String = "射线"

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
                val pos = referenceEntity.convertPositionFrom(tip.position, null)
                val rot = referenceEntity.convertRotationFrom(tip.rotation, null)
                state.value = PointerPose(pos, rot.rotateVector(Vector3.BACK), rot)
            }
        }
        val controllerProvider = remember { ControllerTrackingProvider() }
        val controllerListener = remember {
            DataListener<ControllerTrackingData> { data ->
                val right = data.right ?: return@DataListener
                val pos = referenceEntity.convertPositionFrom(right.position, null)
                val rot = referenceEntity.convertRotationFrom(right.rotation, null)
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

    override fun currentPose(): PointerPose? = state.value

    override fun consumeConfirm(): Boolean {
        val v = confirmEdge
        confirmEdge = false
        return v
    }
}
