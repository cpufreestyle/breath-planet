package com.spatialfab.app.content

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Outline
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.Density
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp
import com.pico.spatial.ui.design.Text
import com.spatialfab.app.game.Phase
import com.spatialfab.app.game.QuickActionCard
import com.spatialfab.app.game.SceneCodes
import com.spatialfab.app.game.SortState
import com.spatialfab.app.game.TargetVisualState
import com.spatialfab.app.game.endingRemark

// 「旧房间 × 遗物档案仪」：石墨玻璃打底 + 钛灰细边 + 切削角；冰蓝只做交互强调，
// 不大面积铺色。纹理（扫描线/内高光）压在 3% 透明度量级，不影响可读性。
private val GlassTop = Color(0xF21B1D21)
private val GlassBottom = Color(0xF5121316)
private val PrimaryTop = Color(0xF51C2127)
private val PrimaryBottom = Color(0xF5141518)
private val ChipBg = Color(0xFF222428)
private val Titanium = Color(0x3FC9CED6)
private val NeutralBorder = Color(0x2EFFFFFF)
private val InnerHighlight = Color(0x12FFFFFF)
private val Scanline = Color(0x08FFFFFF)
private val Ink = Color(0xFFF5F1EA)
private val Dim = Color(0xFFA8A29A)
private val IceBlue = Color(0xFF8FD6FF)
private val IceBorder = Color(0x668FD6FF)
private val DoneTeal = Color(0xFF7FB8A6)

/** 切削角外形：左上和右下各切一刀，仪器面板感。 */
private class ChamferShape(private val cut: Dp) : Shape {
    override fun createOutline(size: Size, layoutDirection: LayoutDirection, density: Density): Outline {
        val c = with(density) { cut.toPx() }
        val path = Path().apply {
            moveTo(c, 0f)
            lineTo(size.width, 0f)
            lineTo(size.width, size.height - c)
            lineTo(size.width - c, size.height)
            lineTo(0f, size.height)
            lineTo(0f, c)
            close()
        }
        return Outline.Generic(path)
    }
}

private fun chamfer(cut: Dp): Shape = ChamferShape(cut)

/** 仪器玻璃：纵向深色渐变 + 克制扫描线 + 顶部内高光 + 钛灰细边。 */
private fun Modifier.instrumentGlass(cut: Dp = 10.dp, borderColor: Color = Titanium): Modifier =
    this
        .clip(chamfer(cut))
        .background(Brush.verticalGradient(listOf(GlassTop, GlassBottom)))
        .drawBehind {
            val step = 6.dp.toPx()
            var y = step
            while (y < size.height) {
                drawLine(Scanline, Offset(0f, y), Offset(size.width, y), 1f)
                y += step
            }
            drawLine(InnerHighlight, Offset(0f, 0.5f), Offset(size.width, 0.5f), 1f)
        }
        .border(1.dp, borderColor, chamfer(cut))

/** 等宽 metadata 小字：eyebrow / 状态刻度 / 计数都用它。
 *  12sp + Medium：VR 屏像素密度低，10sp 细字重会闪烁，低于 Meta 可读性底线。 */
@Composable
private fun MetaText(text: String, color: Color = Dim, modifier: Modifier = Modifier) {
    Text(
        text,
        color = color,
        fontSize = 12.sp,
        fontFamily = FontFamily.Monospace,
        fontWeight = FontWeight.Medium,
        letterSpacing = 0.12.em,
        modifier = modifier,
    )
}

@Composable
private fun HairLine(modifier: Modifier = Modifier) {
    Box(modifier.fillMaxWidth().height(1.dp).background(Color(0x1FFFFFFF)))
}

// ---- 自绘几何 glyph（无依赖）：准星 / 声音 / 手账 ----

@Composable
private fun GlyphCrosshair(tint: Color, modifier: Modifier = Modifier.size(14.dp)) {
    Canvas(modifier) {
        val r = size.minDimension / 2f
        val c = center
        drawCircle(tint, r * 0.6f, c, style = Stroke(width = 1.5f))
        drawCircle(tint, r * 0.16f, c)
        val t = r * 0.3f
        drawLine(tint, Offset(c.x, 0f), Offset(c.x, t), 1.5f)
        drawLine(tint, Offset(c.x, size.height), Offset(c.x, size.height - t), 1.5f)
        drawLine(tint, Offset(0f, c.y), Offset(t, c.y), 1.5f)
        drawLine(tint, Offset(size.width, c.y), Offset(size.width - t, c.y), 1.5f)
    }
}

@Composable
private fun GlyphSound(tint: Color, muted: Boolean, modifier: Modifier = Modifier.size(14.dp)) {
    Canvas(modifier) {
        val w = size.width
        val h = size.height
        // 扬声器：小方块 + 三角
        drawRect(tint, Offset(0f, h * 0.32f), androidx.compose.ui.geometry.Size(w * 0.24f, h * 0.36f))
        val path = androidx.compose.ui.graphics.Path().apply {
            moveTo(w * 0.24f, h * 0.32f)
            lineTo(w * 0.52f, h * 0.1f)
            lineTo(w * 0.52f, h * 0.9f)
            lineTo(w * 0.24f, h * 0.68f)
            close()
        }
        drawPath(path, tint)
        if (muted) {
            drawLine(tint, Offset(w * 0.62f, h * 0.28f), Offset(w * 0.95f, h * 0.72f), 1.6f)
        } else {
            drawArc(tint, -55f, 110f, false, Offset(w * 0.5f, h * 0.22f), androidx.compose.ui.geometry.Size(w * 0.42f, h * 0.56f), style = Stroke(1.4f))
        }
    }
}

@Composable
private fun GlyphAlbum(tint: Color, modifier: Modifier = Modifier.size(14.dp)) {
    Canvas(modifier) {
        val w = size.width
        val h = size.height
        drawRect(tint, Offset(w * 0.12f, h * 0.08f), androidx.compose.ui.geometry.Size(w * 0.76f, h * 0.84f), style = Stroke(1.4f))
        drawLine(tint, Offset(w * 0.3f, h * 0.08f), Offset(w * 0.3f, h * 0.92f), 1.2f)
        drawLine(tint, Offset(w * 0.42f, h * 0.32f), Offset(w * 0.76f, h * 0.32f), 1.2f)
        drawLine(tint, Offset(w * 0.42f, h * 0.52f), Offset(w * 0.76f, h * 0.52f), 1.2f)
    }
}

/**
 * 常驻界面是一条停靠仪器条（固定世界坐标，不随头动）。玩法说明、呼吸和持物反馈
 * 由空间中的物体承担；模拟器方向键与场景码只有显式打开调试模式时才出现在 SIM INPUT 区。
 */
@Composable
fun BreathGameScreen(
    state: SortState,
    onStart: () -> Unit,
    onToggleMute: () -> Unit,
    onPointerTap: () -> Unit,
    onAimTurn: (dyaw: Double, dpitch: Double) -> Unit,
    modifier: Modifier = Modifier,
    audioMode: String = "平面音效",
    immersion: Int? = null,
    stageAlive: Boolean = false,
    stageResult: String? = null,
    onEnterSpace: () -> Unit = {},
    onOpenAlbum: () -> Unit = {},
    onShrink: () -> Unit = {},
    onEnlarge: () -> Unit = {},
    onClose: () -> Unit = {},
    onSceneCode: (Int) -> Unit = {},
    debugControls: Boolean = false,
    ritualActive: Boolean = false,
    ritualCue: String = "",
    /** 窗口管理行（缩小/放大/关闭）：真机空间面板用；模拟器窗口由系统 caption 管，传 false。 */
    showWindowActions: Boolean = true,
    /** 调试区里的 1/2/3 场景码：演示验收用；模拟器窗口隐藏以减少调试感。 */
    showDebugSceneCodes: Boolean = true,
    /** 歧义遗物拿起/放入时的一行情境反应；非空时临时替换状态行。 */
    reaction: String = "",
) {
    Column(
        modifier = modifier
            .width(if (debugControls) 610.dp else 510.dp)
            .instrumentGlass(cut = 12.dp)
            .padding(horizontal = 20.dp, vertical = 16.dp),
    ) {
        // ---- 标题与状态：eyebrow + 标题 + 实时状态；静音/手账为次要操作 ----
        Row(verticalAlignment = Alignment.CenterVertically) {
            Column(modifier = Modifier.weight(1f)) {
                MetaText("SPATIAL ARCHIVE / 07")
                Spacer(Modifier.height(4.dp))
                Text("清空", color = Ink, fontSize = 24.sp)
                Spacer(Modifier.height(2.dp))
                Text(
                    when {
                        reaction.isNotEmpty() -> reaction
                        ritualActive && ritualCue.isNotEmpty() -> "跟随呼吸 · $ritualCue"
                        state.phase == Phase.Idle -> "看向遗物，捏合拿起"
                        state.phase == Phase.Sorting -> "已安放 ${state.sortedCount} / ${state.total}"
                        else -> endingRemark(state.boxCounts)
                    },
                    color = when {
                        reaction.isNotEmpty() -> Color(0xFFFFD27F)
                        ritualActive -> IceBlue
                        else -> Dim
                    },
                    fontSize = 13.sp,
                )
            }
            InstrumentChip(
                label = if (state.muted) "恢复声音" else "静音",
                onClick = onToggleMute,
                glyph = { GlyphSound(Dim, muted = state.muted) },
            )
            Spacer(Modifier.width(8.dp))
            InstrumentChip(
                label = "手账",
                onClick = onOpenAlbum,
                glyph = { GlyphAlbum(Dim) },
            )
        }

        // ---- 当前主操作：每屏一个。真机 Sorting 靠捏合，不显示主按钮 ----
        when {
            !stageAlive -> {
                Spacer(Modifier.height(14.dp))
                PrimaryAction(
                    label = if (stageResult == null) "进入房间" else "重新进入房间",
                    meta = "ENTER STAGE",
                    onClick = onEnterSpace,
                )
            }
            state.phase == Phase.Idle || state.phase == Phase.Ended -> {
                Spacer(Modifier.height(14.dp))
                PrimaryAction(
                    label = if (state.phase == Phase.Ended) "再整理一次" else "开始整理",
                    meta = if (state.phase == Phase.Ended) "REPLAY" else "BEGIN SORT",
                    onClick = onStart,
                    enabled = (com.spatialfab.app.game.BreathApp.scene?.relicCount() ?: 0) > 0,
                )
                if ((com.spatialfab.app.game.BreathApp.scene?.relicCount() ?: 0) == 0) {
                    Spacer(Modifier.height(8.dp))
                    Text("旧房间正在显现…", color = Dim, fontSize = 13.sp)
                }
            }
            debugControls -> {
                // 模拟器 Sorting：主操作是确认射线（鼠标可玩）；方向键在下方 SIM INPUT
                Spacer(Modifier.height(14.dp))
                PrimaryAction(label = "确认射线：拿起 / 装箱", meta = "CONFIRM", onClick = onPointerTap)
            }
        }

        // ---- 次要操作 ----
        if (showWindowActions) {
            Spacer(Modifier.height(10.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                InstrumentChip("缩小", onShrink, Modifier.weight(1f))
                InstrumentChip("放大", onEnlarge, Modifier.weight(1f))
                InstrumentChip("关闭", onClose, Modifier.weight(1f))
            }
        }

        // ---- SIM INPUT footer：模拟器输入，不抢主层级 ----
        if (debugControls) {
            Spacer(Modifier.height(12.dp))
            HairLine()
            Spacer(Modifier.height(8.dp))
            MetaText("SIM INPUT · $audioMode" + (immersion?.let { " · 透视 ${100 - it}%" } ?: ""))
            if (showDebugSceneCodes) {
                Spacer(Modifier.height(8.dp))
                SceneCodeRow(onSceneCode)
            }
            Spacer(Modifier.height(8.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                InstrumentChip("左转", { onAimTurn(-5.0, 0.0) }, Modifier.weight(1f))
                InstrumentChip("抬头", { onAimTurn(0.0, 5.0) }, Modifier.weight(1f))
                InstrumentChip("低头", { onAimTurn(0.0, -5.0) }, Modifier.weight(1f))
                InstrumentChip("右转", { onAimTurn(5.0, 0.0) }, Modifier.weight(1f))
            }
            // 确认在主区已是主操作时（模拟器 Sorting）不重复出现
            if (state.phase != Phase.Sorting || !stageAlive) {
                Spacer(Modifier.height(8.dp))
                InstrumentChip("确认射线：拿起 / 装箱", onPointerTap, Modifier.fillMaxWidth())
            }
        }
    }
}

/** 中性紧凑 chip：石墨底 + 钛灰细边，可选自绘 glyph。 */
@Composable
private fun InstrumentChip(
    label: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    glyph: (@Composable () -> Unit)? = null,
) {
    Row(
        modifier = modifier
            .height(38.dp)
            .clip(chamfer(6.dp))
            .background(ChipBg)
            .border(1.dp, NeutralBorder, chamfer(6.dp))
            .clickable(onClick = onClick)
            .padding(horizontal = 12.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.Center,
    ) {
        glyph?.let {
            it()
            Spacer(Modifier.width(7.dp))
        }
        Text(label, color = Ink, fontSize = 13.sp)
    }
}

/** 仪器感主动作：切角 + 细冰蓝边 + 左侧准星 glyph + 白字与等宽 metadata。 */
@Composable
private fun PrimaryAction(
    label: String,
    meta: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
) {
    Row(
        modifier = modifier
            .fillMaxWidth()
            .clip(chamfer(8.dp))
            .background(Brush.verticalGradient(listOf(PrimaryTop, PrimaryBottom)))
            .border(1.dp, if (enabled) IceBorder else NeutralBorder, chamfer(8.dp))
            .clickable(enabled = enabled, onClick = onClick)
            .padding(horizontal = 14.dp, vertical = 12.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        GlyphCrosshair(if (enabled) IceBlue else Dim)
        Spacer(Modifier.width(10.dp))
        Text(label, color = if (enabled) Ink else Dim, fontSize = 16.sp, modifier = Modifier.weight(1f))
        MetaText(meta, color = if (enabled) IceBlue else Dim)
    }
}

@Composable
private fun SceneCodeRow(onSceneCode: (Int) -> Unit) {
    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
        listOf(SceneCodes.ENTER, SceneCodes.HALFWAY, SceneCodes.DARK).forEach { code ->
            Box(
                modifier = Modifier
                    .weight(1f)
                    .height(32.dp)
                    .clip(chamfer(5.dp))
                    .background(ChipBg)
                    .border(1.dp, NeutralBorder, chamfer(5.dp))
                    .clickable { onSceneCode(code) },
                contentAlignment = Alignment.Center,
            ) {
                MetaText("$code ${SceneCodes.label(code)}")
            }
        }
    }
}

/** 箱铭牌四态：窄条 + 短竖线 + 等宽计数；默认中性，指向冰蓝边，选中更亮，完成青绿勾。 */
@Composable
fun SpatialBoxTag(label: String, count: Int, color: Color, state: TargetVisualState = TargetVisualState.DEFAULT) {
    val done = state == TargetVisualState.COMPLETED
    val borderColor = when (state) {
        TargetVisualState.POINTING -> IceBorder
        TargetVisualState.SELECTED -> IceBlue
        TargetVisualState.COMPLETED -> Color(0x557FB8A6)
        TargetVisualState.DEFAULT -> NeutralBorder
    }
    val accent = if (done) DoneTeal else color
    Row(
        modifier = Modifier
            .clip(chamfer(5.dp))
            .background(Brush.verticalGradient(listOf(GlassTop, GlassBottom)))
            .border(1.dp, borderColor, chamfer(5.dp))
            .padding(horizontal = 12.dp, vertical = 7.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Box(Modifier.width(2.dp).height(14.dp).background(accent))
        Spacer(Modifier.width(8.dp))
        Text(label, color = Ink, fontSize = 14.sp)
        Spacer(Modifier.width(10.dp))
        Text(
            if (done) "$count ✓" else "$count",
            color = accent,
            fontSize = 13.sp,
            fontFamily = FontFamily.Monospace,
        )
    }
}

/** 手持遗物标签：HOLDING metadata + 名称 + 正在播放的记忆字幕。 */
@Composable
fun SpatialCarryTag(name: String, subtitle: String = "") {
    Column(
        modifier = Modifier
            .widthIn(max = 360.dp)
            .clip(chamfer(6.dp))
            .background(Brush.verticalGradient(listOf(GlassTop, GlassBottom)))
            .border(1.dp, Color(0x88FFD27F), chamfer(6.dp))
            .padding(horizontal = 14.dp, vertical = 9.dp),
    ) {
        MetaText("HOLDING // MEMORY", color = Color(0xFFFFD27F))
        Spacer(Modifier.height(2.dp))
        Text(name, color = Ink, fontSize = 16.sp)
        if (subtitle.isNotEmpty()) {
            Spacer(Modifier.height(4.dp))
            Text(subtitle, color = Dim, fontSize = 12.sp, lineHeight = 16.sp)
        }
    }
}

/** 情境快捷操作卡：紧凑目标读取器——metadata + 目标名 + 动作，切角与角括号。 */
@Composable
fun SpatialQuickActionCard(card: QuickActionCard) {
    val kindEn = if (card.targetKind.contains("分类箱")) "BIN" else "RELIC"
    Column(
        modifier = Modifier
            .widthIn(min = 220.dp)
            .clip(chamfer(8.dp))
            .background(Brush.verticalGradient(listOf(GlassTop, GlassBottom)))
            .drawBehind {
                // 角括号：读取器取景框
                val len = 10.dp.toPx()
                val inset = 4.dp.toPx()
                val stroke = 1.2f
                drawLine(IceBorder, Offset(inset, inset), Offset(inset + len, inset), stroke)
                drawLine(IceBorder, Offset(inset, inset), Offset(inset, inset + len), stroke)
                drawLine(IceBorder, Offset(size.width - inset, inset), Offset(size.width - inset - len, inset), stroke)
                drawLine(IceBorder, Offset(size.width - inset, inset), Offset(size.width - inset, inset + len), stroke)
                drawLine(IceBorder, Offset(inset, size.height - inset), Offset(inset + len, size.height - inset), stroke)
                drawLine(IceBorder, Offset(inset, size.height - inset), Offset(inset, size.height - inset - len), stroke)
                drawLine(IceBorder, Offset(size.width - inset, size.height - inset), Offset(size.width - inset - len, size.height - inset), stroke)
                drawLine(IceBorder, Offset(size.width - inset, size.height - inset), Offset(size.width - inset, size.height - inset - len), stroke)
            }
            .border(1.dp, IceBorder, chamfer(8.dp))
            .padding(horizontal = 18.dp, vertical = 12.dp),
    ) {
        MetaText("TARGET // $kindEn", color = IceBlue)
        Spacer(Modifier.height(3.dp))
        Text(card.title, color = Ink, fontSize = 18.sp)
        Spacer(Modifier.height(6.dp))
        Row(verticalAlignment = Alignment.CenterVertically) {
            GlyphCrosshair(IceBlue, Modifier.size(11.dp))
            Spacer(Modifier.width(7.dp))
            Text(card.pinchAction, color = IceBlue, fontSize = 13.sp, textAlign = TextAlign.Start)
        }
    }
}
