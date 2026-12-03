package com.minimalxr.app.game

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

data class MinimalPose(val position: Vector3, val direction: Vector3, val rotation: Quat)

/**
 * 最小 XR 测试包的输入源。
 *
 * - FullSpace（真机）下取手柄姿势 / 食指姿势，扳机按下产生一次确认
 * - planar（模拟器）下 pose 恒为 null，由 UI 的点击兜底
 */
class MinimalPointer {
    val label: String = "ray_or_click"

    /** 参考实体：场景装配后由 [bindScene] 注入，必须已挂进场景。 */
    private var referenceEntity: Entity? = null

    fun bindScene(entity: Entity) {
        referenceEntity = entity
    }

    /** 诊断：最近一次原始输入样本，区分「无数据」与「坐标转换失败」。 */
    var lastRawSample: String = "none"
        private set

    private val state = mutableStateOf<MinimalPose?>(null)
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
                state.value = MinimalPose(pos, rot.rotateVector(Vector3.BACK), rot)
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
                state.value = MinimalPose(pos, rot.rotateVector(Vector3.BACK), rot)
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

    fun currentPose(): MinimalPose? = state.value

    fun consumeConfirm(): Boolean {
        val v = confirmEdge
        confirmEdge = false
        return v
    }
}
