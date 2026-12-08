package com.spatialfab.app.content

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.wrapContentSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp
import com.pico.spatial.ui.design.Text
import com.pico.spatial.ui.platform.containers.LocalSpatialNavigator
import com.spatialfab.app.ALBUM_WINDOW_ID
import com.spatialfab.app.game.BreathApp
import com.spatialfab.app.game.EventLog
import com.spatialfab.app.game.QuickActionCard
import com.spatialfab.app.game.RayDispatch
import com.spatialfab.app.game.SortBox
import com.spatialfab.app.game.TargetVisualState
import com.spatialfab.app.game.VirtualAim

/**
 * Stage 每帧写入、模拟器 UI 窗口读取的跨 Activity 实时态。
 *
 * Emulator 6.3.0 不渲染 AttachmentPanel（docs/M1-acceptance.md），Stage 内普通
 * Compose 覆盖层也被 FullSpace 忽略；只有独立 planar 窗口可见。窗口是独立
 * Activity，quickCard / boxStates 经这份 Compose 单例共享（mutableStateOf 可跨树观察）。
 */
object EmulatorUiState {
    var quickCard by mutableStateOf(QuickActionCard())
    var boxStates by mutableStateOf(List(SortBox.values().size) { TargetVisualState.DEFAULT })
}

private val EMU_BOX_COLORS = listOf(Color(0xFFFFD27F), Color(0xFF7FD8FF), Color(0xFF73D580), Color(0xFF9AA6B8))

/**
 * 模拟器专用 UI 窗口内容：镜像同一套实时状态（[BreathApp.state] + [EmulatorUiState]），
 * 按钮走与空间 HUD 完全相同的真实链路（VirtualAim 射线 + RayDispatch）。
 * 仅模拟器注册 / 打开（见 Main.kt 与 BreathSpace），不是生产空间 UI 的替代。
 *
 * 模拟器上空白窗口区域会被合成为白面（透明主题 / 关原生材质都试过，无效），
 * 所以不做全屏透明覆盖，而是内容尺寸（ContentSize）的悬浮面板：窗口收到实际
 * 面板大小，没有空白可铺白。场景内的指向光线由 ECS PointerVisuals 承担。
 */
@Composable
fun EmulatorUiWindow() {
    val navigator = LocalSpatialNavigator.current
    val state = BreathApp.state
    val quickCard = EmulatorUiState.quickCard
    val boxStates = EmulatorUiState.boxStates
    Column(
        modifier = Modifier
            .wrapContentSize()
            .background(Color.Transparent)
            .padding(12.dp),
    ) {
        // 持物标签（如有）
        state.carried?.let { index ->
            SpatialCarryTag(BreathApp.scene?.relicName(index) ?: "?")
            Spacer(Modifier.height(8.dp))
        }
        // 情境目标读取器（hover / 持物时可见；分类箱与遗物同一锚点）
        if (quickCard.visible) {
            SpatialQuickActionCard(quickCard)
            Spacer(Modifier.height(8.dp))
        }
        // 分类铭牌，四态与空间面板同源
        Text(
            "DESTINATIONS",
            color = Color(0xFFA8A29A),
            fontSize = 10.sp,
            fontFamily = FontFamily.Monospace,
            letterSpacing = 0.16.em,
        )
        Spacer(Modifier.height(5.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            SortBox.values().forEachIndexed { index, box ->
                SpatialBoxTag(
                    label = box.label,
                    count = state.boxCounts.getOrElse(index) { 0 },
                    color = EMU_BOX_COLORS[index],
                    state = boxStates.getOrElse(index) { TargetVisualState.DEFAULT },
                )
            }
        }
        Spacer(Modifier.height(10.dp))
        // dock：与空间 HUD 同一条真实链路，鼠标可玩
        BreathGameScreen(
            state = state,
            onStart = { BreathApp.start() },
            onToggleMute = { BreathApp.toggleMute() },
            // 确认：优先对 VirtualAim 射线做 rayCast（与空间 HUD 同一条真实拾取链路），
            // 场景没准备好时退回自动拿
            onPointerTap = {
                val boundScene = BreathApp.scene
                val ray = VirtualAim.ray
                if (boundScene == null || ray == null || !RayDispatch.fire(boundScene, ray)) {
                    BreathApp.confirm("hud_tap")
                }
            },
            onAimTurn = { dyaw, dpitch -> VirtualAim.turn(dyaw, dpitch) },
            onSceneCode = { BreathApp.applySceneCode(it) },
            audioMode = if (BreathApp.spatial?.ready == true) "空间音频" else "平面音效",
            stageAlive = true,
            onOpenAlbum = {
                navigator.openWindowContainer(id = ALBUM_WINDOW_ID, tag = null, bundle = null)
                EventLog.windowOpened(ALBUM_WINDOW_ID)
            },
            debugControls = true,
            ritualActive = BreathApp.ritual != com.spatialfab.app.game.RitualBeat.None,
            ritualCue = BreathApp.ritualCue,
            // 窗口由系统 caption 管理、场景码只留广播入口：隐藏以减少调试感
            showWindowActions = false,
            showDebugSceneCodes = false,
            reaction = BreathApp.reaction,
        )
    }
}
