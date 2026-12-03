package com.spatialfab.app.content

import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.pico.spatial.ui.design.PicoTheme
import com.spatialfab.app.game.AudioBus
import com.spatialfab.app.game.BreathGameState
import com.spatialfab.app.game.ClickPointerSource
import com.spatialfab.app.game.RayPointerSource
import com.spatialfab.app.game.SpatialAudioBus
import com.spatialfab.app.game.EventLog
import com.spatialfab.app.game.IPointerSource
import com.spatialfab.app.game.Phase
import com.spatialfab.app.game.lightStar as _lightStar
import com.spatialfab.app.game.lightStar
import com.spatialfab.app.game.start as _start
import com.spatialfab.app.game.toggleMute as _toggleMute

/**
 * 应用首页：持有回合状态、输入源与音频，交给 [BreathStage] 渲染。
 *
 * 输入源是普通字段而非 Compose 状态，切到真机时可替换为 [RayPointerSource]，界面无需改动。
 */
@Composable
fun HomePage() {
    var state by remember { mutableStateOf(BreathGameState()) }

    // Full Space（DefaultStage）下用手柄/手势射线；同时保留 HUD 点击作为兜底，
    // 这样即使射线不可用（例如某个真机姿态异常），依然能玩完整一轮。
    val rayPointer = remember { RayPointerSource() }
    val clickPointer = remember { ClickPointerSource() }
    rayPointer.bind()
    val pointer: IPointerSource = rayPointer
    val audio = remember { AudioBus() }
    // 空间音频（Full Space 才有真正的空间化）；失败会自动降级到上面的平面音
    val spatialAudio = remember { SpatialAudioBus() }

    // 静音开关与两条音频总线保持同步
    audio.muted = state.muted
    spatialAudio.muted = state.muted

    // 上一帧的 phase / litStars，用于在状态变化时打出 ROUND_END / REPLAY 事件
    var lastPhase by remember { mutableStateOf(state.phase) }
    var lastLit by remember { mutableStateOf(state.litStars) }

    if (state.phase != lastPhase) {
        if (state.phase == Phase.Ended) {
            val reason =
                if (state.litStars >= BreathGameState.TOTAL_STARS) "all_stars_lit" else "timeout"
            EventLog.roundEnd(lit = state.litStars, reason = reason)
        }
        if (state.phase == Phase.Playing && lastPhase == Phase.Idle) {
            EventLog.roundStart(seconds = state.secondsLeft)
        }
        if (state.phase == Phase.Playing && lastPhase == Phase.Ended) {
            EventLog.replay(
                litBefore = lastLit,
                litAfter = state.litStars,
                secondsAfter = state.secondsLeft,
            )
        }
        lastPhase = state.phase
    }
    if (state.litStars != lastLit) {
        lastLit = state.litStars
    }

    DisposableEffect(Unit) {
        onDispose {
            audio.release()
            spatialAudio.release()
        }
    }

    /** 一次「确认」动作：Idle=开始，Playing=点亮下一颗星，Ended=再来一轮。 */
    val onTap: () -> Unit = {
        when (state.phase) {
            Phase.Idle -> {
                // 空间音优先；没挂上就用平面音
                if (!spatialAudio.playRoundStart()) audio.playRoundStart()
                spatialAudio.startPad()
                state = with(state) { this._start() }
            }
            Phase.Playing -> {
                val before = state.litStars
                val next = with(state) { this._lightStar(state.litStars) }
                if (next.litStars > before) {
                    val idx = next.lastLitIndex ?: -1
                    EventLog.starHit(index = idx, lit = next.litStars, source = "hud_tap")
                    if (!spatialAudio.playChime(idx)) audio.playStarChime()
                    state = next
                } else {
                    EventLog.inputAnomaly("tap in Playing did not light a star")
                }
            }
            Phase.Ended -> {
                spatialAudio.stopPad()
                if (!spatialAudio.playRoundEnd()) audio.playRoundStart()
                state = with(state) { this._start() }
            }
        }
    }

    /** 射线命中星星：真机手柄路径，与 HUD 点击等价。 */
    val onRayStarHit: (Int) -> Unit = { index ->
        val next = state.lightStar(index)
        if (next.litStars > state.litStars) {
            EventLog.starHit(index = index, lit = next.litStars, source = "ray")
            if (!spatialAudio.playChime(index)) audio.playStarChime()
            state = next
        }
    }

    /**
     * 射线命中后的空间点声源。
     * 声音必须从「那颗星」的位置发出，所以由 onRayStarHit 统一处理；
     * 这里保留接口是为了让 BreathStage 能区分两条命中路径。
     */
    val onSpatialStarHit: (Int) -> Unit = { }

    PicoTheme {
        BreathStage(
            state = state,
            onStateChange = { state = it },
            onStart = {
                state = with(state) { this._start() }
            },
            onToggleMute = {
                state = with(state) { this._toggleMute() }
            },
            onTap = onTap,
            onHudTap = { clickPointer.onClick(); onTap() },
            onRayStarHit = onRayStarHit,
            onSpatialStarHit = onSpatialStarHit,
            pointer = pointer,
            spatialAudio = spatialAudio,
        )
    }
}
