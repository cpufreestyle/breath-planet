package com.spatialfab.app.game

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

/**
 * 壳体透光（[RoomShell]）的纯逻辑测试。
 *
 * 模拟器上 3D 画面是冻结的，视觉没法验；但**分组与参数逻辑必须是对的**，
 * 这些测试守住"改造落到正确的节点上"和"alpha 不会越界"。
 */
class RoomShellTest {

    @Test
    fun alpha_is_clamped_to_valid_range() {
        assertEquals(0f, RoomShell.clamp(-0.5f), 1e-6f)
        assertEquals(0f, RoomShell.clamp(0f), 1e-6f)
        assertEquals(0.5f, RoomShell.clamp(0.5f), 1e-6f)
        assertEquals(1f, RoomShell.clamp(1f), 1e-6f)
        assertEquals(1f, RoomShell.clamp(9f), 1e-6f)
    }

    @Test
    fun default_alpha_is_readable_but_transparent() {
        // 墙要"看得出是墙"但"一眼看穿到真房间"——不能是 0（全透，会像没有墙）
        // 也不能是 1（等于没做改造）
        val a = RoomShell.DEFAULT_ALPHA
        assertTrue("默认透明度应大于 0.1，实际 $a", a > 0.1f)
        assertTrue("默认透明度应小于 0.6，实际 $a", a < 0.6f)
    }

    @Test
    fun shell_groups_are_disjoint() {
        val transparent = RoomShellNodes.TRANSPARENT
        val hide = RoomShellNodes.HIDE
        val opaque = RoomShellNodes.OPAQUE

        val overlap = transparent.intersect(hide)
        assertTrue("透光组与隐藏组不应重叠: $overlap", overlap.isEmpty())

        val overlap2 = transparent.intersect(opaque)
        assertTrue("透光组与不透明组不应重叠: $overlap2", overlap2.isEmpty())

        val overlap3 = hide.intersect(opaque)
        assertTrue("隐藏组与不透明组不应重叠: $overlap3", overlap3.isEmpty())
    }

    @Test
    fun shell_contains_all_actionable_nodes() {
        // SHELL 是"需要动手处理"的全部节点 = 透光 + 隐藏
        assertEquals(
            RoomShellNodes.TRANSPARENT + RoomShellNodes.HIDE,
            RoomShellNodes.SHELL,
        )
    }

    @Test
    fun floor_stays_and_rug_stays() {
        // 地板先留着，否则没有真实地面的地方会露出一块白面
        assertTrue("floor 必须留着", "floor" in RoomShellNodes.OPAQUE)
        assertTrue("floor 不能再隐藏", "floor" !in RoomShellNodes.HIDE)
        assertTrue("rug 必须不透明", "rug" in RoomShellNodes.OPAQUE)
        // 窗玻璃本来就已经是 BLEND(0.051)，别去动它
        assertTrue("Mesh_55（窗玻璃）必须不透明", "Mesh_55" in RoomShellNodes.OPAQUE)
        assertTrue("Mesh_56（窗玻璃）必须不透明", "Mesh_56" in RoomShellNodes.OPAQUE)
        assertTrue("Mesh_57（窗玻璃）必须不透明", "Mesh_57" in RoomShellNodes.OPAQUE)
    }

    @Test
    fun no_relic_or_furniture_node_is_in_shell() {
        // 遗物（item:*）与家具（furniture:*）绝不能被壳体改造波及——
        // 遗物是玩法主体，变半透明就没法拾取辨认了
        val all = RoomShellNodes.SHELL + RoomShellNodes.OPAQUE
        assertTrue("不应包含 item: 节点", all.none { it.startsWith("item:") })
        assertTrue("不应包含 furniture: 节点", all.none { it.startsWith("furniture:") })
    }

    @Test
    fun progress_alpha_dissolves_monotonically() {
        val start = RoomShell.progressAlpha(RoomShell.DEFAULT_ALPHA, 0f)
        val mid = RoomShell.progressAlpha(RoomShell.DEFAULT_ALPHA, 0.5f)
        val end = RoomShell.progressAlpha(RoomShell.DEFAULT_ALPHA, 1f)
        assertTrue("开局应略高于默认以保留房间存在感", start > RoomShell.DEFAULT_ALPHA)
        assertTrue("进度推进时墙体应逐渐更透: $start -> $mid -> $end", start > mid && mid > end)
        assertEquals(RoomShell.END_ALPHA, end, 1e-5f)
        assertEquals(0f, RoomShell.progressAlpha(0f, 0.5f), 1e-6f)
    }
}
