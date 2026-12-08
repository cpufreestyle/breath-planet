package com.spatialfab.app.game

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

/** 歧义遗物模型：情绪分、房间情绪、结尾评语、记忆素材名。 */
class RelicStoryTest {

    @Test
    fun ambiguous_indices_resolve() {
        assertNotNull(ambiguousRelic(12))
        assertNotNull(ambiguousRelic(28))
        assertNull(ambiguousRelic(0))
        assertNull(ambiguousRelic(31))
    }

    @Test
    fun disposition_ignores_plain_relics() {
        // 普通遗物（0 号衬衫）的去向不产生情绪
        assertEquals(0f, dispositionScore(mapOf(0 to SortBox.DISCARD.ordinal)), 1e-4f)
        assertEquals(0f, dispositionScore(emptyMap()), 1e-4f)
    }

    @Test
    fun disposition_weights_by_box() {
        // 12 / 19 / 28 都是歧义遗物：捐 +1、回收 +0.5、丢 -1、留下 0
        val score = dispositionScore(
            mapOf(
                12 to SortBox.DONATE.ordinal,
                19 to SortBox.RECYCLE.ordinal,
                28 to SortBox.DISCARD.ordinal,
            )
        )
        assertEquals(0.5f, score, 1e-4f)
    }

    @Test
    fun mood_clamps_at_three_same_way_decisions() {
        assertEquals(0f, moodLevel(0f), 1e-4f)
        assertEquals(1f / 3f, moodLevel(1f), 1e-4f)
        assertEquals(1f, moodLevel(3f), 1e-4f)
        assertEquals(1f, moodLevel(7f), 1e-4f)
        assertEquals(-1f, moodLevel(-3f), 1e-4f)
        assertEquals(-1f, moodLevel(-7f), 1e-4f)
    }

    @Test
    fun ending_remark_follows_dominant_disposition() {
        assertEquals("大多留了下来。屋子会替你记住他。", endingRemark(listOf(20, 5, 3, 4)))
        assertEquals("大多送了出去。它们会去别人家，开始新的日子。", endingRemark(listOf(4, 20, 3, 5)))
        assertEquals("大多丢下了。清空，是先学会放手。", endingRemark(listOf(3, 5, 4, 20)))
    }

    @Test
    fun ending_remark_neutral_on_tie_or_nothing() {
        val neutral = "这间屋子已经清空。"
        assertEquals(neutral, endingRemark(listOf(0, 0, 0, 0)))
        // 留下/捐赠/丢弃并列：不替玩家总结
        assertEquals(neutral, endingRemark(listOf(5, 5, 30, 5)))
        // 主导的是回收：基调未定义
        assertEquals(neutral, endingRemark(listOf(3, 2, 30, 3)))
    }

    @Test
    fun memory_clip_names_cover_all_relics() {
        assertEquals("memory_00", memoryClipName(0))
        assertEquals("memory_07", memoryClipName(7))
        assertEquals("memory_31", memoryClipName(31))
    }

    @Test
    fun ambiguous_lines_nonempty() {
        AMBIGUOUS_RELICS.forEach {
            assertTrue(it.pickupLine.isNotBlank())
            assertTrue(it.keepLine.isNotBlank())
            assertTrue(it.letGoLine.isNotBlank())
        }
    }

    @Test
    fun memory_subtitles_cover_all_32_relics_and_milestones_fire() {
        assertEquals(32, RELIC_MEMORY_LINES.size)
        RELIC_MEMORY_LINES.indices.forEach { i ->
            assertTrue("subtitle $i blank", !memorySubtitle(i).isNullOrBlank())
        }
        assertNull(memorySubtitle(32))
        assertNotNull(storyMilestone(10, 32))
        assertNotNull(storyMilestone(22, 32))
        assertNotNull(storyMilestone(31, 32))
        assertNull(storyMilestone(11, 32))
    }
}
