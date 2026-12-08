package com.spatialfab.app.game

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test
import kotlin.math.sqrt

/** 空间交互纯模型测试：四态优先级、箱完成、快捷操作卡文案、布局安全偏移。 */
class SpatialInteractionTest {

    // ---- 遗物四态 ----

    @Test
    fun relic_default_when_nothing() {
        assertEquals(TargetVisualState.DEFAULT, relicVisualState(carried = false, sorted = false, hovered = false))
    }

    @Test
    fun relic_pointing_on_hover() {
        assertEquals(TargetVisualState.POINTING, relicVisualState(carried = false, sorted = false, hovered = true))
    }

    @Test
    fun relic_selected_beats_pointing() {
        assertEquals(TargetVisualState.SELECTED, relicVisualState(carried = true, sorted = false, hovered = true))
    }

    @Test
    fun relic_completed_beats_everything() {
        assertEquals(TargetVisualState.COMPLETED, relicVisualState(carried = true, sorted = true, hovered = true))
    }

    // ---- 箱四态 ----

    @Test
    fun box_default_when_idle() {
        assertEquals(TargetVisualState.DEFAULT, boxVisualState(count = 3, justFilled = false, hovered = false, roundEnded = false))
    }

    @Test
    fun box_pointing_on_hover() {
        assertEquals(TargetVisualState.POINTING, boxVisualState(count = 3, justFilled = false, hovered = true, roundEnded = false))
    }

    @Test
    fun box_selected_flash_after_fill() {
        assertEquals(TargetVisualState.SELECTED, boxVisualState(count = 4, justFilled = true, hovered = false, roundEnded = false))
        assertEquals(TargetVisualState.SELECTED, boxVisualState(count = 4, justFilled = true, hovered = true, roundEnded = false))
    }

    @Test
    fun box_not_completed_by_count_alone() {
        // 箱子自由分配，没有容量上限：回合未结束时装多少件都不是完成态
        assertEquals(TargetVisualState.DEFAULT, boxVisualState(count = 8, justFilled = false, hovered = false, roundEnded = false))
        assertEquals(TargetVisualState.POINTING, boxVisualState(count = 12, justFilled = false, hovered = true, roundEnded = false))
    }

    @Test
    fun box_completed_only_when_round_ended_and_non_empty() {
        assertEquals(TargetVisualState.COMPLETED, boxVisualState(count = 3, justFilled = false, hovered = false, roundEnded = true))
        // Ended 且该箱一件都没有：保持默认
        assertEquals(TargetVisualState.DEFAULT, boxVisualState(count = 0, justFilled = false, hovered = false, roundEnded = true))
        // 完成态优先于装箱闪光与指向
        assertEquals(TargetVisualState.COMPLETED, boxVisualState(count = 2, justFilled = true, hovered = true, roundEnded = true))
    }

    // ---- 情境快捷操作卡 ----

    @Test
    fun card_hidden_outside_sorting() {
        val card = quickActionCard(Phase.Idle, carriedName = null, hoveredRelicName = "茶杯", hoveredBoxLabel = null)
        assertFalse(card.visible)
    }

    @Test
    fun card_hidden_when_no_hover_no_carry() {
        val card = quickActionCard(Phase.Sorting, carriedName = null, hoveredRelicName = null, hoveredBoxLabel = null)
        assertFalse(card.visible)
    }

    @Test
    fun card_pick_when_hovering_relic_empty_hand() {
        val card = quickActionCard(Phase.Sorting, carriedName = null, hoveredRelicName = "茶杯", hoveredBoxLabel = null)
        assertTrue(card.visible)
        assertEquals("茶杯", card.title)
        assertEquals("遗物", card.targetKind)
        assertEquals("捏合拿起", card.pinchAction)
    }

    @Test
    fun card_drop_when_carrying_and_hovering_box() {
        val card = quickActionCard(Phase.Sorting, carriedName = "茶杯", hoveredRelicName = null, hoveredBoxLabel = "留下")
        assertTrue(card.visible)
        assertEquals("留下", card.title)
        assertEquals("分类箱", card.targetKind)
        assertEquals("捏合放入", card.pinchAction)
    }

    @Test
    fun card_carry_guidance_when_carrying_no_box() {
        val card = quickActionCard(Phase.Sorting, carriedName = "茶杯", hoveredRelicName = null, hoveredBoxLabel = null)
        assertTrue(card.visible)
        assertEquals("茶杯", card.title)
        assertEquals("遗物 · 已拿起", card.targetKind)
        assertEquals("对准箱子捏合放入", card.pinchAction)
    }

    @Test
    fun card_box_hint_when_hovering_box_empty_hand() {
        val card = quickActionCard(Phase.Sorting, carriedName = null, hoveredRelicName = null, hoveredBoxLabel = "捐赠")
        assertTrue(card.visible)
        assertEquals("捐赠", card.title)
        assertEquals("分类箱", card.targetKind)
        assertEquals("先拿起一件遗物", card.pinchAction)
    }

    // ---- 布局安全偏移 ----

    @Test
    fun quick_card_offsets_toward_viewer_and_up() {
        val (x, y, z) = quickCardPosition(0.3f, 0.24f, -1.45f, viewerX = 0f, viewerY = 1.6f, viewerZ = 0f)
        assertEquals(0.24f + QUICK_CARD_UP, y, 1e-4f)
        // 水平偏移指向玩家：从目标 (0.3,-1.45) 朝 (0,0)
        val dx = x - 0.3f
        val dz = z - (-1.45f)
        assertTrue(dx < 0f)
        assertTrue(dz > 0f)
        assertEquals(QUICK_CARD_OFFSET, sqrt(dx * dx + dz * dz), 1e-4f)
        // 方向与 target→viewer 水平向量一致
        val toViewerLen = sqrt(0.3f * 0.3f + 1.45f * 1.45f)
        assertEquals(dx / QUICK_CARD_OFFSET, -0.3f / toViewerLen, 1e-3f)
        assertEquals(dz / QUICK_CARD_OFFSET, 1.45f / toViewerLen, 1e-3f)
    }

    @Test
    fun quick_card_clears_largest_relic_radius() {
        // 最大遗物半径 0.20：总位移必须大于它，卡片不与目标共面/穿模
        val (x, y, z) = quickCardPosition(0.3f, 0.24f, -1.45f, viewerX = 0f, viewerY = 1.6f, viewerZ = 0f)
        val dx = x - 0.3f
        val dy = y - 0.24f
        val dz = z - (-1.45f)
        assertTrue(sqrt(dx * dx + dy * dy + dz * dz) > 0.20f)
        assertTrue(QUICK_CARD_UP > 0.20f)
    }

    @Test
    fun quick_card_falls_back_to_world_z_when_viewer_above_target() {
        // viewer 与 target 水平重合：退回世界 +Z，不产生 NaN
        val (x, y, z) = quickCardPosition(0.3f, 0.24f, -1.45f, viewerX = 0.3f, viewerY = 1.6f, viewerZ = -1.45f)
        assertEquals(0.3f, x, 1e-4f)
        assertEquals(0.24f + QUICK_CARD_UP, y, 1e-4f)
        assertEquals(-1.45f + QUICK_CARD_OFFSET, z, 1e-4f)
    }

    @Test
    fun tag_lifts_avoid_overlap() {
        assertEquals(0.75f, BOX_TAG_LIFT_FLOOR, 1e-4f)
        assertEquals(0.35f, BOX_TAG_LIFT_TABLE, 1e-4f)
        assertEquals(0.24f, CARRY_TAG_LIFT, 1e-4f)
    }

    @Test
    fun tag_lift_adapts_to_surface_height() {
        // 贴地箱（设计位形 y=0.24 / 地板落位）：高抬升，俯视角度留在舒适带
        assertEquals(BOX_TAG_LIFT_FLOOR, boxTagLift(0.24f), 1e-4f)
        assertEquals(BOX_TAG_LIFT_FLOOR, boxTagLift(0.59f), 1e-4f)
        // 桌面落位（箱心 = 桌面高 + 0.22 ≈ 0.9+）：低挂不遮视线
        assertEquals(BOX_TAG_LIFT_TABLE, boxTagLift(0.6f), 1e-4f)
        assertEquals(BOX_TAG_LIFT_TABLE, boxTagLift(0.95f), 1e-4f)
    }

    @Test
    fun tag_lift_keeps_floor_tag_at_comfortable_pitch() {
        // 眼高 1.6m、箱心 y=0.24：贴地标签俯视角度应在 25° 以内（Meta 舒适带 10–20° 的边缘）
        val tagY = 0.24f + boxTagLift(0.24f)
        val pitch = Math.toDegrees(Math.atan2((tagY - 1.6f).toDouble(), 1.48))
        assertTrue("floor tag pitch=$pitch", kotlin.math.abs(pitch) <= 25.0)
    }
}
