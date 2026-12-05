package com.spatialfab.app.content

import androidx.compose.foundation.background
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
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.pico.spatial.ui.design.Button
import com.pico.spatial.ui.design.Divider
import com.pico.spatial.ui.design.Text
import com.spatialfab.app.game.BreathApp
import com.spatialfab.app.game.Phase
import com.spatialfab.app.game.RitualBeat
import com.spatialfab.app.game.SceneCodes
import com.spatialfab.app.game.SortBox
import com.spatialfab.app.game.SortState

private val CardBg = Color(0xFF18202F)
private val ChipBg = Color(0xFF233044)
private val Cyan = Color(0xFF7FD8FF)
private val Gold = Color(0xFFFFD27F)
private val Dim = Color(0xFF9AA6B8)
private val BoxColors = listOf(Color(0xFFFFD27F), Color(0xFF7FD8FF), Color(0xFF73D580), Color(0xFF9AA6B8))

/**
 * 《清空 · MR》主界面：进门呼吸 / 整理中 / 告别 / 结算 + 常驻静音开关。
 * 状态是 [SortState]，跨 planar HUD 与 Stage 3D 两棵 Compose 树共享。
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
    onSceneCode: (Int) -> Unit = {},
) {
    Hud(
        state = state,
        onStart = onStart,
        onToggleMute = onToggleMute,
        onPointerTap = onPointerTap,
        onAimTurn = onAimTurn,
        modifier = modifier,
        audioMode = audioMode,
        immersion = immersion,
        stageAlive = stageAlive,
        stageResult = stageResult,
        onEnterSpace = onEnterSpace,
        onOpenAlbum = onOpenAlbum,
        onSceneCode = onSceneCode,
    )
}

@Composable
private fun Hud(
    state: SortState,
    onStart: () -> Unit,
    onToggleMute: () -> Unit,
    onPointerTap: () -> Unit,
    onAimTurn: (dyaw: Double, dpitch: Double) -> Unit,
    audioMode: String,
    immersion: Int?,
    stageAlive: Boolean,
    stageResult: String?,
    onEnterSpace: () -> Unit,
    onOpenAlbum: () -> Unit,
    onSceneCode: (Int) -> Unit,
    modifier: Modifier = Modifier,
) {
    Column(
        modifier = modifier
            .width(760.dp)
            .background(CardBg, RoundedCornerShape(24.dp))
            .padding(horizontal = 28.dp, vertical = 24.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        // 静音开关：独占最上面一行
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.End,
        ) {
            Row(
                modifier = Modifier
                    .height(56.dp)
                    .background(ChipBg, RoundedCornerShape(20.dp))
                    .clickable { onToggleMute() }
                    .padding(horizontal = 20.dp, vertical = 12.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Box(
                    modifier = Modifier
                        .size(14.dp)
                        .background(
                            if (state.muted) Color(0xFFFF9A9A) else Cyan,
                            RoundedCornerShape(7.dp),
                        ),
                )
                Spacer(Modifier.width(8.dp))
                Text(
                    if (state.muted) "已静音 · 点击恢复" else "有声 · 点击静音",
                    color = if (state.muted) Color(0xFFFF9A9A) else Cyan,
                    fontSize = 16.sp,
                )
            }
        }
        Spacer(Modifier.height(8.dp))

        // 音频走空间链路还是平面回退，以及 Stage 建好的透视比例（系统手势可来回滑）
        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.Start) {
            val meshes = BreathApp.scene?.meshCount ?: 0
            Text(
                "$audioMode · " +
                    (immersion?.let { "透视 ${100 - it}% · 系统手势可调" } ?: "平面窗口") +
                    (if (meshes > 0) " · 真实家具遮挡 $meshes" else ""),
                color = Dim,
                fontSize = 14.sp,
            )
        }
        // 系统没把应用切进 FullSpace 时（模拟器上尤其如此），Stage 只能自己开
        if (!stageAlive) {
            Spacer(Modifier.height(8.dp))
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(44.dp)
                    .background(Color(0xFF2A3F5C), RoundedCornerShape(12.dp))
                    .clickable { onEnterSpace() },
                contentAlignment = Alignment.Center,
            ) {
                Text(
                    "打开空间舞台（老房间 3D）" + (stageResult?.let { " · $it" } ?: ""),
                    color = Cyan,
                    fontSize = 16.sp,
                )
            }
        }
        // 第三态窗口入口：遗物手账（体积箱，可与 HUD / Stage 并存）
        Spacer(Modifier.height(8.dp))
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(48.dp)
                .background(Color(0xFF3A2F1C), RoundedCornerShape(12.dp))
                .clickable { onOpenAlbum() },
            contentAlignment = Alignment.Center,
        ) {
            Text("▣ 遗物手账（多窗口 · 3D 玻璃箱）", color = Gold, fontSize = 16.sp)
        }
        Spacer(Modifier.height(8.dp))
        SceneCodeRow(onSceneCode)
        Spacer(Modifier.height(10.dp))

        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Text("清空 · MR", color = Cyan, fontSize = 30.sp)
            Spacer(Modifier.weight(1f))
            if (state.phase == Phase.Sorting) {
                Text("${state.sortedCount}", color = Gold, fontSize = 26.sp)
                Text(" / ${state.total}", color = Dim, fontSize = 20.sp)
            }
        }
        Spacer(Modifier.height(14.dp))
        Divider(color = Color(0xFF2A3648), thickness = 2.dp)
        Spacer(Modifier.height(16.dp))

        when {
            BreathApp.ritual == RitualBeat.Intro -> RitualCard(
                title = "先把呼吸放稳",
                hint = "三次呼吸之后，开始整理这间屋子。",
            )
            BreathApp.ritual == RitualBeat.Outro -> RitualCard(
                title = "告别",
                hint = "灯灭了。再呼吸两次。",
            )
            state.phase == Phase.Idle ->
                StartCard(onStart = onStart, onPointerTap = onPointerTap, onAimTurn = onAimTurn)
            state.phase == Phase.Sorting ->
                SortingCard(state = state, onPointerTap = onPointerTap, onAimTurn = onAimTurn)
            else ->
                EndCard(state = state, onStart = onStart, onPointerTap = onPointerTap, onAimTurn = onAimTurn)
        }
    }
}

@Composable
private fun RitualCard(title: String, hint: String) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Text(title, color = Color.White, fontSize = 28.sp)
        Spacer(Modifier.height(12.dp))
        Text(
            BreathApp.ritualCue,
            color = Cyan,
            fontSize = 52.sp,
        )
        Spacer(Modifier.height(8.dp))
        Text(
            "第 ${BreathApp.ritualCycle} / ${BreathApp.ritualCycles} 次",
            color = Gold,
            fontSize = 20.sp,
        )
        Spacer(Modifier.height(12.dp))
        Text(hint, color = Dim, fontSize = 18.sp, textAlign = TextAlign.Center)
    }
}

@Composable
private fun StartCard(onStart: () -> Unit, onPointerTap: () -> Unit, onAimTurn: (Double, Double) -> Unit) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Text(
            "整理这间屋子：注视一件遗物，把它拿起，放进\n留下 / 捐赠 / 回收 / 丢弃 四个箱子之一。\n全部装完，灯会一盏一盏熄灭。",
            color = Color.White,
            fontSize = 20.sp,
            textAlign = TextAlign.Center,
        )
        Spacer(Modifier.height(20.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(16.dp)) {
            Button(onClick = { onStart() }) {
                Text("开始", color = Color.White, fontSize = 22.sp)
            }
        }
        // 房间 GLB 没挂上时「开始」不会有反应（BreathApp.start 会拦下），给个加载提示
        if ((BreathApp.scene?.relicCount() ?: 0) == 0) {
            Spacer(Modifier.height(10.dp))
            Text("房间模型加载中，稍候再开始…", color = Dim, fontSize = 15.sp)
        }
        Spacer(Modifier.height(12.dp))
        TapStrip(onPointerTap, onAimTurn)
    }
}

@Composable
private fun SortingCard(state: SortState, onPointerTap: () -> Unit, onAimTurn: (Double, Double) -> Unit) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Row(verticalAlignment = Alignment.Bottom) {
            Text("已用 ", color = Dim, fontSize = 18.sp)
            Text("${state.elapsed.toInt()}", color = Cyan, fontSize = 44.sp)
            Text(" 秒", color = Dim, fontSize = 18.sp)
        }
        Spacer(Modifier.height(10.dp))
        Text(
            carriedText(state),
            color = if (state.carried != null) Gold else Dim,
            fontSize = 20.sp,
        )
        Spacer(Modifier.height(14.dp))
        BoxLegend(state)
        Spacer(Modifier.height(16.dp))
        TapStrip(onPointerTap, onAimTurn)
    }
}

@Composable
private fun EndCard(state: SortState, onStart: () -> Unit, onPointerTap: () -> Unit, onAimTurn: (Double, Double) -> Unit) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Text("屋子清空了", color = Color.White, fontSize = 28.sp)
        Spacer(Modifier.height(8.dp))
        Text(
            "${state.elapsed.toInt()} 秒整理 ${state.total} 件遗物",
            color = Gold,
            fontSize = 22.sp,
        )
        Spacer(Modifier.height(10.dp))
        BoxLegend(state)
        Spacer(Modifier.height(18.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(16.dp)) {
            Button(onClick = { onStart() }) {
                Text("再来一轮", color = Color.White, fontSize = 22.sp)
            }
        }
        Spacer(Modifier.height(12.dp))
        TapStrip(onPointerTap, onAimTurn)
    }
}

/** 四个箱子的图例与已装件数。 */
@Composable
private fun BoxLegend(state: SortState) {
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        SortBox.values().forEachIndexed { i, box ->
            Row(
                modifier = Modifier
                    .weight(1f)
                    .background(ChipBg, RoundedCornerShape(12.dp))
                    .padding(horizontal = 8.dp, vertical = 10.dp),
                horizontalArrangement = Arrangement.Center,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Box(
                    modifier = Modifier
                        .size(12.dp)
                        .background(BoxColors[i], RoundedCornerShape(6.dp)),
                )
                Spacer(Modifier.width(6.dp))
                Text(
                    "${box.label} ${state.boxCounts.getOrElse(i) { 0 }}",
                    color = Color.White,
                    fontSize = 15.sp,
                )
            }
        }
    }
}

/** 手里有什么 / 下一步怎么做。 */
private fun carriedText(state: SortState): String = when (val item = state.carried) {
    null -> "空手 · 注视一件遗物拿起它"
    else -> "手里：${BreathApp.scene?.relicName(item) ?: "遗物"} · 注视箱子放进去"
}

/**
 * 显式的「模拟器 / 键鼠」测试入口：
 *  - 方向按钮 ±5° 转动虚拟视线（模拟器手柄射线不可用，广播 AIM 同源的 VirtualAim 射线接管）；
 *  - 确认条点击 = 对 VirtualAim 射线做 rayCast（拿起 / 装箱），场景没准备好时退回自动拿。
 * 真机上由手柄 / 手势射线接管，这套按钮是备选输入。
 */
@Composable
private fun TapStrip(onPointerTap: () -> Unit, onAimTurn: (Double, Double) -> Unit) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(8.dp),
        ) {
            AimButton("⟲ 左转", Modifier.weight(1f)) { onAimTurn(-5.0, 0.0) }
            AimButton("↑ 抬头", Modifier.weight(1f)) { onAimTurn(0.0, 5.0) }
            AimButton("↓ 低头", Modifier.weight(1f)) { onAimTurn(0.0, -5.0) }
            AimButton("右转 ⟳", Modifier.weight(1f)) { onAimTurn(5.0, 0.0) }
        }
        Spacer(Modifier.height(8.dp))
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(64.dp)
                .background(ChipBg, RoundedCornerShape(14.dp))
                .clickable { onPointerTap() },
            contentAlignment = Alignment.Center,
        ) {
            Text(
                "确认：拿起 / 装箱（对准的遗物）",
                color = Cyan,
                fontSize = 16.sp,
                textAlign = TextAlign.Center,
            )
        }
    }
}

/** 真机演示：1 进门 / 2 过半 / 3 灯灭。 */
@Composable
private fun SceneCodeRow(onSceneCode: (Int) -> Unit) {
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        listOf(SceneCodes.ENTER, SceneCodes.HALFWAY, SceneCodes.DARK).forEach { code ->
            Box(
                modifier = Modifier
                    .weight(1f)
                    .height(44.dp)
                    .background(ChipBg, RoundedCornerShape(12.dp))
                    .clickable { onSceneCode(code) },
                contentAlignment = Alignment.Center,
            ) {
                Text(
                    "$code ${SceneCodes.label(code)}",
                    color = Cyan,
                    fontSize = 15.sp,
                )
            }
        }
    }
}

@Composable
private fun AimButton(label: String, modifier: Modifier = Modifier, onClick: () -> Unit) {
    Box(
        modifier = modifier
            .height(52.dp)
            .background(ChipBg, RoundedCornerShape(12.dp))
            .clickable { onClick() },
        contentAlignment = Alignment.Center,
    ) {
        Text(label, color = Cyan, fontSize = 15.sp)
    }
}
