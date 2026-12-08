package com.spatialfab.app.content

import android.app.Activity
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.platform.LocalContext
import com.pico.spatial.ui.design.PicoTheme
import com.pico.spatial.ui.platform.containers.LocalSpatialNavigator
import com.spatialfab.app.ALBUM_WINDOW_ID
import com.spatialfab.app.game.BreathApp
import com.spatialfab.app.game.EventLog
import com.spatialfab.app.game.RemoteCommands
import com.spatialfab.app.game.RayDispatch
import com.spatialfab.app.game.SpatialStage
import com.spatialfab.app.game.VirtualAim
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

/** 带上这个 extra 启动就直接打开 Stage，供自动化验收和快捷入口使用。 */
const val EXTRA_AUTO_STAGE = "breath_auto_stage"

/** 正常启动直接进入 Full Space；平面窗口只保留一条工具条。 */
const val EXTRA_PLANAR_ONLY = "breath_planar_only"

/** 显式打开模拟器方向键、确认条和场景码，正式演示默认关闭。 */
const val EXTRA_DEBUG_HUD = "breath_debug_hud"

/** 带上这个 extra 启动 = 开舞台后自动跑完整一轮整理（开始 → 拿起 → 装箱 → 结算）。 */
const val EXTRA_AUTO_ROUND = "breath_auto_round"

/** 带上这个 extra 启动 = 房间就绪后把灯光整体调亮 N 倍（--ef breath_light 2），首帧即生效。 */
const val EXTRA_LIGHT = "breath_light"

/**
 * 带上这个 extra 启动 = 墙透明度（--ef breath_shell_alpha 0.2，0..1）。
 * 1 = 完全不透明（原始的"不透明盒子"），0 = 全透明。
 */
const val EXTRA_SHELL_ALPHA = "breath_shell_alpha"

/** 带上这个 extra 启动 = 直接打开遗物手账体积窗（多窗口取证用）。 */
const val EXTRA_OPEN_ALBUM = "breath_open_album"

/** 自动一轮里每次「拿起 / 装箱」之间的间隔（毫秒）。 */
private const val AUTO_ROUND_STEP_MS = 1500L

/**
 * planar 容器里的 HUD：显示 + 瞄准盘 + 自动化入口。
 *
 * 3D 场景在 [BreathSpace]（DefaultStage），状态走 [BreathApp] 单例。
 * planar 窗口在模拟器上还有副产物：它是应用的帧管线起搏器——SPR 冻结时
 * Stage 的帧回调会停，planar 窗口活着 Choreographer 就持续驱动两棵树的 update。
 */
@Composable
fun HomePage() {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val navigator = LocalSpatialNavigator.current
    // 多窗口入口：打开遗物手账体积窗（独立 Activity，只读 BreathApp 单例）
    val openAlbum = {
        navigator.openWindowContainer(id = ALBUM_WINDOW_ID, tag = null, bundle = null)
        EventLog.windowOpened(ALBUM_WINDOW_ID)
        Unit
    }
    // 自动化取证：启动参数直接打开手账（广播在 FullSpace 下 planar 接收器可能已销毁）
    LaunchedEffect(Unit) {
        EventLog.windowOpened("HomePage_composed")
        if ((context as? Activity)?.intent?.getBooleanExtra(EXTRA_OPEN_ALBUM, false) == true) {
            openAlbum()
        }
    }
    LaunchedEffect(Unit) {
        val intent = (context as? Activity)?.intent
        val enterDirectly = intent?.getBooleanExtra(EXTRA_PLANAR_ONLY, false) != true
        if ((enterDirectly || intent?.getBooleanExtra(EXTRA_AUTO_STAGE, false) == true) && !SpatialStage.alive) {
            SpatialStage.open(context)
        }
        val autoRound = intent?.getBooleanExtra(EXTRA_AUTO_ROUND, false) == true
        val lightBoost = intent?.getFloatExtra(EXTRA_LIGHT, 0f) ?: 0f
        // 与 BreathSpace 内那份 Stage 自动入口共用一个闸门：
        // 真机上 planar 与 Stage 哪个能 compose 不确定，只让先到的那份跑。
        val claimed = AutoRoundGate.claim()
        // 舞台打开后 `input tap` 会被 3D 窗口吃掉，所以整轮验收也只能用 extra 驱动。
        if (claimed && (autoRound || lightBoost > 0f)) {
            if (!SpatialStage.alive) SpatialStage.open(context)
            delay(3000) // 等 Stage 把 3D 树 compose 出来，空间音频才挂得上
            // 房间 GLB 在模拟器上要几十秒才解析完，等遗物挂上再动手（最多等 3 分钟）
            var waitedMs = 0L
            while ((BreathApp.scene?.relicCount() ?: 0) == 0 && waitedMs < 180_000) {
                delay(1000)
                waitedMs += 1000
            }
            if (lightBoost > 0f) BreathApp.scene?.setLightBoost(lightBoost)
        }
        if (claimed && autoRound) {
            BreathApp.start()
            // 先等进门三次呼吸，再交替「拿起 → 装箱」，最后等告别两次呼吸才出结算
            while (BreathApp.roundInProgress()) {
                delay(AUTO_ROUND_STEP_MS)
                if (BreathApp.state.isSorting) BreathApp.confirm("auto_round")
            }
        }
    }
    // adb 遥控打开手账：navigator 是 CompositionLocal，只能在这里读
    DisposableEffect(context, openAlbum) {
        val receiver = object : BroadcastReceiver() {
            override fun onReceive(ctx: Context, intent: Intent) {
                if (intent.action == RemoteCommands.ACTION_ALBUM) openAlbum()
            }
        }
        context.registerReceiver(
            receiver,
            IntentFilter(RemoteCommands.ACTION_ALBUM),
            Context.RECEIVER_EXPORTED,
        )
        onDispose { context.unregisterReceiver(receiver) }
    }
    DisposableEffect(Unit) {
        // 只回收平面音效；空间音频的生命周期跟着 Stage（BreathSpace）走
        onDispose { BreathApp.audio.release() }
    }

    PicoTheme {
        BreathGameScreen(
            state = BreathApp.state,
            onStart = { BreathApp.start() },
            onToggleMute = { BreathApp.toggleMute() },
            // 确认：优先对 VirtualAim 射线做 rayCast（模拟器可玩的真实拾取链路），
            // 场景还没准备好（scene/ray 为 null 或 root 失效）时退回自动拿
            onPointerTap = {
                val scene = BreathApp.scene
                val ray = VirtualAim.ray
                if (scene == null || ray == null || !RayDispatch.fire(scene, ray)) {
                    BreathApp.confirm("hud_tap")
                }
            },
            onAimTurn = { dyaw, dpitch -> VirtualAim.turn(dyaw, dpitch) },
            onSceneCode = { BreathApp.applySceneCode(it) },
            audioMode = if (BreathApp.spatial?.ready == true) "空间音频" else "平面音效",
            immersion = com.spatialfab.app.STAGE_IMMERSION_DEFAULT,
            stageAlive = SpatialStage.alive,
            stageResult = SpatialStage.lastResult,
            onEnterSpace = { scope.launch { SpatialStage.open(context) } },
            onOpenAlbum = openAlbum,
            onShrink = {
                if (SpatialStage.alive) scope.launch { navigator.closeStage() }
                else navigator.minimizeWindowContainer()
            },
            onEnlarge = {
                if (SpatialStage.alive) navigator.restoreWindowContainer()
                else scope.launch { SpatialStage.open(context) }
            },
            onClose = {
                scope.launch {
                    navigator.closeStage()
                    navigator.closeWindowContainer()
                }
            },
            debugControls = (context as? Activity)?.intent?.getBooleanExtra(EXTRA_DEBUG_HUD, false) == true,
            reaction = BreathApp.reaction,
        )
    }
}
