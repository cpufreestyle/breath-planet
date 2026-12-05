package com.spatialfab.app.game

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class SceneCodesTest {

    @Test
    fun codes_map_onto_the_three_beats() {
        assertEquals(0, SceneCodes.sortedCount(1, 32))
        assertEquals(16, SceneCodes.sortedCount(2, 32))
        assertEquals(32, SceneCodes.sortedCount(3, 32))
    }

    @Test
    fun unknown_code_is_rejected() {
        assertNull(SceneCodes.sortedCount(0, 32))
        assertNull(SceneCodes.sortedCount(9, 32))
        assertNull(SceneCodes.sortedCount(1, 0))
    }
}
