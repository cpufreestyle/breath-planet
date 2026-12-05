package com.spatialfab.app.game

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

/** 进门 12 秒、告别 8 秒。不碰整理状态机。 */
class BreathRitualTest {

    @Test
    fun intro_is_three_breaths_and_outro_is_two() {
        assertEquals(12f, BreathRitual.durationSec(BreathRitual.INTRO_CYCLES), 1e-4f)
        assertEquals(8f, BreathRitual.durationSec(BreathRitual.OUTRO_CYCLES), 1e-4f)
    }

    @Test
    fun a_cycle_inhales_then_exhales() {
        val start = BreathRitual.frame(0f, BreathRitual.INTRO_CYCLES)
        assertEquals("吸气", start.cue)
        assertEquals(1, start.cycle)
        assertEquals(0f, start.envelope, 0.02f)
        assertFalse(start.done)

        val full = BreathRitual.frame(2f, BreathRitual.INTRO_CYCLES)
        assertEquals("呼气", full.cue)
        assertEquals(1f, full.envelope, 0.02f)

        val next = BreathRitual.frame(4f, BreathRitual.INTRO_CYCLES)
        assertEquals("吸气", next.cue)
        assertEquals(2, next.cycle)
    }

    @Test
    fun intro_ends_at_twelve_seconds_and_outro_at_eight() {
        val almost = BreathRitual.frame(11.9f, BreathRitual.INTRO_CYCLES)
        assertEquals(3, almost.cycle)
        assertFalse(almost.done)

        val introDone = BreathRitual.frame(12f, BreathRitual.INTRO_CYCLES)
        assertTrue(introDone.done)
        assertEquals("", introDone.cue)

        assertFalse(BreathRitual.frame(7.9f, BreathRitual.OUTRO_CYCLES).done)
        assertTrue(BreathRitual.frame(8f, BreathRitual.OUTRO_CYCLES).done)
    }
}
