package org.stillplayer.vr

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectDragGestures
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.input.key.onPreviewKeyEvent
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.input.pointer.PointerEventPass
import androidx.compose.ui.input.pointer.PointerEventType
import androidx.compose.ui.semantics.ProgressBarRangeInfo
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.progressBarRangeInfo
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.setProgress
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.pico.spatial.ui.design.Text
import org.stillplayer.common.Playback
import kotlinx.coroutines.delay
import kotlin.math.roundToLong

internal val ink = Color(0xFF11151B)
internal val panel = Color(0xFF232C37)
internal val text = Color(0xFFF2F6FA)
internal val muted = Color(0xFFAFBDCB)
internal val accent = Color(0xFFD3EAFA)
internal val line = Color(0xFF405062)

internal enum class Symbol { PLAY, PAUSE, BACK, PREVIOUS, NEXT, QUALITY, SCREEN, PLUS, MINUS, FOLDER, INFO, ARROW, CLOSE, NIGHT, PIN }

@Composable
internal fun PlaybackDock(playing: Boolean, settingsOpen: Boolean, content: @Composable () -> Unit) {
    var visible by remember { mutableStateOf(true) }
    var pointedAt by remember { mutableStateOf(false) }
    var pressed by remember { mutableStateOf(false) }
    var interaction by remember { mutableIntStateOf(0) }
    val keepOpen = !playing || settingsOpen || pointedAt || pressed
    LaunchedEffect(keepOpen, interaction) {
        if (keepOpen) visible = true
        else {
            delay(5_000)
            visible = false
        }
    }
    Box(Modifier.width(920.dp).heightIn(min = 148.dp), contentAlignment = Alignment.Center) {
        AnimatedVisibility(visible, enter = fadeIn(tween(230)), exit = fadeOut(tween(950))) {
            Box(Modifier
                .onPreviewKeyEvent { interaction++; false }
                .pointerInput(Unit) {
                    awaitPointerEventScope {
                        while (true) {
                            val event = awaitPointerEvent(PointerEventPass.Initial)
                            when (event.type) {
                                PointerEventType.Enter -> pointedAt = true
                                PointerEventType.Exit -> pointedAt = false
                            }
                            val down = event.changes.any { it.pressed }
                            if (down || pressed || event.type == PointerEventType.Scroll) interaction++
                            pressed = down
                        }
                    }
                }) { content() }
        }
        AnimatedVisibility(!visible, enter = fadeIn(tween(280, delayMillis = 680)), exit = fadeOut(tween(120))) {
            Box(Modifier.size(100.dp, 46.dp)
                .semantics { contentDescription = "显示播放控制" }
                .clickable(role = Role.Button) { visible = true; interaction++ },
                contentAlignment = Alignment.Center) {
                Box(Modifier.size(44.dp, 5.dp).clip(CircleShape).background(accent.copy(alpha = .58f)))
            }
        }
    }
}

@Composable
internal fun Mark(symbol: Symbol, color: Color, modifier: Modifier = Modifier.size(24.dp)) {
    Canvas(modifier) {
        val u = size.width / 24f
        fun point(x: Float, y: Float) = Offset(x * u, y * u)
        fun segment(x: Float, y: Float, x2: Float, y2: Float) =
            drawLine(color, point(x, y), point(x2, y2), 1.8f * u, StrokeCap.Round)
        fun outline(x: Float, y: Float, width: Float, height: Float) =
            drawRect(color, point(x, y), Size(width * u, height * u), style = Stroke(1.6f * u))
        when (symbol) {
            Symbol.PLAY -> drawPath(Path().apply {
                moveTo(8 * u, 5 * u); lineTo(19 * u, 12 * u); lineTo(8 * u, 19 * u); close()
            }, color)
            Symbol.PAUSE -> {
                drawRect(color, point(7f, 5f), Size(3.5f * u, 14 * u))
                drawRect(color, point(14f, 5f), Size(3.5f * u, 14 * u))
            }
            Symbol.BACK, Symbol.ARROW -> {
                val start = if (symbol == Symbol.BACK) 5f else 19f
                val end = 24f - start
                segment(start, 12f, end, 12f)
                segment(start, 12f, if (start < 12f) 10f else 14f, 7f)
                segment(start, 12f, if (start < 12f) 10f else 14f, 17f)
            }
            Symbol.PREVIOUS, Symbol.NEXT -> {
                val previous = symbol == Symbol.PREVIOUS
                val turn = if (previous) 5f else 19f
                drawArc(color, if (previous) 220f else -40f, if (previous) 300f else -300f,
                    false, point(5f, 5f), Size(14 * u, 14 * u), style = Stroke(1.8f * u, cap = StrokeCap.Round))
                segment(turn, 9f, turn, 4f)
                segment(turn, 9f, if (previous) 10f else 14f, 9f)
            }
            Symbol.QUALITY -> {
                segment(5f, 18f, 5f, 15f)
                segment(10f, 18f, 10f, 11f)
                segment(15f, 18f, 15f, 8f)
                segment(20f, 18f, 20f, 4f)
            }
            Symbol.SCREEN -> {
                outline(3f, 5f, 18f, 12f)
                segment(9f, 21f, 15f, 21f)
            }
            Symbol.PIN -> {
                segment(9f, 4f, 17f, 4f)
                segment(11f, 5f, 11f, 10f)
                segment(15f, 5f, 15f, 10f)
                segment(8f, 13f, 18f, 13f)
                segment(13f, 13f, 13f, 21f)
            }
            Symbol.PLUS, Symbol.MINUS -> {
                segment(6f, 12f, 18f, 12f)
                if (symbol == Symbol.PLUS) segment(12f, 6f, 12f, 18f)
            }
            Symbol.FOLDER -> {
                segment(3f, 7f, 9f, 7f)
                segment(9f, 7f, 11f, 10f)
                outline(3f, 10f, 18f, 9f)
            }
            Symbol.INFO -> {
                drawCircle(color, 8 * u, point(12f, 12f), style = Stroke(1.6f * u))
                drawCircle(color, u, point(12f, 8f))
                segment(12f, 11f, 12f, 16f)
            }
            Symbol.CLOSE -> {
                segment(6f, 6f, 18f, 18f)
                segment(6f, 18f, 18f, 6f)
            }
            Symbol.NIGHT -> drawPath(Path().apply {
                moveTo(13 * u, 3 * u)
                cubicTo(4 * u, 3 * u, 1 * u, 14 * u, 7 * u, 19 * u)
                cubicTo(12 * u, 24 * u, 21 * u, 19 * u, 21 * u, 13 * u)
                cubicTo(16 * u, 16 * u, 10 * u, 11 * u, 13 * u, 3 * u)
                close()
            }, color)
        }
    }
}

@Composable
internal fun DockHandle(locked: Boolean, onMove: (Float, Float) -> Unit) {
    val move by rememberUpdatedState(onMove)
    Box(Modifier.fillMaxWidth().height(25.dp)
        .semantics { contentDescription = if (locked) "控制栏已吸附" else "拖动控制栏" }
        .pointerInput(locked) {
            if (!locked) detectDragGestures { change, delta ->
                change.consume()
                move(delta.x / density, delta.y / density)
            }
        }, contentAlignment = Alignment.Center) {
        Box(Modifier.width(53.dp).height(4.dp).clip(CircleShape).background(if (locked) line else accent))
    }
}

@Composable
internal fun Control(
    label: String,
    primary: Boolean = false,
    modifier: Modifier = Modifier,
    symbol: Symbol? = null,
    iconOnly: Boolean = false,
    enabled: Boolean = true,
    action: () -> Unit,
) {
    var focused by remember { mutableStateOf(false) }
    val shape = RoundedCornerShape(17.dp)
    val foreground = if (primary) ink else if (enabled) text else muted
    val fill = if (primary) accent else if (focused) line else panel
    Row(
        modifier.clip(shape).background(fill)
            .border(1.dp, if (focused) accent else Color.Transparent, shape)
            .onFocusChanged { focused = it.isFocused }
            .clickable(enabled = enabled, role = Role.Button, onClick = action)
            .then(if (iconOnly) Modifier.semantics { contentDescription = label }.size(54.dp)
                else Modifier.heightIn(min = 50.dp).padding(horizontal = 15.dp, vertical = 8.dp)),
        horizontalArrangement = Arrangement.spacedBy(9.dp, Alignment.CenterHorizontally),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        if (symbol != null) Mark(symbol, foreground)
        if (!iconOnly) Text(label, color = foreground, fontSize = 17.sp, fontWeight = FontWeight.Medium)
    }
}

@Composable
internal fun Timeline(playback: Playback, titleId: String) {
    var position by remember(titleId) { mutableLongStateOf(0) }
    var duration by remember(titleId) { mutableLongStateOf(0) }
    var preview by remember(titleId) { mutableStateOf<Float?>(null) }
    LaunchedEffect(playback, titleId) {
        while (true) {
            position = playback.position()
            duration = playback.duration()
            delay(1100)
        }
    }
    val current = preview ?: if (duration > 0) (position.toDouble() / duration).toFloat().coerceIn(0f, 1f) else 0f
    val durationNow by rememberUpdatedState(duration)
    val seek: (Float) -> Unit = { fraction ->
        if (durationNow > 0) {
            val target = (durationNow * fraction.coerceIn(0f, 1f)).roundToLong()
            position = target
            playback.seek(target)
        }
    }
    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(13.dp)) {
        Text(timecode(if (preview == null) position else (duration * current).roundToLong()), color = muted, fontSize = 15.sp)
        Box(Modifier.weight(1f).height(44.dp)
            .semantics {
                contentDescription = "播放进度"
                progressBarRangeInfo = ProgressBarRangeInfo(current, 0f..1f)
                if (duration > 0) setProgress { seek(it); true }
            }
            .pointerInput(playback) {
                detectTapGestures { seek(it.x / size.width) }
            }
            .pointerInput(playback) {
                detectDragGestures(
                    onDragStart = { preview = (it.x / size.width).coerceIn(0f, 1f) },
                    onDragEnd = { preview?.let(seek); preview = null },
                    onDragCancel = { preview = null },
                ) { change, _ ->
                    change.consume()
                    preview = (change.position.x / size.width).coerceIn(0f, 1f)
                }
            }, contentAlignment = Alignment.CenterStart) {
            Box(Modifier.fillMaxWidth().height(5.dp).clip(CircleShape).background(line))
            Box(Modifier.fillMaxWidth(current).height(5.dp).clip(CircleShape).background(accent))
        }
        Text(if (duration > 0) timecode(duration) else "–:––", color = muted, fontSize = 15.sp)
    }
}

private fun timecode(ms: Long): String {
    val seconds = ms.coerceAtLeast(0) / 1000
    val minutes = seconds / 60
    val tail = (seconds % 60).toString().padStart(2, '0')
    return if (minutes < 60) "$minutes:$tail" else "${minutes / 60}:${(minutes % 60).toString().padStart(2, '0')}:$tail"
}

@Composable
internal fun Stepper(label: String, value: String, modifier: Modifier = Modifier, less: () -> Unit, more: () -> Unit) {
    Column(modifier.clip(RoundedCornerShape(18.dp)).background(ink).padding(9.dp),
        horizontalAlignment = Alignment.CenterHorizontally) {
        Text(label, color = muted, fontSize = 14.sp)
        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
            Control("$label 减少", symbol = Symbol.MINUS, iconOnly = true, action = less)
            Box(Modifier.weight(1f), contentAlignment = Alignment.Center) {
                Text(value, color = text, fontSize = 18.sp, fontWeight = FontWeight.Medium)
            }
            Control("$label 增加", symbol = Symbol.PLUS, iconOnly = true, action = more)
        }
    }
}
