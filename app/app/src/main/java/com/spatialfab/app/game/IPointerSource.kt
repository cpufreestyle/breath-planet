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
 * FullSpace 手柄 / 手势射线源（真机与模拟器 Stage 用）。
 *
 * 射线直接用 SDK 算好的 `HandAim`（食指指向射线）而不是自己拿 INDEX_TIP 位置推方向：
 * 前者是系统眼手交互用的同一条射线，命中区域与用户看到的指针一致。
 * 右手优先，左手兜底；确认动作来源：任一只手捏合上升沿，或任一只手柄 trigger 上升沿。
 */
class RayPointerSource(private val referenceEntity: Entity) : IPointerSource {
    override val label: String = "眼手射线"

    private val state = mutableStateOf<PointerPose?>(null)
    private var triggerHeld = false
    private var pinchHeld = false
    private var confirmEdge = false

    @Composable
    fun bind() {
        val handProvider = remember { HandTrackingProvider() }
        val handListener = remember {
            DataListener<HandTrackingData> { data ->
                val aim = data.rightAim?.takeIf { it.isReady } ?: data.leftAim?.takeIf { it.isReady } ?: return@DataListener
                val aimPose = aim.aimPose ?: return@DataListener
                val pos = referenceEntity.convertPositionFrom(aimPose.position, null)
                val rot = referenceEntity.convertRotationFrom(aimPose.rotation, null)
                state.value = PointerPose(pos, rot.rotateVector(Vector3.BACK), rot)

                val pinching = (data.rightPinch?.pinchValue ?: 0f) >= PINCH_ON || (data.leftPinch?.pinchValue ?: 0f) >= PINCH_ON
                if (pinching && !pinchHeld) confirmEdge = true
                pinchHeld = pinching
            }
        }
        val controllerProvider = remember { ControllerTrackingProvider() }
        val controllerListener = remember {
            DataListener<ControllerTrackingData> { data ->
                val tracked = data.right ?: data.left ?: return@DataListener
                val pos = referenceEntity.convertPositionFrom(tracked.position, null)
                val rot = referenceEntity.convertRotationFrom(tracked.rotation, null)
                state.value = PointerPose(pos, rot.rotateVector(Vector3.BACK), rot)
            }
        }
        val actionListener = remember {
            object : ControllerTrackingProvider.ControllerActionListener {
                override fun onControllerAction(action: ControllerActionData) {
                    val pressed = action.right.triggerPressed || action.left.triggerPressed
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

    companion object {
        /** pinchValue 0..1，超过这个比例算一次捏合按下。 */
        private const val PINCH_ON = 0.6f
    }
}

/** 只需要起点与方向的射线查询；[VirtualAim] 用它绕开 Quat 构造。 */
data class AimRay(val position: Vector3, val direction: Vector3)

/**
 * 模拟器"虚拟头显"：Windows 侧没有 pico-cli 注入真实眼手位姿，
 * 广播 AIM（yaw/pitch 度）等效转头、TAP 等效捏合，走与真机完全相同的 rayCast 链路。
 */
object VirtualAim {
    const val EYE_HEIGHT = 1.6f

    @Volatile
    var ray: AimRay? = null
        private set

    /** 当前朝向（度），HUD 方向按钮在此基础上增减。 */
    private var yawDeg = 0.0
    private var pitchDeg = -20.0

    private val tapPending = java.util.concurrent.atomic.AtomicBoolean(false)

    init {
        rebuild()
    }

    fun aim(yaw: Double, pitch: Double) {
        yawDeg = yaw
        pitchDeg = pitch
        rebuild()
    }

    /** HUD 方向按钮：增量转头（度），pitch 限制在 ±85 防止翻转。 */
    fun turn(dyaw: Double, dpitch: Double) {
        aim(yawDeg + dyaw, (pitchDeg + dpitch).coerceIn(-85.0, 85.0))
    }

    private fun rebuild() {
        val yaw = Math.toRadians(yawDeg)
        val pitch = Math.toRadians(pitchDeg)
        ray = AimRay(
            Vector3(0f, EYE_HEIGHT, 0f),
            Vector3(
                (Math.sin(yaw) * Math.cos(pitch)).toFloat(),
                Math.sin(pitch).toFloat(),
                (-Math.cos(yaw) * Math.cos(pitch)).toFloat(),
            ),
        )
    }

    fun requestTap() = tapPending.set(true)

    fun consumeTap(): Boolean = tapPending.getAndSet(false)
}
