package com.spatialfab.app.content

import android.app.Activity
import android.os.Build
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
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.IntSize
import com.pico.spatial.core.ecs.Entity
import com.pico.spatial.core.ecs.TransformComponent
import com.pico.spatial.core.math.Vector3
import com.pico.spatial.core.platform.SpatialBuild
import com.pico.spatial.ui.foundation.content.SpatialView
import com.pico.spatial.ui.platform.containers.LocalSpatialNavigator
import com.spatialfab.app.ALBUM_WINDOW_ID
import com.spatialfab.app.EMULATOR_UI_WINDOW_ID
import com.spatialfab.app.isPicoEmulator
import com.spatialfab.app.game.AimRay
import com.spatialfab.app.game.BOX_SELECT_FLASH_MS
import com.spatialfab.app.game.BreathApp
import com.spatialfab.app.game.CARRY_TAG_LIFT
import com.spatialfab.app.game.EXTRA_RELIC_PATHS
import com.spatialfab.app.game.DOCK_POSITION
import com.spatialfab.app.game.EventLog
import com.spatialfab.app.game.HoverHighlight
import com.spatialfab.app.game.Phase
import com.spatialfab.app.game.PointerVisuals
import com.spatialfab.app.game.ROOM_MODEL_PATH
import com.spatialfab.app.game.RayDispatch
import com.spatialfab.app.game.RayPointerSource
import com.spatialfab.app.game.RitualBeat
import com.spatialfab.app.game.RoomShell
import com.spatialfab.app.game.SortBox
import com.spatialfab.app.game.SortScene
import com.spatialfab.app.game.SpatialAudioBus
import com.spatialfab.app.game.SpatialStage
import com.spatialfab.app.game.TargetVisualState
import com.spatialfab.app.game.V2FUN_REPLACE_PATHS
import com.spatialfab.app.game.VirtualAim
import com.spatialfab.app.game.boxVisualState
import com.spatialfab.app.game.quickActionCard
import com.spatialfab.app.game.quickCardPosition
import com.spatialfab.app.game.relicVisualState
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.async
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

private const val HUD_ID = "breath_hud"
private const val CARRY_TAG_ID = "carry_tag"
private const val QUICK_CARD_ID = "quick_card"
private val BOX_TAG_IDS = listOf("box_keep", "box_donate", "box_recycle", "box_discard")
private val BOX_TAG_COLORS = listOf(Color(0xFFFFD27F), Color(0xFF7FD8FF), Color(0xFF73D580), Color(0xFF9AA6B8))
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
    // Emulator 6.3.0（pico_spaceos_emulator_x86_64）不渲染 AttachmentPanel、Stage 内
    // Compose 覆盖层也被 FullSpace 忽略（docs/M1-acceptance.md 已记录）：
    // UI 走独立 planar 窗口（Main.kt 注册，下方 LaunchedEffect 打开）；
    // 真机仍是空间 AttachmentPanel，路径不变。检测与 Main 注册共用 isPicoEmulator()
    val emulatorFallback = remember { isPicoEmulator() }
    // 一次性实证日志：现场排查 UI 后端选择时不用猜
    remember {
        Log.i(
            "BREATH_",
            "UI_BACKEND device=${Build.DEVICE} model=${Build.MODEL} " +
                "fingerprint=${Build.FINGERPRINT} emulatorFallback=$emulatorFallback",
        )
    }
    val scene = remember { SortScene() }
    val pointer = remember { RayPointerSource(scene.root) }
    val spatialAudio = remember { SpatialAudioBus() }
    val pointerVisuals = remember { PointerVisuals(scene.root) }
    val hoverHighlight = remember { HoverHighlight(scene.root) }
    // 情境卡与箱标签的 Compose 态放在跨 Activity 单例 [EmulatorUiState] 里：
    // 真机由 AttachmentPanel 读，模拟器由独立 UI 窗口读；只在内容变化时写入
    val prevSorted = remember { intArrayOf(0) }
    val flashBox = remember { intArrayOf(-1) }
    val flashAt = remember { longArrayOf(0L) }
    // 房间 GLB 与 12 件减面后的 V2Fun 遗物 GLB 并行在 IO 线程解码，就绪后于 update 里挂载
    var pendingRoom by remember { mutableStateOf<Entity?>(null) }
    var pendingReplacements by remember { mutableStateOf<Map<String, Entity>>(emptyMap()) }
    var pendingExtras by remember { mutableStateOf<List<Pair<Int, Entity>>?>(null) }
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
        val replaceJobs = V2FUN_REPLACE_PATHS.mapValues { (_, path) ->
            async(Dispatchers.IO) { scene.loadModel(context, path) }
        }
        val extraJob = async(Dispatchers.IO) {
            EXTRA_RELIC_PATHS.mapIndexedNotNull { slot, path ->
                scene.loadModel(context, path)?.let { slot to it }
            }
        }
        pendingReplacements = buildMap {
            replaceJobs.forEach { (key, job) ->
                job.await()?.let { put(key, it) }
            }
        }
        pendingRoom = roomJob.await()
        pendingExtras = extraJob.await()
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
    val scope = rememberCoroutineScope()
    val openAlbum = {
        albumNavigator.openWindowContainer(id = ALBUM_WINDOW_ID, tag = null, bundle = null)
        EventLog.windowOpened(ALBUM_WINDOW_ID)
        Unit
    }

    // 模拟器：打开独立 planar UI 窗口（Emulator 6.3.0 不渲染 AttachmentPanel，
    // Stage 内覆盖层也被 FullSpace 忽略，只有独立窗口可见）。只开一次；
    // 真机不注册该窗口，这段直接跳过。dispose 不关它，与手账窗口互不影响。
    LaunchedEffect(Unit) {
        if (!emulatorFallback) return@LaunchedEffect
        albumNavigator.openWindowContainer(id = EMULATOR_UI_WINDOW_ID, tag = null, bundle = null)
        EventLog.windowOpened(EMULATOR_UI_WINDOW_ID)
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
        modifier = Modifier.fillMaxSize(),
        attachments = {
            // 模拟器不声明面板：AttachmentPanel 实体不会进场景，避免白板遮挡
            if (!emulatorFallback) {
            AttachmentPanel(HUD_ID, size = IntSize(1100, 420)) {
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
                    onShrink = { scope.launch { albumNavigator.closeStage() } },
                    onEnlarge = { albumNavigator.restoreWindowContainer() },
                    onClose = {
                        scope.launch {
                            albumNavigator.closeStage()
                            albumNavigator.closeWindowContainer()
                        }
                    },
                    stageAlive = true,
                    ritualActive = BreathApp.ritual != RitualBeat.None,
                    ritualCue = BreathApp.ritualCue,
                    reaction = BreathApp.reaction,
                    modifier = Modifier.fillMaxSize(),
                )
            }
            BOX_TAG_IDS.forEachIndexed { index, id ->
                AttachmentPanel(id, size = IntSize(260, 90)) {
                    SpatialBoxTag(
                        label = SortBox.values()[index].label,
                        count = BreathApp.state.boxCounts.getOrElse(index) { 0 },
                        color = BOX_TAG_COLORS[index],
                        state = EmulatorUiState.boxStates.getOrElse(index) { TargetVisualState.DEFAULT },
                    )
                }
            }
            AttachmentPanel(CARRY_TAG_ID, size = IntSize(520, 150)) {
                BreathApp.state.carried?.let { index ->
                    SpatialCarryTag(scene.relicName(index), BreathApp.reaction)
                }
            }
            AttachmentPanel(QUICK_CARD_ID, size = IntSize(400, 220)) {
                if (EmulatorUiState.quickCard.visible) SpatialQuickActionCard(EmulatorUiState.quickCard)
            }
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
            // 工具条退到左下手边，不再用一块大菜单遮住房间。
            val hudEntity = attachments.entity(HUD_ID)
            hudEntity?.apply {
                components.get<TransformComponent>()?.apply {
                    position = Vector3(DOCK_POSITION.first, DOCK_POSITION.second, DOCK_POSITION.third)
                }
                content.addEntity(this)
            }
            BOX_TAG_IDS.forEachIndexed { index, id ->
                attachments.entity(id)?.let { tag ->
                    tag.components.get<TransformComponent>()?.position = scene.boxTagPosition(index)
                    content.addEntity(tag)
                }
            }
            attachments.entity(CARRY_TAG_ID)?.let { tag ->
                tag.enabled = false
                content.addEntity(tag)
            }
            attachments.entity(QUICK_CARD_ID)?.let { card ->
                card.enabled = false
                content.addEntity(card)
            }
            // 现场关键证据：entity=missing 说明 AttachmentPanel 没生成实体，真机上 HUD 会是黑的
            EventLog.hudMounted(
                id = HUD_ID,
                entityFound = hudEntity != null,
                position = "${DOCK_POSITION.first},${DOCK_POSITION.second},${DOCK_POSITION.third}",
            )
            EventLog.xrReady(
                isSpatial = SpatialBuild.isSpatialPlatform(),
                entities = scene.relicCount(),
                hasScene = scene.root.scene != null,
                pointerLabel = pointer.label,
                pointerHasPose = pointer.currentPose() != null,
            )
        },
        update = { _, attachments ->
            // 心跳：写 Compose state，让 SDK 在下一次重组时再次调用 update。
            // 没有它，稳定的场景不会再触发 update（官方 add-3d-content 文档的约定）。
            framePulse += 1f
            pendingRoom?.let {
                // 墙透明度可由启动参数覆盖（--ef breath_shell_alpha 0.2），真机上换 alpha 重启即可对比
                val alpha = (context as? Activity)?.intent?.getFloatExtra(EXTRA_SHELL_ALPHA, -1f) ?: -1f
                scene.attachRoom(
                    it,
                    if (alpha >= 0f) alpha else RoomShell.DEFAULT_ALPHA,
                    pendingReplacements,
                )
                BreathApp.syncTotal(scene.relicCount())
                EventLog.itemListed(scene.relicCount())
                pendingRoom = null
                pendingReplacements = emptyMap()
            }
            pendingExtras?.let { list ->
                list.forEach { (slot, model) -> scene.attachExtraRelic(model, slot) }
                BreathApp.syncTotal(scene.relicCount())
                EventLog.itemListed(scene.relicCount())
                pendingExtras = null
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
            val timeSec = now / 1000f
            scene.updateCarry(anchor, timeSec)

            // 每帧 hover：与 confirm 拾取共用 scene.hitTest 的 rayCast 链路；
            // 异常只记日志、当无命中，不打断帧循环
            val hit = ray?.let {
                try {
                    scene.hitTest(it)
                } catch (t: Throwable) {
                    EventLog.inputAnomaly("hover rayCast threw: $t")
                    null
                }
            }
            if (ray != null) pointerVisuals.show(ray, hit?.distance, timeSec) else pointerVisuals.hide()
            val carriedIdx = state.carried
            val hoverRelic = hit?.entity?.let { scene.relicIndexAt(it) }
                ?.takeIf { it >= 0 && it != carriedIdx && !state.sortedSet.contains(it) } ?: -1
            val hoverBox = if (hoverRelic < 0) hit?.entity?.let { scene.boxIndexAt(it) } ?: -1 else -1

            // 指向箱时箱高亮优先（落点目标）；否则手持物 SELECTED 优先于指向其它遗物
            val relicState = relicVisualState(carried = carriedIdx != null, sorted = false, hovered = hoverRelic >= 0)
            when {
                hoverBox >= 0 -> scene.boxWorldCenter(hoverBox)?.let {
                    hoverHighlight.show(it, 0.34f, TargetVisualState.POINTING, timeSec)
                }
                relicState == TargetVisualState.SELECTED && carriedIdx != null -> hoverHighlight.show(
                    anchor,
                    scene.relicRadius(carriedIdx) * 1.3f,
                    relicState,
                    timeSec,
                )
                relicState == TargetVisualState.POINTING -> scene.relicWorldPosition(hoverRelic)?.let {
                    hoverHighlight.show(it, scene.relicRadius(hoverRelic) * 1.3f, relicState, timeSec)
                }
                else -> hoverHighlight.hide()
            }

            // 刚装箱的箱子短暂 SELECTED 闪光；重新开始一轮时清零
            if (state.sortedCount > prevSorted[0]) {
                flashBox[0] = state.lastSorted?.second ?: -1
                flashAt[0] = now
                prevSorted[0] = state.sortedCount
            } else if (state.sortedCount < prevSorted[0]) {
                prevSorted[0] = state.sortedCount
                flashBox[0] = -1
            }
            val newBoxStates = BOX_TAG_IDS.indices.map { i ->
                boxVisualState(
                    count = state.boxCounts.getOrElse(i) { 0 },
                    justFilled = flashBox[0] == i && now - flashAt[0] < BOX_SELECT_FLASH_MS,
                    hovered = hoverBox == i,
                    roundEnded = state.phase == Phase.Ended,
                )
            }
            if (newBoxStates != EmulatorUiState.boxStates) EmulatorUiState.boxStates = newBoxStates

            // 情境快捷操作卡：只在 hover / carry 时出现，落在目标上方并朝玩家让出偏移
            val card = quickActionCard(
                phase = state.phase,
                carriedName = carriedIdx?.let { scene.relicName(it) },
                hoveredRelicName = if (hoverRelic >= 0) scene.relicName(hoverRelic) else null,
                hoveredBoxLabel = if (hoverBox >= 0) SortBox.values()[hoverBox].label else null,
            )
            if (card != EmulatorUiState.quickCard) EmulatorUiState.quickCard = card
            attachments.entity(QUICK_CARD_ID)?.let { panel ->
                panel.enabled = card.visible
                if (card.visible) {
                    val target = when {
                        // 指向箱子时锚到箱标签而不是箱心：标签已抬高（贴地 +0.75），
                        // 卡片再从标签上方起跳，二者不重叠
                        hoverBox >= 0 -> scene.boxTagPosition(hoverBox)
                        hoverRelic >= 0 -> scene.relicWorldPosition(hoverRelic)
                        else -> anchor
                    }
                    val viewer = ray?.position ?: Vector3(0f, VirtualAim.EYE_HEIGHT, 0f)
                    target?.let {
                        val (cx, cy, cz) = quickCardPosition(it.x, it.y, it.z, viewer.x, viewer.y, viewer.z)
                        panel.components.get<TransformComponent>()?.position = Vector3(cx, cy, cz)
                    }
                }
            }

            BOX_TAG_IDS.forEachIndexed { index, id ->
                attachments.entity(id)?.components?.get<TransformComponent>()?.position = scene.boxTagPosition(index)
            }
            attachments.entity(CARRY_TAG_ID)?.let { tag ->
                tag.enabled = carriedIdx != null
                tag.components.get<TransformComponent>()?.position = Vector3(
                    anchor.x,
                    anchor.y + CARRY_TAG_LIFT,
                    anchor.z,
                )
            }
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
