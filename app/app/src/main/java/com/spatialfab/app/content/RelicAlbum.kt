package com.spatialfab.app.content

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.pico.spatial.ui.design.Text
import com.spatialfab.app.game.BreathApp
import com.spatialfab.app.game.Phase
import com.spatialfab.app.game.RELIC_NAMES
import com.spatialfab.app.game.RitualBeat
import com.spatialfab.app.game.SortBox

private val AlbumBg = Color(0xFF171B22)
private val Paper = Color(0xFF252A31)
private val Ink = Color(0xFFE9EFF7)
private val Dim = Color(0xFF93A1B5)
private val Gold = Color(0xFFFFD27F)
private val Cyan = Color(0xFF7FD8FF)
private val BoxColors = listOf(Color(0xFFFFD27F), Color(0xFF7FD8FF), Color(0xFF73D580), Color(0xFF9AA6B8))
private const val ITEMS_PER_PAGE = 8

/** 一本可以放在桌边翻的书：每次展开八件遗物，不使用滚动清单。 */
@Composable
fun RelicAlbum() {
    val state = BreathApp.state
    val placements = BreathApp.placements
    var page by remember { mutableIntStateOf(0) }
    val pageCount = (RELIC_NAMES.size + ITEMS_PER_PAGE - 1) / ITEMS_PER_PAGE
    page = page.coerceIn(0, pageCount - 1)

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(AlbumBg, RoundedCornerShape(28.dp))
            .padding(horizontal = 30.dp, vertical = 26.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Text("遗物手账", color = Gold, fontSize = 32.sp, textAlign = TextAlign.Center)
        Spacer(Modifier.height(4.dp))
        Text("周秀兰（1943—2026）· 他替她守到最后的旧房间", color = Dim, fontSize = 16.sp)
        Spacer(Modifier.height(12.dp))

        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            SortBox.values().forEachIndexed { index, box ->
                Row(
                    modifier = Modifier.weight(1f),
                    horizontalArrangement = Arrangement.Center,
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Box(Modifier.size(10.dp).background(BoxColors[index], RoundedCornerShape(5.dp)))
                    Spacer(Modifier.width(6.dp))
                    Text("${box.label} ${state.boxCounts.getOrElse(index) { 0 }}", color = BoxColors[index], fontSize = 16.sp)
                }
            }
        }
        Spacer(Modifier.height(12.dp))
        Text(
            when {
                BreathApp.ritual == RitualBeat.Intro -> "进门 · 跟着房间里的光呼吸"
                BreathApp.ritual == RitualBeat.Outro -> "灯灭了 · 再陪这间屋子两口气"
                state.phase == Phase.Idle -> "尚未开始整理 · 全书 ${RELIC_NAMES.size} 件"
                state.phase == Phase.Sorting -> "整理中 · 已安放 ${state.sortedCount}/${state.total}"
                else -> "整理完毕 · ${state.sortedCount} 件各归其所 · 用时 ${state.elapsed.toInt()} 秒"
            },
            color = if (state.phase == Phase.Ended) Gold else Cyan,
            fontSize = 18.sp,
        )
        Spacer(Modifier.height(16.dp))

        val start = page * ITEMS_PER_PAGE
        Row(modifier = Modifier.fillMaxWidth().weight(1f), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            repeat(2) { leaf ->
                Column(
                    modifier = Modifier
                        .weight(1f)
                        .fillMaxSize()
                        .background(Paper, RoundedCornerShape(8.dp))
                        .padding(horizontal = 20.dp, vertical = 22.dp),
                ) {
                    Text(if (leaf == 0) "留下过什么" else "将要往哪里去", color = Dim, fontSize = 15.sp)
                    Spacer(Modifier.height(14.dp))
                    repeat(ITEMS_PER_PAGE / 2) { row ->
                        val index = start + leaf * (ITEMS_PER_PAGE / 2) + row
                        RELIC_NAMES.getOrNull(index)?.let { name ->
                            AlbumEntry(index, name, placements[index])
                        }
                    }
                }
            }
        }

        Spacer(Modifier.height(16.dp))
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween,
        ) {
            PageTurn("← 上一页", page > 0) { page-- }
            Text("${page + 1} / $pageCount", color = Dim, fontSize = 17.sp)
            PageTurn("下一页 →", page < pageCount - 1) { page++ }
        }
    }
}

@Composable
private fun AlbumEntry(index: Int, name: String, box: Int?) {
    Column(modifier = Modifier.fillMaxWidth().padding(vertical = 12.dp)) {
        Text(String.format("%02d", index + 1), color = Dim, fontSize = 13.sp)
        Spacer(Modifier.height(3.dp))
        Text(name, color = if (box == null) Dim else Ink, fontSize = 20.sp)
        Spacer(Modifier.height(3.dp))
        Text(
            box?.let { "→ ${SortBox.values()[it].label}" } ?: "仍在房间里",
            color = box?.let { BoxColors[it] } ?: Dim,
            fontSize = 15.sp,
        )
    }
}

@Composable
private fun PageTurn(label: String, enabled: Boolean, onClick: () -> Unit) {
    Box(
        modifier = Modifier
            .width(150.dp)
            .height(50.dp)
            .background(if (enabled) Color(0xFF35404D) else Color(0xFF22272E), RoundedCornerShape(14.dp))
            .clickable(enabled = enabled, onClick = onClick),
        contentAlignment = Alignment.Center,
    ) {
        Text(label, color = if (enabled) Ink else Dim, fontSize = 17.sp)
    }
}
