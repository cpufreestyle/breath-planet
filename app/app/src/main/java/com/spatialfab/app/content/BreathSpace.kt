package com.spatialfab.app.content

import android.util.Log
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.remember
import androidx.compose.ui.platform.LocalContext
import com.pico.spatial.core.ecs.simulation.CollisionCastHitMode
import com.pico.spatial.core.ecs.simulation.CollisionGroup
import com.pico.spatial.core.platform.SpatialBuild
import com.pico.spatial.ui.foundation.content.SpatialView
import com.spatialfab.app.game.BreathApp
import com.spatialfab.app.game.BreathScene
import com.spatialfab.app.game.EventLog
import com.spatialfab.app.game.RayPointerSource
import com.spatialfab.app.game.SpatialAudioBus
import com.spatialfab.app.game.SpatialStage

private var frameCounter = 0

/**
 * Stage（FullSpace）里的 3D 舞台：呼吸球 + 6 颗星，世界米制坐标，眼手射线拾取。
 *
 * HUD 不在这里——它留在 planar `DefaultWindowContainer`，两边通过 [BreathApp] 共享状态。
 * 每 300 帧打一次 `SPACE_TICK`，因为 `HandTrackingProvider` 的数据是异步到达的，
 * 只在 `initial` 里记一次 `poseAvailable` 会永远记成 false。
 *
 * 音频也在这里：星星是点声源，所以空间音频必须挂在 Stage 的实体上。
 * 透视混合度在 [SpatialStage.open] 的 bundle 里给（`Main.kt` 的 `Stage(immersion = ...)`
 * 只登记不建容器）；播放中再改要 `SpatialContainerManager`，它是 internal，应用侧调不到。
 */
@Composable
fun BreathSpace() {
    val context = LocalContext.current
    val scene = remember { BreathScene(world = true) }
    val pointer = remember { RayPointerSource(scene.root) }
    val spatialAudio = remember { SpatialAudioBus() }
    pointer.bind()

    DisposableEffect(Unit) {
        onDispose {
            SpatialStage.markDead()
            if (BreathApp.spatial === spatialAudio) BreathApp.unbindSpatial()
            scene.destroy()
        }
    }

    SpatialView(
        initial = { content, _ ->
            SpatialStage.markAlive()
            scene.assemble()
            content.addEntity(scene.root)
            // 实体进了场景才能挂音频组件
            val audioError = spatialAudio.attach(scene, context)
            if (audioError == null) {
                BreathApp.bindSpatial(spatialAudio)
            } else {
                EventLog.spatialAudio(ready = false, sources = 0, error = audioError)
            }
            EventLog.xrReady(
                isSpatial = SpatialBuild.isSpatialPlatform(),
                entities = 1 + scene.stars.size,
                hasScene = scene.root.scene != null,
                pointerLabel = pointer.label,
                pointerHasPose = pointer.currentPose() != null,
            )
        },
        update = { _, _ ->
            val frame = frameCounter++
            BreathApp.tick(1f / 60f)
            val state = BreathApp.state
            scene.updateBreath(state.breathPhase)
            scene.refreshStars(state.lightedSet)

            val svScene = scene.root.scene
            val pose = pointer.currentPose()
            if (frame % 300 == 0) {
                Log.i(
                    "BREATH_",
                    "SPACE_TICK frame=$frame poseAvailable=${pose != null} " +
                        "sceneAttached=${svScene != null} spatial=${SpatialBuild.isSpatialPlatform()} " +
                        "spatialAudio=${spatialAudio.ready} plays=${spatialAudio.plays} " +
                        "pad=${spatialAudio.padPlaying()} padPosMs=${spatialAudio.padPositionMs()} " +
                        "error=${spatialAudio.lastError}",
                )
            }
            if (pose != null && svScene != null && pointer.consumeConfirm()) {
                val hits = svScene.rayCast(
                    pose.position,
                    pose.direction,
                    5f,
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
                        BreathApp.lightStar(idx, "ray")
                    } else {
                        EventLog.inputAnomaly("rayCast hit non-star entity")
                    }
                }
            }
        },
    )
}
