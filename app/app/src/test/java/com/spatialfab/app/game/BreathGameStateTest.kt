package com.spatialfab.app.game

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class BreathGameStateTest {

    @Test
    fun idle_then_start_resets_everything() {
        val dirty = BreathGameState().lightStar(0).lightStar(1).copy(elapsed = 41f, breathPhase = 0.9f)
        val s = dirty.start()
        assertEquals(Phase.Playing, s.phase)
        assertEquals(60, s.secondsLeft)
        assertEquals(0, s.litStars)
        assertEquals(emptySet<Int>(), s.lightedSet)
        assertEquals(0f, s.breathPhase, 1e-6f)
    }

    @Test
    fun sixty_seconds_of_ticking_reaches_ended_without_touching_stars() {
        var s = BreathGameState().start()
        repeat(60 * 60) { s = s.tick(1f / 60f) }
        assertEquals("不互动也必须正常结算", Phase.Ended, s.phase)
        assertEquals(0, s.secondsLeft)
        assertEquals(0, s.litStars)
    }

    @Test
    fun lighting_all_six_ends_round_early() {
        var s = BreathGameState().start()
        repeat(6) { s = s.lightStar(it) }
        assertEquals(6, s.litStars)
        assertEquals(Phase.Ended, s.phase)
    }

    @Test
    fun duplicate_star_is_ignored() {
        var s = BreathGameState().start().lightStar(2)
        s = s.lightStar(2)
        assertEquals(1, s.litStars)
        assertEquals(setOf(2), s.lightedSet)
    }

    @Test
    fun out_of_range_index_is_ignored() {
        val s = BreathGameState().start().lightStar(6).lightStar(-1)
        assertEquals(0, s.litStars)
    }

    @Test
    fun cannot_light_after_round_over() {
        val ended = BreathGameState().start().copy(elapsed = 60f, phase = Phase.Ended)
        assertEquals(0, ended.lightStar(0).litStars)
    }

    @Test
    fun seconds_left_counts_down_and_ceil_keeps_it_sane() {
        var s = BreathGameState().start()
        assertEquals(60, s.secondsLeft)
        s = s.tick(0.5f)
        assertEquals(60, s.secondsLeft)          // 0.5s 仍向上取整为 60
        s = s.tick(0.5f)
        assertEquals(59, s.secondsLeft)          // 1.0s 后为 59
    }

    @Test
    fun mute_toggles() {
        val s = BreathGameState()
        assertTrue(!s.muted)
        assertTrue(s.toggleMute().muted)
        assertTrue(!s.toggleMute().toggleMute().muted)
    }

    @Test
    fun breath_radius_is_bounded_and_symmetric() {
        assertTrue(breathRadius(0f) < breathRadius(0.5f))
        assertEquals(BreathGameState.BREATH_MIN_RADIUS, breathRadius(0f), 1e-6f)
        assertEquals(BreathGameState.BREATH_MAX_RADIUS, breathRadius(0.5f), 1e-6f)
        assertEquals(BreathGameState.BREATH_MIN_RADIUS, breathRadius(1f - 1e-7f), 1e-5f)
        var p = 0f
        repeat(500) {
            val r = breathRadius(p)
            assertTrue("radius at p=$p is $r", r >= 0.1799f && r <= 0.3001f)
            p = advanceBreath(p, 1f / 60f)
        }
    }

    @Test
    fun one_full_breath_cycle_returns_to_start() {
        // 4s 周期，60fps → 240 帧后应回到 0
        var p = 0f
        repeat(240) { p = advanceBreath(p, 1f / 60f) }
        assertEquals("4.0s 后相位应归零", 0f, p, 1e-3f)
    }

    @Test
    fun replay_after_ended_is_fully_clean() {
        var first = BreathGameState().start()
        repeat(6) { first = first.lightStar(it) }
        assertEquals(Phase.Ended, first.phase)
        val second = first.start()
        assertEquals(0, second.litStars)
        assertEquals(60, second.secondsLeft)
        assertEquals(setOf<Int>(), second.lightedSet)
        assertTrue(second.isPlaying)
    }

    @Test
    fun consume_last_lit_fires_once() {
        val s = BreathGameState().start().lightStar(3)
        assertEquals(3, s.lastLitIndex)
        assertEquals(1, s.litStars)
        assertEquals(null, s.consumeLastLit().lastLitIndex)
        assertEquals(null, s.consumeLastLit().consumeLastLit().lastLitIndex)
    }

    @Test
    fun lighting_a_star_does_not_clear_the_timer() {
        var s = BreathGameState().start().tick(5f).lightStar(1)
        assertEquals(1, s.litStars)
        assertEquals(55, s.secondsLeft)
        assertEquals(Phase.Playing, s.phase)
    }
}
