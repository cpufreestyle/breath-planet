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
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.pico.spatial.ui.design.Button
import com.pico.spatial.ui.design.Divider
import com.pico.spatial.ui.design.PicoTheme
import com.pico.spatial.ui.design.Switch
import com.pico.spatial.ui.design.Text
import com.spatialfab.app.game.BreathGameState
import com.spatialfab.app.game.Phase

private val BgDark = Color(0xFF0B1020)
private val CardBg = Color(0xFF18202F)
private val Cyan = Color(0xFF7FD8FF)
private val Gold = Color(0xFFFFD27F)
private val Dim = Color(0xFF9AA6B8)

/**
 * 呼吸星球主界面：开始 / 回合中 / 结算三个状态，
 * 加上一个一直可见的静音开关（任务书要求静音开关有效）。
 */
@Composable
fun BreathGameScreen(
    state: BreathGameState,
    onStart: () -> Unit,
    onToggleMute: () -> Unit,
    onPointerTap: () -> Unit,
    modifier: Modifier = Modifier,
    onBack: () -> Unit = onStart,
    audioMode: String = "平面音效",
    immersion: Int? = null,
    stageAlive: Boolean = false,
    stageResult: String? = null,
    onEnterSpace: () -> Unit = {},
) {
    // HUD 用不透明卡片，避免被 3D 场景干扰；外层不再铺满背景，
    // 这样 3D 场景能从卡片四周露出来。
    Hud(
        state = state,
        onStart = onStart,
        onToggleMute = onToggleMute,
        onPointerTap = onPointerTap,
        modifier = modifier,
        onBack = onBack,
        audioMode = audioMode,
        immersion = immersion,
        stageAlive = stageAlive,
        stageResult = stageResult,
        onEnterSpace = onEnterSpace,
    )
}

@Composable
private fun Hud(
    state: BreathGameState,
    onStart: () -> Unit,
    onToggleMute: () -> Unit,
    onPointerTap: () -> Unit,
    onBack: () -> Unit,
    audioMode: String,
    immersion: Int?,
    stageAlive: Boolean,
    stageResult: String?,
    onEnterSpace: () -> Unit,
    modifier: Modifier = Modifier,
) {
    Column(
        modifier = modifier
            .width(760.dp)
            .background(CardBg, RoundedCornerShape(24.dp))
            .padding(horizontal = 28.dp, vertical = 24.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        // 静音开关：独占最上面一行，远离呼吸带的可点区域
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.End,
        ) {
            Row(
                modifier = Modifier
                    .height(56.dp)
                    .background(Color(0xFF233044), RoundedCornerShape(20.dp))
                    .clickable { onToggleMute() }
                    .padding(horizontal = 20.dp, vertical = 12.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Box(
                    modifier = Modifier
                        .size(14.dp)
                        .background(
                            if (state.muted) Color(0xFFFF9A9A) else Color(0xFF7FD8FF),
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

        // MR 状态：音频走空间链路还是平面回退，以及 Stage 建好的透视比例（系统手势可来回滑）
        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.Start) {
            Text(
                "$audioMode · " +
                    (immersion?.let { "透视 ${100 - it}% · 系统手势可调" } ?: "平面窗口"),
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
                    "打开空间舞台（3D 星球）" + (stageResult?.let { " · $it" } ?: ""),
                    color = Cyan,
                    fontSize = 16.sp,
                )
            }
        }
        Spacer(Modifier.height(10.dp))

        // 呼吸引导带：整条可点，作为"点亮一颗星"的快捷区域（模拟器验收用）
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(44.dp)
                .background(Color(0xFF233044), RoundedCornerShape(12.dp))
                .clickable { onPointerTap() },
            contentAlignment = Alignment.Center,
        ) {
            Text(
                if (state.phase == Phase.Playing) "点击此处或下方测试入口 = 点亮一颗星" else "跟着光球呼吸",
                color = Cyan,
                fontSize = 16.sp,
            )
        }
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Text("呼吸星球", color = Cyan, fontSize = 30.sp)
            Spacer(Modifier.weight(1f))
        }
        Spacer(Modifier.height(14.dp))
        Divider(color = Color(0xFF2A3648), thickness = 2.dp)
        Spacer(Modifier.height(16.dp))

        when (state.phase) {
            Phase.Idle -> StartCard(onStart = onStart, onPointerTap = onPointerTap)
            Phase.Playing -> PlayingCard(state = state, onPointerTap = onPointerTap)
            Phase.Ended -> EndCard(state = state, onStart = onStart, onBack = onBack)
        }
    }
}

@Composable
private fun StartCard(onStart: () -> Unit, onPointerTap: () -> Unit) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Text(
            "跟着光球呼吸：变大吸气，变小呼气。\n点亮前方的 6 颗星，完成 60 秒的放松。",
            color = Color.White,
            fontSize = 20.sp,
            textAlign = TextAlign.Center,
        )
        Spacer(Modifier.height(20.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(16.dp)) {
            Button(onClick = { onPointerTap() }) {
                Text("开始", color = Color.White, fontSize = 22.sp)
            }
            PixelTapTarget(onPointerTap = onPointerTap)
        }
    }
}

@Composable
private fun PlayingCard(state: BreathGameState, onPointerTap: () -> Unit) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Row(verticalAlignment = Alignment.Bottom) {
            Text("剩余 ", color = Dim, fontSize = 18.sp)
            Text("${state.secondsLeft}", color = Cyan, fontSize = 44.sp)
            Text(" 秒", color = Dim, fontSize = 18.sp)
        }
        Spacer(Modifier.height(12.dp))
        Row(horizontalArrangement = Arrangement.Center, modifier = Modifier.fillMaxWidth()) {
            Text("已点亮 ", color = Color.White, fontSize = 24.sp)
            Text("${state.litStars}", color = Gold, fontSize = 30.sp)
            Text(" / ${BreathGameState.TOTAL_STARS}", color = Dim, fontSize = 24.sp)
        }
        Spacer(Modifier.height(6.dp))
        Text(
            hintFor(state),
            color = Dim,
            fontSize = 18.sp,
            textAlign = TextAlign.Center,
        )
        Spacer(Modifier.height(16.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(6.dp), modifier = Modifier.fillMaxWidth()) {
            repeat(BreathGameState.TOTAL_STARS) { i ->
                Box(
                    modifier = Modifier
                        .weight(1f)
                        .height(10.dp)
                        .background(
                            if (i < state.litStars) Gold else Color(0xFF2A3648),
                            RoundedCornerShape(5.dp),
                        ),
                )
            }
        }
        Spacer(Modifier.height(16.dp))
        PixelTapTarget(onPointerTap = onPointerTap)
    }
}

@Composable
private fun EndCard(
    state: BreathGameState,
    onStart: () -> Unit,
    onBack: () -> Unit,
) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Text("这一轮完成了", color = Dim, fontSize = 20.sp)
        Spacer(Modifier.height(10.dp))
        Text("${state.litStars}", color = Gold, fontSize = 64.sp)
        Text(
            "/ ${BreathGameState.TOTAL_STARS} 颗星被点亮",
            color = Color.White,
            fontSize = 20.sp,
        )
        Spacer(Modifier.height(20.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(16.dp)) {
            Button(onClick = { onStart() }) {
                Text("再来一轮", color = Color.White, fontSize = 22.sp)
            }
            Button(onClick = { onBack() }) {
                Text("返回", color = Color.White, fontSize = 22.sp)
            }
        }
    }
}

/** 呼吸提示文案：球变大=吸气，球变小=呼气。 */
private fun hintFor(state: BreathGameState): String {
    val growing = state.breathPhase < 0.5f
    return if (growing) "自然吸气" else "缓慢呼气"
}

/**
 * 一个显式的「模拟器 / 键鼠」测试入口。
 * 点击它等价于点中星星；真机上由射线拾取接管。
 */
/** 显式的「模拟器 / 键鼠」测试入口：点击即点亮一颗星。 */
@Composable
private fun PixelTapTarget(onPointerTap: () -> Unit) {
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .height(64.dp)
            .background(Color(0xFF233044), RoundedCornerShape(14.dp))
            .clickable { onPointerTap() },
        contentAlignment = Alignment.Center,
    ) {
        Text(
            "测试入口：点击 = 点亮一颗星",
            color = Cyan,
            fontSize = 16.sp,
            textAlign = TextAlign.Center,
        )
    }
}
