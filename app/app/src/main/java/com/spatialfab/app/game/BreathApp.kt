package com.spatialfab.app.game

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue

/**
 * 跨容器共享的回合状态。
 *
 * HUD 留在 planar `DefaultWindowContainer`，3D 场景搬进 `Stage`（FullSpace）；
 * 它们是同进程里两棵互不嵌套的 Compose 树，没有共同父组合，所以状态只能放在进程级单例。
 * 官方 WelcomeSpace 样例也是按容器拆视图、用常量做跨容器约定。
 */
object BreathApp {
    var state by mutableStateOf(BreathGameState())
        private set

    /** Stage 里的空间音频；planar 容器下为 null，音效退回 [audio]。 */
    var spatial by mutableStateOf<SpatialAudioBus?>(null)
        private set

    val audio = AudioBus()

    /** 由 [com.spatialfab.app.content.BreathSpace] 在场景挂上后调用。 */
    fun bindSpatial(bus: SpatialAudioBus) {
        bus.muted = state.muted
        spatial = bus
    }

    /** Stage 销毁时调用：释放素材，并把状态退回平面音效。 */
    fun unbindSpatial() {
        spatial?.release()
        spatial = null
    }

    fun update(next: BreathGameState) {
        val before = state
        state = next
        audio.muted = next.muted
        spatial?.muted = next.muted
        logTransition(before, next)
    }

    fun tick(dt: Float) {
        update(state.tick(dt))
    }

    fun start() {
        update(state.start())
        spatial?.startPad()
        if (spatial?.playRoundStart() != true) audio.playRoundStart()
    }

    fun toggleMute() {
        update(state.toggleMute())
    }

    /** 点亮指定下标的星；重复点亮或已结束返回 false。 */
    fun lightStar(index: Int, source: String): Boolean {
        val next = state.lightStar(index)
        if (next.litStars == state.litStars) return false
        // 空间音频按星定位，没起来时退回平面提示音
        if (spatial?.playStarChime(index) != true) audio.playStarChime()
        EventLog.starHit(index = index, lit = next.litStars, source = source)
        update(next.consumeLastLit())
        return true
    }

    /** 一次「确认」：Idle=开始，Playing=点亮下一颗，Ended=再来一轮。 */
    fun confirm(source: String) {
        when (state.phase) {
            Phase.Idle, Phase.Ended -> start()
            Phase.Playing ->
                if (!lightStar(state.litStars, source)) {
                    EventLog.inputAnomaly("confirm in Playing did not light a star")
                }
        }
    }

    private fun logTransition(before: BreathGameState, after: BreathGameState) {
        if (before.phase == after.phase) return
        when {
            after.phase == Phase.Ended -> {
                EventLog.roundEnd(
                    lit = after.litStars,
                    reason = if (after.litStars >= BreathGameState.TOTAL_STARS) "all_stars_lit" else "timeout",
                )
                spatial?.stopPad()
                if (spatial?.playRoundEnd() != true) audio.playRoundEnd()
            }
            after.phase == Phase.Playing && before.phase == Phase.Idle ->
                EventLog.roundStart(seconds = after.secondsLeft)
            after.phase == Phase.Playing && before.phase == Phase.Ended ->
                EventLog.replay(
                    litBefore = before.litStars,
                    litAfter = after.litStars,
                    secondsAfter = after.secondsLeft,
                )
            else -> {}
        }
    }
}
