package com.spatialfab.app.content

import android.util.Log
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.ui.platform.LocalContext
import androidx.compose.runtime.remember
import androidx.compose.foundation.layout.padding
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import com.pico.spatial.core.ecs.simulation.CollisionCastHitMode
import com.pico.spatial.core.ecs.simulation.CollisionGroup
import com.pico.spatial.core.platform.SpatialBuild
import androidx.compose.ui.unit.IntSize
import com.pico.spatial.core.ecs.TransformComponent
import com.pico.spatial.core.math.Vector3
import com.pico.spatial.ui.foundation.content.SpatialView
import com.spatialfab.app.game.BreathGameState
import com.spatialfab.app.game.BreathScene
import com.spatialfab.app.game.ClickPointerSource
import com.spatialfab.app.game.IPointerSource
import com.spatialfab.app.game.SpatialAudioBus
import com.spatialfab.app.game.EventLog
import com.spatialfab.app.game.consumeLastLit
import com.spatialfab.app.game.lightStar
import com.spatialfab.app.game.tick

private const val HUD_ID = "breath_hud"
private var frameCounter = 0
private var lastRawSample = "none"

/**
 * 呼吸星球舞台：3D 场景 + HUD。
 *
 * - 3D（呼吸球、6 颗星）在 `SpatialView` 里程序生成，不下载素材
 * - HUD 走普通 Compose 层，叠在 `SpatialView` 之上
 *   （实测 `attachments` 参数在 PICO Emulator 6.3.0 上不渲染，改用覆盖层是等价且可靠的做法）
 * - 计时在 `update` 回调里用固定步长累加，输入源可替换
 *
 * @param onTap 一次「确认」动作。planar / 模拟器下由点击产生，真机由射线命中产生。
 */
@Composable
fun BreathStage(
    state: BreathGameState,
    onStateChange: (BreathGameState) -> Unit,
    onStart: () -> Unit,
    onToggleMute: () -> Unit,
    onTap: () -> Unit,
    onHudTap: () -> Unit,
    onRayStarHit: (Int) -> Unit,
    onSpatialStarHit: (Int) -> Unit,
    pointer: IPointerSource,
    spatialAudio: SpatialAudioBus? = null,
) {
    val scene = remember { BreathScene() }
    // LocalContext 必须在 Composable 作用域取，不能在 SpatialView 的 initial lambda 里取
    val appContext = LocalContext.current

    DisposableEffect(Unit) {
        onDispose { scene.destroy() }
    }

    Box(modifier = Modifier.fillMaxSize().background(Color(0xFF0B1020))) {
        SpatialView(
            modifier = Modifier.fillMaxSize(),
            attachments = {
                AttachmentPanel(HUD_ID, size = IntSize(1400, 900)) {
                    BreathGameScreen(
                        state = state,
                        onStart = onStart,
                        onToggleMute = onToggleMute,
                        onPointerTap = onHudTap,
                        modifier = Modifier.fillMaxSize(),
                    )
                }
            },
            initial = { content, attachments ->
                scene.assemble()
                content.addEntity(scene.root)

                // 空间音频：必须在实体进场景之后挂，否则拿不到 fd
                spatialAudio?.let { bus ->
                    bus.attach(scene, appContext)?.let { reason ->
                        Log.w("BreathStage", "spatial audio unavailable, fallback to flat: $reason")
                    }
                }

                // Stage（Full Space）里 2D Compose 不会自己出现在场景中，
                // 必须把 AttachmentPanel 生成的实体挂进 3D 场景（官方 stage 模板的做法）。
                attachments.entity(HUD_ID)?.apply {
                    components.get<TransformComponent>()?.apply {
                        position = Vector3(0f, -0.18f, 0.10f)
                    }
                    content.addEntity(this)
                }
                EventLog.xrReady(
                    isSpatial = SpatialBuild.isSpatialPlatform(),
                    entities = 1 + scene.stars.size,
                    hasScene = scene.root.scene != null,
                    pointerLabel = pointer.label,
                    pointerHasPose = pointer.currentPose() != null,
                    rawSample = pointer.lastRawSample,
                )
                if (!SpatialBuild.isSpatialPlatform()) {
                    EventLog.inputAnomaly("not spatial platform: 3D scene cannot render")
                }
            },
            update = { _, _ ->
                val frame = frameCounter++
                var next = state.tick(1f / 60f)
                scene.updateBreath(next.breathPhase)

                // 射线拾取：只有 FullSpace 下手柄/手势 Provider 才有 pose
                val svScene = scene.root.scene
                // 坐标转换在这里做：scene.root 一定是活的，
                // 避免监听器里长期持有 Entity 引用导致 native 层报 invalid entity。
                val pose = pointer.convertPose(scene.root)
                if (pose != null && svScene != null && pointer.consumeConfirm()) {
                    val hits = svScene.rayCast(
                        pose.position,
                        pose.direction,
                        10f,
                        CollisionCastHitMode.NEAREST,
                        CollisionGroup(CollisionGroup.COLLISION_GROUP_DEFAULT),
                        scene.root,
                    )
                    val hit = hits.results.firstOrNull()
                    if (hit == null) {
                        EventLog.inputAnomaly("rayCast fired but hit nothing")
                    } else {
                        val idx = scene.starIndexOf(hit.entity)
                        if (idx >= 0) {
                            onRayStarHit(idx)
                            onSpatialStarHit(idx)
                            next = state.lightStar(idx)
                        } else {
                            EventLog.inputAnomaly("rayCast hit non-star entity")
                        }
                    }
                }

                if (frame % 300 == 0 && pointer.lastRawSample != lastRawSample) {
                    lastRawSample = pointer.lastRawSample
                    Log.i("BreathStage", "input sample: ${pointer.lastRawSample}")
                }

                if (frame % 900 == 0) {
                    Log.i(
                        "BreathStage",
                        "tick phase=${next.phase} secs=${next.secondsLeft} lit=${next.litStars}",
                    )
                }
                if (next != state) onStateChange(next.consumeLastLit())
            },
        )

        // HUD 已通过 AttachmentPanel 挂进 3D 场景（见上面的 initial 块）。
        // Stage 模式下不能用普通 Compose 覆盖层——2D 内容不会出现在 Full Space 里。
    }
}
