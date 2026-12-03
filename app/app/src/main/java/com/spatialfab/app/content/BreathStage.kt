package com.spatialfab.app.content

import android.util.Log
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.foundation.layout.padding
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import com.pico.spatial.core.ecs.simulation.CollisionCastHitMode
import com.pico.spatial.core.ecs.simulation.CollisionGroup
import com.pico.spatial.core.platform.SpatialBuild
import com.pico.spatial.ui.foundation.content.SpatialView
import com.spatialfab.app.game.BreathGameState
import com.spatialfab.app.game.BreathScene
import com.spatialfab.app.game.ClickPointerSource
import com.spatialfab.app.game.IPointerSource
import com.spatialfab.app.game.EventLog
import com.spatialfab.app.game.consumeLastLit
import com.spatialfab.app.game.lightStar
import com.spatialfab.app.game.tick

private var frameCounter = 0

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
    onRayStarHit: (Int) -> Unit,
    pointer: IPointerSource,
) {
    val scene = remember { BreathScene() }

    DisposableEffect(Unit) {
        onDispose { scene.destroy() }
    }

    Box(modifier = Modifier.fillMaxSize().background(Color(0xFF0B1020))) {
        SpatialView(
            modifier = Modifier.fillMaxSize(),
            initial = { content, _ ->
                scene.assemble()
                content.addEntity(scene.root)
                EventLog.xrReady(
                    isSpatial = SpatialBuild.isSpatialPlatform(),
                    entities = 1 + scene.stars.size,
                    hasScene = scene.root.scene != null,
                    pointerLabel = pointer.label,
                    pointerHasPose = pointer.currentPose() != null,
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
                val pose = pointer.currentPose()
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
                            next = state.lightStar(idx)
                        } else {
                            EventLog.inputAnomaly("rayCast hit non-star entity")
                        }
                    }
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

        // HUD：居中的卡片。注意：不用「整层 clickable」——它会吞掉按钮与开关的点击。
        // 改为在 HUD 内部提供显式可点区域（标题下方空白带 + 测试入口），
        // 既保留按钮/开关，也让 Playing 态容易点中。
        BreathGameScreen(
            state = state,
            onStart = onStart,
            onToggleMute = onToggleMute,
            onPointerTap = onTap,
            modifier = Modifier.align(Alignment.BottomCenter).padding(bottom = 40.dp),
        )
    }
}
