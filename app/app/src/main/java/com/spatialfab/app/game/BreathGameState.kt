package com.spatialfab.app.game

import kotlin.math.ceil
import kotlin.math.floor

enum class Phase { Idle, Playing, Ended }

/**
 * 呼吸星球回合状态。
 *
 * 任务书约束：
 *  - 60 秒一回合，到点强制 Ended（不互动也结算）
 *  - 没点中的星星不扣分，重复点亮不计数
 *  - 重开必须把计时、星星、进度全部归零
 *
 * 计时用累计的 [elapsed] 浮点秒，展示层再 ceil 出秒数。
 * 早先用「每秒 Int 递减」实现，每帧 ceil 会把 59.98 抬回 60，导致回合永远差一帧结束。
 */
data class BreathGameState(
    val phase: Phase = Phase.Idle,
    /** 本回合已进行的秒数（浮点） */
    val elapsed: Float = 0f,
    /** 已点亮的星星数 0..TOTAL_STARS */
    val litStars: Int = 0,
    /** 已点亮的星星下标集合，用于防重复点亮 */
    val lightedSet: Set<Int> = emptySet(),
    /** 呼吸相位，0f=最小球，0.5f=最大球，1f=回到最小球 */
    val breathPhase: Float = 0f,
    val muted: Boolean = false,
    /** 最近一次点亮的下标，供音效/特效消费；null 表示无新事件 */
    val lastLitIndex: Int? = null,
) {
    /**
     * 展示用剩余秒（向上取整）。Float 累加有 ~7e-4 误差，
     * 所以已结束或剩余不足 1 帧时直接给 0，避免结算卡显示「剩余 1 秒」。
     */
    val secondsLeft: Int
        get() = when {
            phase == Phase.Ended -> 0
            else -> ceil(ROUND_SECONDS - elapsed).toInt().coerceIn(0, ROUND_SECONDS)
        }

    val progress: Float get() = litStars / TOTAL_STARS.toFloat()
    val isPlaying: Boolean get() = phase == Phase.Playing
    val isFinished: Boolean get() = phase == Phase.Ended

    companion object {
        const val ROUND_SECONDS = 60
        const val TOTAL_STARS = 6
        /** 一个完整呼吸周期（秒）：吸 2s + 呼 2s */
        const val BREATH_PERIOD = 4f
        const val BREATH_MIN_RADIUS = 0.18f
        const val BREATH_MAX_RADIUS = 0.30f

    }
}

/**
 * 浮点计时余量。
 * Kotlin 单精度把 1f/60f 累加 3600 次得到 59.99925f（Float 只有 ~7 位有效数字），
 * 比真实 60 少了 7.4e-4，所以阈值必须大于这个量级，否则回合永远差一点结束。
 */
private const val TIME_EPSILON = 2e-3f

/** 纯函数式推进，便于单测与在 update 循环里调用。 */
fun BreathGameState.tick(dt: Float): BreathGameState {
    if (phase != Phase.Playing) return copy(breathPhase = advanceBreath(breathPhase, dt))
    val next = elapsed + dt
    return copy(
        elapsed = next,
        breathPhase = advanceBreath(breathPhase, dt),
        phase = if (next >= BreathGameState.ROUND_SECONDS.toFloat() - TIME_EPSILON) Phase.Ended else Phase.Playing,
    )
}

/** 相位归一化到 [0,1) 后再累加，避免 phase 自身误差被放大。 */
fun advanceBreath(phase: Float, dt: Float): Float {
    val base = phase - floor(phase)
    val r = base + dt / BreathGameState.BREATH_PERIOD
    val wrapped = r - floor(r)
    return if (wrapped >= 1f - 1e-6f) 0f else wrapped
}

/** 吸气最大 / 呼气最小的目标球半径。 */
fun breathRadius(phase: Float): Float {
    val p = phase - floor(phase)
    val tri = if (p <= 0.5f) p * 2f else (1f - p) * 2f
    val min = BreathGameState.BREATH_MIN_RADIUS
    val max = BreathGameState.BREATH_MAX_RADIUS
    return min + (max - min) * tri
}

fun BreathGameState.start(): BreathGameState =
    BreathGameState(
        phase = Phase.Playing,
        elapsed = 0f,
        litStars = 0,
        lightedSet = emptySet(),
        breathPhase = 0f,
        muted = muted,
        lastLitIndex = null,
    )

fun BreathGameState.lightStar(index: Int): BreathGameState {
    if (phase != Phase.Playing) return this
    if (index < 0 || index >= BreathGameState.TOTAL_STARS) return this
    if (lightedSet.contains(index)) return this
    val next = lightedSet + index
    return copy(
        lightedSet = next,
        litStars = next.size,
        lastLitIndex = index,
        phase = if (next.size >= BreathGameState.TOTAL_STARS) Phase.Ended else Phase.Playing,
    )
}

/** 心跳音/粒子只应触发一次，消费后清掉事件。 */
fun BreathGameState.consumeLastLit(): BreathGameState =
    if (lastLitIndex == null) this else copy(lastLitIndex = null)

fun BreathGameState.toggleMute(): BreathGameState = copy(muted = !muted)
