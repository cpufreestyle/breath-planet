package com.spatialfab.app.content

import android.os.SystemClock
import android.util.Log
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.platform.LocalContext
import com.pico.spatial.core.ecs.Entity
import com.pico.spatial.core.ecs.simulation.CollisionCastHitMode
import com.pico.spatial.core.ecs.simulation.CollisionGroup
import com.pico.spatial.core.platform.SpatialBuild
import com.pico.spatial.core.math.Vector3
import com.pico.spatial.ui.foundation.content.SpatialView
import com.spatialfab.app.game.BreathApp
import com.spatialfab.app.game.CRYSTAL_MODEL_PATHS
import com.spatialfab.app.game.EventLog
import com.spatialfab.app.game.RayPointerSource
import com.spatialfab.app.game.ROOM_MODEL_PATH
import com.spatialfab.app.game.SortScene
import com.spatialfab.app.game.SpatialAudioBus
import com.spatialfab.app.game.SpatialStage
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

private var frameCounter = 0

/** 没有位姿时（模拟器/自动化验收），手里的遗物悬停在这个胸前固定点。 */
private val CARRY_ANCHOR_FALLBACK = Vector3(0f, 1.15f, -0.85f)

/**
 * Stage（FullSpace）里的 3D 舞台：房间 + 32 件遗物 + 4 个分类箱，射线拾取。
 *
 * HUD 不在这里——它留在 planar `DefaultWindowContainer`，两边通过 [BreathApp] 共享状态。
 * 每 300 帧打一次 `SPACE_TICK`，因为 `HandTrackingProvider` 的数据是异步到达的，
 * 只在 `initial` 里记一次 `poseAvailable` 会永远记成 false。
 *
 * 音频也在这里：箱子是点声源，空间音频必须挂在 Stage 的实体上。
 */
@Composable
fun BreathSpace() {
    val context = LocalContext.current
    val scene = remember { SortScene() }
    val pointer = remember { RayPointerSource(scene.root) }
    val spatialAudio = remember { SpatialAudioBus() }
    // 房间 GLB（144MB 原件压到 22.4MB）解一次要好几秒，水晶虽小也是解 GLB，
    // 都放在 IO 线程解完再于 update（渲染循环）里挂载
    var pendingRoom by remember { mutableStateOf<Entity?>(null) }
    var pendingCrystals by remember { mutableStateOf<List<Pair<Int, Entity>>?>(null) }
    // update 回调在模拟器上每秒被调上千次而不是跟随 vsync，计时必须用真实时钟
    val lastFrame = remember { longArrayOf(0L) }
    pointer.bind()

    LaunchedEffect(Unit) {
        val loaded = withContext(Dispatchers.IO) {
            scene.loadModel(context, ROOM_MODEL_PATH) to
                CRYSTAL_MODEL_PATHS.mapIndexedNotNull { slot, path ->
                    scene.loadModel(context, path)?.let { slot to it }
                }
        }
        pendingRoom = loaded.first
        pendingCrystals = loaded.second
    }

    DisposableEffect(Unit) {
        onDispose {
            SpatialStage.markDead()
            if (BreathApp.spatial === spatialAudio) BreathApp.unbindSpatial()
            BreathApp.bindScene(null)
            scene.destroy()
        }
    }

    SpatialView(
        initial = { content, _ ->
            SpatialStage.markAlive()
            BreathApp.bindScene(scene)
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
                entities = scene.relicCount(),
                hasScene = scene.root.scene != null,
                pointerLabel = pointer.label,
                pointerHasPose = pointer.currentPose() != null,
            )
        },
        update = { _, _ ->
            pendingRoom?.let {
                scene.attachRoom(it)
                BreathApp.syncTotal(scene.relicCount())
                EventLog.itemListed(scene.relicCount())
                pendingRoom = null
            }
            pendingCrystals?.let { list ->
                list.forEach { (slot, model) -> scene.attachCrystal(model, slot) }
                BreathApp.syncTotal(scene.relicCount())
                EventLog.itemListed(scene.relicCount())
                pendingCrystals = null
            }
            val frame = frameCounter++
            val now = SystemClock.elapsedRealtime()
            // 模拟器回调是"突发+长停顿"，dt 不设上限才能让用时等于真实墙钟（渲染停顿也是玩家真实等待）
            val dt = if (lastFrame[0] == 0L) 1f / 60f else (now - lastFrame[0]) / 1000f
            lastFrame[0] = now
            BreathApp.tick(dt)
            val state = BreathApp.state

            // 手里的遗物跟随射线锚点；没有位姿时退回胸前固定点，自动化验收靠它
            val pose = pointer.currentPose()
            val anchor = pose?.let {
                Vector3(
                    it.position.x + it.direction.x * 0.5f,
                    it.position.y + it.direction.y * 0.5f,
                    it.position.z + it.direction.z * 0.5f,
                )
            } ?: CARRY_ANCHOR_FALLBACK
            scene.updateCarry(anchor)
            scene.tickAnims(dt)

            if (frame % 1500 == 0) {
                Log.i(
                    "BREATH_",
                    "SPACE_TICK frame=$frame poseAvailable=${pose != null} phase=${state.phase} " +
                        "carried=${state.carried} sorted=${state.sortedCount}/${state.total} " +
                        "spatialAudio=${spatialAudio.ready} plays=${spatialAudio.plays} " +
                        "error=${spatialAudio.lastError}",
                )
            }

            val svScene = scene.root.scene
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
                when {
                    hit == null -> EventLog.inputAnomaly("rayCast fired but hit nothing")
                    // 空手 → 拿起遗物；手里有货 → 看着箱子放进去
                    scene.relicIndexAt(hit.entity) >= 0 ->
                        BreathApp.pick(scene.relicIndexAt(hit.entity), "ray")
                    else -> {
                        val box = scene.boxIndexAt(hit.entity)
                        if (box >= 0) {
                            if (state.carried != null) BreathApp.sortInto(box, "ray")
                            else EventLog.inputAnomaly("rayCast hit box with empty hand")
                        } else {
                            EventLog.inputAnomaly("rayCast hit non-relic entity")
                        }
                    }
                }
            }
        },
    )
}
