package com.spatialfab.app.content

import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.pico.spatial.ui.design.PicoTheme
import com.spatialfab.app.game.BreathGameState
import com.spatialfab.app.game.ClickPointerSource
import com.spatialfab.app.game.lightStar as _lightStar
import com.spatialfab.app.game.start as _start
import com.spatialfab.app.game.toggleMute as _toggleMute
import com.spatialfab.app.game.IPointerSource

/**
 * 应用首页：持有回合状态与输入源，交给 [BreathStage] 渲染。
 *
 * 输入源是普通字段而非 Compose 状态，切到真机时可替换为 [RayPointerSource]，界面无需改动。
 */
@Composable
fun HomePage() {
    var state by remember { mutableStateOf(BreathGameState()) }
    val pointer: IPointerSource = remember { ClickPointerSource() }

    val audio = remember { com.spatialfab.app.game.AudioBus() }

    // 静音开关与音频总线保持同步
    audio.muted = state.muted

    DisposableEffect(Unit) {
        onDispose { audio.release() }
    }

    // 点击输入源：模拟器/键鼠下的一次点击 = 一次确认。
    // Idle 态点击=开始；Playing 态点击=点亮下一颗星；Ended 态点击=再来一轮。
    val onTap: () -> Unit = {
        android.util.Log.i("BreathStage", "tap phase=" + state.phase)
        when (state.phase) {
            com.spatialfab.app.game.Phase.Idle -> {
                audio.playRoundStart()
                state = with(state) { this._start() }
            }
            com.spatialfab.app.game.Phase.Playing -> {
                audio.playStarChime()
                state = with(state) { this._lightStar(state.litStars) }
            }
            com.spatialfab.app.game.Phase.Ended -> {
                audio.playRoundStart()
                state = with(state) { this._start() }
            }
        }
    }

    PicoTheme {
        BreathStage(
            state = state,
            onStateChange = { state = it },
            onStart = {
                android.util.Log.i("BreathStage", "onStart invoked")
                state = with(state) { this._start() }
            },
            onToggleMute = {
                android.util.Log.i("BreathStage", "onToggleMute -> " + !state.muted)
                state = with(state) { this._toggleMute() }
            },
            onTap = onTap,
            pointer = pointer,
        )
    }
}
