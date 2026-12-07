package com.spatialfab.app.game

/** 交互目标四态：默认克制 → 指向冰蓝 → 选中加强 → 完成青绿。 */
enum class TargetVisualState { DEFAULT, POINTING, SELECTED, COMPLETED }

/** 刚装箱的箱标签短暂显示「选中」反馈的时长。 */
const val BOX_SELECT_FLASH_MS = 900L

/** 遗物四态：sorted 最终完成，carried 即选中，hover 只到指向。 */
fun relicVisualState(carried: Boolean, sorted: Boolean, hovered: Boolean): TargetVisualState = when {
    sorted -> TargetVisualState.COMPLETED
    carried -> TargetVisualState.SELECTED
    hovered -> TargetVisualState.POINTING
    else -> TargetVisualState.DEFAULT
}

/**
 * 箱四态：箱子自由分配、没有容量上限——回合结束且该箱有件才完成；
 * 完成优先于装箱闪光，闪光优先于指向。
 */
fun boxVisualState(count: Int, justFilled: Boolean, hovered: Boolean, roundEnded: Boolean): TargetVisualState = when {
    roundEnded && count > 0 -> TargetVisualState.COMPLETED
    justFilled -> TargetVisualState.SELECTED
    hovered -> TargetVisualState.POINTING
    else -> TargetVisualState.DEFAULT
}

/** 情境快捷操作卡的内容模型（只在 hover / carry 时可见）。 */
data class QuickActionCard(
    val visible: Boolean = false,
    val title: String = "",
    val targetKind: String = "",
    val pinchAction: String = "",
)

/** 只在整理中、且手指附近有目标或手里有东西时给一张卡。 */
fun quickActionCard(
    phase: Phase,
    carriedName: String?,
    hoveredRelicName: String?,
    hoveredBoxLabel: String?,
): QuickActionCard {
    if (phase != Phase.Sorting) return QuickActionCard()
    return when {
        carriedName != null && hoveredBoxLabel != null ->
            QuickActionCard(true, hoveredBoxLabel, "分类箱", "捏合放入")
        carriedName != null ->
            QuickActionCard(true, carriedName, "遗物 · 已拿起", "对准箱子捏合放入")
        hoveredRelicName != null ->
            QuickActionCard(true, hoveredRelicName, "遗物", "捏合拿起")
        hoveredBoxLabel != null ->
            QuickActionCard(true, hoveredBoxLabel, "分类箱", "先拿起一件遗物")
        else -> QuickActionCard()
    }
}

// ---- 空间布局常量（米）----

/** 情境卡沿 target→viewer 水平方向的偏移，需大于最大遗物半径 0.20 的一半以上。 */
const val QUICK_CARD_OFFSET = 0.16f

/** 情境卡相对目标的向上偏移，高于箱标签（0.20）避免重叠。 */
const val QUICK_CARD_UP = 0.30f

/** 箱标签挂在箱心上方的高度。 */
const val BOX_TAG_LIFT = 0.20f

/** 手持遗物标签挂在锚点上方的距离。 */
const val CARRY_TAG_LIFT = 0.24f

/** 固定世界坐标的 session dock：左下手边，不随头动，不挡中央桌面。 */
val DOCK_POSITION = Triple(-0.72f, 0.72f, -1.35f)

/**
 * 情境卡落在目标上方，并沿 target→viewer 的水平单位向量朝玩家让出安全偏移，
 * 不与目标共面 / 穿模；viewer 与目标水平重合时退回世界 +Z。
 */
fun quickCardPosition(
    tx: Float,
    ty: Float,
    tz: Float,
    viewerX: Float,
    viewerY: Float,
    viewerZ: Float,
): Triple<Float, Float, Float> {
    val dx = viewerX - tx
    val dz = viewerZ - tz
    val len = kotlin.math.sqrt(dx * dx + dz * dz)
    val (ux, uz) = if (len < 1e-4f) 0f to 1f else dx / len to dz / len
    return Triple(tx + ux * QUICK_CARD_OFFSET, ty + QUICK_CARD_UP, tz + uz * QUICK_CARD_OFFSET)
}
