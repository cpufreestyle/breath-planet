package com.spatialfab.app.content

import android.app.Activity
import android.os.SystemClock
import android.util.Log
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.IntSize
import com.pico.spatial.core.ecs.Entity
import com.pico.spatial.core.ecs.TransformComponent
import com.pico.spatial.core.math.Vector3
import com.pico.spatial.core.platform.SpatialBuild
import com.pico.spatial.ui.foundation.content.SpatialView
import com.pico.spatial.ui.platform.containers.LocalSpatialNavigator
import com.spatialfab.app.ALBUM_WINDOW_ID
import com.spatialfab.app.game.AimRay
import com.spatialfab.app.game.BreathApp
import com.spatialfab.app.game.CRYSTAL_MODEL_PATHS
import com.spatialfab.app.game.EventLog
import com.spatialfab.app.game.ROOM_MODEL_PATH
import com.spatialfab.app.game.RayDispatch
import com.spatialfab.app.game.RayPointerSource
import com.spatialfab.app.game.RoomShell
import com.spatialfab.app.game.SortScene
import com.spatialfab.app.game.SpatialAudioBus
import com.spatialfab.app.game.SpatialStage
import com.spatialfab.app.game.VirtualAim
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.async
import kotlinx.coroutines.delay
import kotlinx.coroutines.withContext

private const val HUD_ID = "breath_hud"
private var frameCounter = 0

/** Stage 内自动一轮的步进间隔（毫秒）。 */
private const val STAGE_AUTO_STEP_MS = 1500L

/**
 * 进程级闸门：自动一轮只允许被启动一次。
 *
 * planar 容器（HomePage）和 Stage 容器（BreathSpace）各有一份自动入口，
 * 真机上哪个能被 compose 是不确定的。两边都抢同一个闸门，就不会出现
 * 两个循环各发一次 confirm、把「拿起/装箱」节奏打乱。
 */
internal object AutoRoundGate {
    private val claimed = java.util.concurrent.atomic.AtomicBoolean(false)
    fun claim(): Boolean = claimed.compareAndSet(false, true)
}

/** 没有位姿时（模拟器/自动化验收），手里的遗物悬停在这个胸前固定点。 */
private val CARRY_ANCHOR_FALLBACK = Vector3(0f, 1.15f, -0.85f)

/**
 * Full Space Stage 里的 3D 舞台：房间 + 32 件遗物 + 4 个分类箱，射线拾取。
 *
 * HUD 用 AttachmentPanel 挂进场景——Full Space 里独立的 2D 覆盖层不会出现在场景中；
 * 状态走 [BreathApp] 单例，广播遥控（RemoteCommands）与 HUD 按钮同源。
 * 每 300 帧打一次 SPACE_TICK：HandTrackingProvider 数据异步到达，只在 initial 记
 * poseAvailable 会永远记成 false。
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
    // 官方 SpatialView 约定：update 只在「内部 Compose state 变化」时被调用，
    // 不是每帧回调。我们在 update 里只改 ECS（TransformComponent / enabled），
    // 不改 Compose state → 场景稳定后 SDK 就不再调用 update，动画和手持跟随停摆。
    // 按官方样例（每次 update 写 currentTime / roll）做心跳：写 Compose state
    // 让 update 自己维持下一次调用。这是「逐帧动画」的正确驱动方式。
    var framePulse by remember { mutableFloatStateOf(0f) }
    pointer.bind()

    // GLB 解码在 IO 线程独立于帧管线：即使模拟器上 Stage 帧回调冻结，加载也能完成，
    // 帧恢复后 update 里直接挂载。合并时误删过这段，房间/遗物会永远不出现。
    //
    // 房间与三颗水晶并行解码：串行时是 91.7 + 6.5 + 4.7 + 4.4 ≈ 107s，
    // 并行后总耗时约等于最慢的那一个（房间），省掉后面三段的串行等待。
    LaunchedEffect(Unit) {
        val roomJob = async(Dispatchers.IO) { scene.loadModel(context, ROOM_MODEL_PATH) }
        val crystalJob = async(Dispatchers.IO) {
            CRYSTAL_MODEL_PATHS.mapIndexedNotNull { slot, path ->
                scene.loadModel(context, path)?.let { slot to it }
            }
        }
        pendingRoom = roomJob.await()
        pendingCrystals = crystalJob.await()
    }

    DisposableEffect(Unit) {
        onDispose {
            SpatialStage.markDead()
            if (BreathApp.spatial === spatialAudio) BreathApp.unbindSpatial()
            BreathApp.bindScene(null)
            BreathApp.audio.release()
            scene.destroy()
        }
    }

    // FullSpace 下 planar 容器往往不 compose，真正的 HUD 是场景内这份 AttachmentPanel。
    // 手账入口必须在这里也挂一份，否则按钮看得见但点不动。
    val albumNavigator = LocalSpatialNavigator.current
    val openAlbum = {
        albumNavigator.openWindowContainer(id = ALBUM_WINDOW_ID, tag = null, bundle = null)
        EventLog.windowOpened(ALBUM_WINDOW_ID)
        Unit
    }

    // Stage 内自动一轮兜底。
    //
    // 为什么需要第二份：真机 Full Space 下 planar 容器可能整层不加载，
    // HomePage 里那套 extra 驱动的自动逻辑就跟着失效——HUD 又没显示的话，
    // 现场会彻底卡死、连"3D 到底动没动"都看不到。
    // 这里挂在 Stage 上：只要 3D 舞台起来了就能自动跑完一轮，能录屏。
    // 用进程级闸门保证 planar / Stage 两个入口只跑一次，不双倍操作。
    LaunchedEffect(Unit) {
        val intent = (context as? Activity)?.intent ?: return@LaunchedEffect
        val autoRound = intent.getBooleanExtra(EXTRA_AUTO_ROUND, false)
        val lightBoost = intent.getFloatExtra(EXTRA_LIGHT, 0f)
        if (!autoRound && lightBoost <= 0f) return@LaunchedEffect
        if (!AutoRoundGate.claim()) return@LaunchedEffect
        EventLog.stageAutoRound(if (autoRound) "round" else "light_only")
        // 房间 GLB 解析完、遗物挂上才动手（模拟器慢，真机快）
        var waitedMs = 0L
        while ((BreathApp.scene?.relicCount() ?: 0) == 0 && waitedMs < 180_000) {
            delay(1000)
            waitedMs += 1000
        }
        if (lightBoost > 0f) BreathApp.scene?.setLightBoost(lightBoost)
        if (autoRound) {
            BreathApp.start()
            while (BreathApp.roundInProgress()) {
                delay(STAGE_AUTO_STEP_MS)
                if (BreathApp.state.isSorting) BreathApp.confirm("stage_auto")
            }
        }
    }

    SpatialView(
        attachments = {
            AttachmentPanel(HUD_ID, size = IntSize(1400, 900)) {
                BreathGameScreen(
                    state = BreathApp.state,
                    onStart = { BreathApp.start() },
                    onToggleMute = { BreathApp.toggleMute() },
                    // 确认：优先对 VirtualAim 射线做 rayCast（模拟器可玩的真实拾取链路），
                    // 场景还没准备好（scene/ray 为 null 或 root 失效）时退回自动拿
                    onPointerTap = {
                        val boundScene = BreathApp.scene
                        val ray = VirtualAim.ray
                        if (boundScene == null || ray == null || !RayDispatch.fire(boundScene, ray)) {
                            BreathApp.confirm("hud_tap")
                        }
                    },
                    onAimTurn = { dyaw, dpitch -> VirtualAim.turn(dyaw, dpitch) },
                    onSceneCode = { BreathApp.applySceneCode(it) },
                    audioMode = if (BreathApp.spatial?.ready == true) "空间音频" else "平面音效",
                    onOpenAlbum = openAlbum,
                    modifier = Modifier.fillMaxSize(),
                )
            }
        },
        initial = { content, attachments ->
            SpatialStage.markAlive()
            BreathApp.bindScene(scene)
            content.addEntity(scene.root)
            // 实体进了场景才能挂音频组件
            val audioError = spatialAudio.attach(scene, context)
            if (audioError == null) {
                BreathApp.bindSpatial(spatialAudio)
                // 房间底噪：进房间就有，随装箱进度一起变弱
                spatialAudio.startRoomTone()
            } else {
                EventLog.spatialAudio(ready = false, sources = 0, error = audioError)
            }
            // HUD 面板实体挂进场景（官方 stage 模板的做法），位置在视线前上方，不挡桌面遗物
            val hudEntity = attachments.entity(HUD_ID)
            hudEntity?.apply {
                components.get<TransformComponent>()?.apply {
                    position = Vector3(0f, 1.35f, -1.2f)
                }
                content.addEntity(this)
            }
            // 现场关键证据：entity=missing 说明 AttachmentPanel 没生成实体，真机上 HUD 会是黑的
            EventLog.hudMounted(
                id = HUD_ID,
                entityFound = hudEntity != null,
                position = "0,1.35,-1.2",
            )
            EventLog.xrReady(
                isSpatial = SpatialBuild.isSpatialPlatform(),
                entities = scene.relicCount(),
                hasScene = scene.root.scene != null,
                pointerLabel = pointer.label,
                pointerHasPose = pointer.currentPose() != null,
            )
        },
        update = { _, _ ->
            // 心跳：写 Compose state，让 SDK 在下一次重组时再次调用 update。
            // 没有它，稳定的场景不会再触发 update（官方 add-3d-content 文档的约定）。
            framePulse += 1f
            pendingRoom?.let {
                // 墙透明度可由启动参数覆盖（--ef breath_shell_alpha 0.2），真机上换 alpha 重启即可对比
                val alpha = (context as? Activity)?.intent?.getFloatExtra(EXTRA_SHELL_ALPHA, -1f) ?: -1f
                scene.attachRoom(it, if (alpha >= 0f) alpha else RoomShell.DEFAULT_ALPHA)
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

            // 手里的遗物跟随射线锚点；没有位姿时退回胸前固定点，自动化验收靠它。
            // VirtualAim：模拟器广播 AIM 设置的虚拟眼手射线，与真机走同一条 rayCast 链路
            val pose = pointer.currentPose()
            val ray = pose?.let { AimRay(it.position, it.direction) } ?: VirtualAim.ray
            val anchor = ray?.let {
                Vector3(
                    it.position.x + it.direction.x * 0.5f,
                    it.position.y + it.direction.y * 0.5f,
                    it.position.z + it.direction.z * 0.5f,
                )
            } ?: CARRY_ANCHOR_FALLBACK
            scene.updateCarry(anchor)
            scene.tickAnims(dt)

            if (frame % 300 == 0) {
                Log.i(
                    "BREATH_",
                    "SPACE_TICK frame=$frame poseAvailable=${pose != null} raySet=${ray != null} phase=${state.phase} " +
                        "carried=${state.carried} sorted=${state.sortedCount}/${state.total} " +
                        "ritual=${BreathApp.ritual} " +
                        "env=${scene.envScaleNow()} " +
                        "spatialAudio=${spatialAudio.ready} plays=${spatialAudio.plays} " +
                        "error=${spatialAudio.lastError}",
                )
            }

            val svScene = scene.root.scene
            if (svScene != null && pointer.consumeConfirm() && pose != null) {
                RayDispatch.fire(scene, AimRay(pose.position, pose.direction))
            } else if (svScene != null && VirtualAim.consumeTap() && ray != null) {
                RayDispatch.fire(scene, ray)
            }
        },
    )
}
