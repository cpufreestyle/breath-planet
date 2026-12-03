package com.spatialfab.app.content

import android.app.Activity
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.platform.LocalContext
import com.pico.spatial.ui.design.PicoTheme
import com.spatialfab.app.STAGE_IMMERSION_DEFAULT
import com.spatialfab.app.game.BreathApp
import com.spatialfab.app.game.RayDispatch
import com.spatialfab.app.game.SpatialStage
import com.spatialfab.app.game.VirtualAim
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

/** 带上这个 extra 启动就直接打开 Stage，供自动化验收和快捷入口使用。 */
const val EXTRA_AUTO_STAGE = "breath_auto_stage"

/** 带上这个 extra 启动 = 开舞台后自动跑完整一轮整理（开始 → 拿起 → 装箱 → 结算）。 */
const val EXTRA_AUTO_ROUND = "breath_auto_round"

/** 带上这个 extra 启动 = 房间就绪后把灯光整体调亮 N 倍（--ef breath_light 2），首帧即生效。 */
const val EXTRA_LIGHT = "breath_light"

/** 自动一轮里每次「拿起 / 装箱」之间的间隔（毫秒）。 */
private const val AUTO_ROUND_STEP_MS = 1500L

/**
 * planar 容器里的 HUD：只负责显示与「确认」按钮，3D 场景在 [BreathSpace]。
 *
 * 状态放在 [BreathApp]，所以这里没有本地 remember——两棵 Compose 树必须共享同一份回合状态。
 */
@Composable
fun HomePage() {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    // 自动化 / 快捷入口：am start --ez breath_auto_stage true 直接进舞台，
    // 不依赖空间窗口里点不中的坐标注入。
    LaunchedEffect(Unit) {
        val intent = (context as? Activity)?.intent
        if (intent?.getBooleanExtra(EXTRA_AUTO_STAGE, false) == true && !SpatialStage.alive) {
            SpatialStage.open(context)
        }
        val autoRound = intent?.getBooleanExtra(EXTRA_AUTO_ROUND, false) == true
        val lightBoost = intent?.getFloatExtra(EXTRA_LIGHT, 0f) ?: 0f
        // 舞台打开后 `input tap` 会被 3D 窗口吃掉，所以整轮验收也只能用 extra 驱动。
        if (autoRound || lightBoost > 0f) {
            delay(3000) // 等 Stage 把 3D 树 compose 出来，空间音频才挂得上
            // 房间 GLB 在模拟器上要几十秒才解析完，等遗物挂上再动手（最多等 3 分钟）
            var waitedMs = 0L
            while ((BreathApp.scene?.relicCount() ?: 0) == 0 && waitedMs < 180_000) {
                delay(1000)
                waitedMs += 1000
            }
            if (lightBoost > 0f) BreathApp.scene?.setLightBoost(lightBoost)
        }
        if (autoRound) {
            BreathApp.start()
            // confirm 交替执行「拿起 → 装箱」，直到最后一件装箱触发结算退出循环
            while (BreathApp.state.isSorting) {
                delay(AUTO_ROUND_STEP_MS)
                BreathApp.confirm("auto_round")
            }
        }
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
            audioMode = if (BreathApp.spatial?.ready == true) "空间音频" else "平面音效",
            immersion = STAGE_IMMERSION_DEFAULT,
            stageAlive = SpatialStage.alive,
            stageResult = SpatialStage.lastResult,
            onEnterSpace = { scope.launch { SpatialStage.open(context) } },
        )
    }
}
