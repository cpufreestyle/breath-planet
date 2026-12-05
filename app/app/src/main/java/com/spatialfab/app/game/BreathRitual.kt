package com.spatialfab.app.game

/**
 * 进门与告别的呼吸仪式。包在整理外面，不改 [SortState]。
 *
 * 进门 3 个周期（12 秒），告别 2 个周期（8 秒）。周期与节拍器的基准相同：4 秒，前一半吸气。
 * 整理过程中不读这里，也不要求玩家跟拍。
 */
enum class RitualBeat { None, Intro, Outro }

data class RitualFrame(
    /** 界面上的「吸气」或「呼气」。仪式结束时为空。 */
    val cue: String,
    /** 当前第几口气，从 1 计。 */
    val cycle: Int,
    val cycles: Int,
    /** 0 = 呼气落点，1 = 吸满。与 [BreathMetronome.envelope] 同一条曲线。 */
    val envelope: Float,
    val done: Boolean,
)

object BreathRitual {
    const val CYCLE_SEC = BreathMetronome.BASE_PERIOD_SEC
    const val INTRO_CYCLES = 3
    const val OUTRO_CYCLES = 2

    fun durationSec(cycles: Int): Float = CYCLE_SEC * cycles

    fun frame(elapsed: Float, cycles: Int): RitualFrame {
        val total = durationSec(cycles)
        if (cycles <= 0 || elapsed >= total) {
            return RitualFrame(cue = "", cycle = cycles.coerceAtLeast(0), cycles = cycles, envelope = 0f, done = true)
        }
        val cycleIndex = (elapsed / CYCLE_SEC).toInt().coerceIn(0, cycles - 1)
        val phase = ((elapsed - cycleIndex * CYCLE_SEC) / CYCLE_SEC).coerceIn(0f, 1f)
        val cue = if (phase < 0.5f) "吸气" else "呼气"
        return RitualFrame(
            cue = cue,
            cycle = cycleIndex + 1,
            cycles = cycles,
            envelope = BreathMetronome.envelope(phase),
            done = false,
        )
    }
}
