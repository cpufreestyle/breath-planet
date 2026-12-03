package com.spatialfab.app.content

import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import com.pico.spatial.ui.design.PicoTheme
import com.spatialfab.app.STAGE_IMMERSION_DEFAULT
import com.spatialfab.app.game.BreathApp

/**
 * planar 容器里的 HUD：只负责显示与「确认」按钮，3D 场景在 [BreathSpace]。
 *
 * 状态放在 [BreathApp]，所以这里没有本地 remember——两棵 Compose 树必须共享同一份回合状态。
 */
@Composable
fun HomePage() {
    DisposableEffect(Unit) {
        // 只回收平面音效；空间音频的生命周期跟着 Stage（BreathSpace）走
        onDispose { BreathApp.audio.release() }
    }

    PicoTheme {
        BreathGameScreen(
            state = BreathApp.state,
            onStart = { BreathApp.start() },
            onToggleMute = { BreathApp.toggleMute() },
            onPointerTap = { BreathApp.confirm("hud_tap") },
            audioMode = if (BreathApp.spatial?.ready == true) "空间音频" else "平面音效",
            immersion = STAGE_IMMERSION_DEFAULT,
        )
    }
}
