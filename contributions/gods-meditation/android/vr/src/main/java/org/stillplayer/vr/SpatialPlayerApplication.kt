package org.stillplayer.vr

import android.app.Application
import android.os.Build
import android.view.Surface
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.pico.spatial.ui.design.PicoTheme
import com.pico.spatial.ui.design.Text
import com.pico.spatial.ui.foundation.dsl.DefaultStage
import com.pico.spatial.ui.foundation.dsl.Form
import com.pico.spatial.ui.foundation.dsl.WindowContainer
import com.pico.spatial.ui.foundation.dsl.Stage
import com.pico.spatial.ui.foundation.dsl.launch
import com.pico.spatial.ui.platform.stub.SpatialLaunchActivity
import com.pico.spatial.ui.platform.containers.LocalSpatialNavigator
import com.pico.spatial.ui.platform.containers.StageStyle
import com.pico.spatial.ui.platform.containers.closeStage
import com.pico.spatial.ui.foundation.content.SpatialView
import kotlinx.coroutines.launch
import org.stillplayer.common.EmbyClient
import org.stillplayer.common.Playback
import org.stillplayer.common.Quality
import kotlin.math.roundToInt

class SpatialLaunch : SpatialLaunchActivity()

class SpatialPlayerApplication : Application() {
    var stagePlaced = false
    var islandActive by mutableStateOf(false)
    var islandActivity: CatIslandLaunch? = null
    private var requestedThisSession = false
    internal fun missingTracking() = listOf(HAND_PERMISSION, EYE_PERMISSION).filter {
        checkSelfPermission(it) != android.content.pm.PackageManager.PERMISSION_GRANTED
    }
    internal fun requestTracking(retry: Boolean = false) {
        val host = islandActivity ?: return
        if (host.isFinishing || host.isDestroyed || host.trackingPrompt) return
        if (!retry && requestedThisSession) return
        val prefs = getSharedPreferences("island", MODE_PRIVATE)
        val missing = missingTracking().filter { retry || !prefs.getBoolean("declined.$it", false) }
        if (missing.isEmpty()) return
        requestedThisSession = true
        host.trackingPrompt = true
        try {
            host.requestPermissions(missing.toTypedArray(), 101)
        } catch (failure: RuntimeException) {
            host.trackingPrompt = false
            android.util.Log.w("IslandMR", "tracking permissions unavailable", failure)
        }
    }
    var creationCinema by mutableStateOf(false)
        private set
    fun showCreationCinema(){
        android.os.Handler(mainLooper).post {
            creationCinema=true
            startActivity(android.content.Intent(this,SpatialLaunch::class.java)
                .addFlags(android.content.Intent.FLAG_ACTIVITY_NEW_TASK or android.content.Intent.FLAG_ACTIVITY_REORDER_TO_FRONT))
        }
    }

    override fun onCreate() {
        super.onCreate()
        SpatialWorldServer.warm(this)
        launch {
            DefaultStage { NativeCatIsland(this@SpatialPlayerApplication) }
            WindowContainer(id = "Home", form = Form.Planar) {
                PicoTheme {
                    if(creationCinema) Cinema(this@SpatialPlayerApplication,false){
                        creationCinema=false
                        SpatialWorldServer.openCreation(this@SpatialPlayerApplication,false,"film")
                    } else Meditation(this@SpatialPlayerApplication)
                }
            }
            WindowContainer(id = GUIDE_WINDOW, form = Form.Planar) { PicoTheme { IslandGuide() } }
            Stage(id = IslandMode.MR.stage) { SpatialView(initial = { _, _ -> }) }
            Stage(id = IslandMode.VR.stage) { IslandBackdrop() }
            Stage(id = NIGHT_STAGE) { SpatialView(initial = { _, _ -> }) }
        }
    }
}
private const val NIGHT_STAGE = "still-night-cinema"

@Composable
internal fun Cinema(application: Application, islandStageOpen: Boolean, returnToRoom: () -> Unit) {
    val playback = remember { Playback(application, null, true) }
    val settings = remember { application.getSharedPreferences("spatial_window", 0) }
    var local by remember { mutableStateOf(settings.getBoolean("local", true)) }
    var address by remember { mutableStateOf(settings.getString(if (local) "lan" else "wan", "").orEmpty()) }
    var user by remember { mutableStateOf("") }
    var password by remember { mutableStateOf("") }
    var connected by remember { mutableStateOf(false) }
    var busy by remember { mutableStateOf(false) }
    var status by remember { mutableStateOf("") }
    var titles by remember { mutableStateOf(emptyList<EmbyClient.Title>()) }
    val folders = remember { mutableStateListOf<EmbyClient.Title>() }
    var offset by remember { mutableIntStateOf(0) }
    var nextOffset by remember { mutableIntStateOf(0) }
    var hasMore by remember { mutableStateOf(false) }
    var selected by remember { mutableStateOf<EmbyClient.Title?>(null) }
    var quality by remember { mutableStateOf(Quality.ORIGINAL) }
    var mode by remember { mutableStateOf(Stereo.MONO) }
    var scale by remember { mutableFloatStateOf(1f) }
    var distance by remember { mutableFloatStateOf(.18f) }
    var disparity by remember { mutableIntStateOf(0) }
    var showPicture by remember { mutableStateOf(false) }
    var showQuality by remember { mutableStateOf(false) }
    var showVersion by remember { mutableStateOf(false) }
    var isPlaying by remember { mutableStateOf(false) }
    var videoAspect by remember { mutableFloatStateOf(16f / 9f) }
    var videoWidth by remember { mutableIntStateOf(0) }
    var videoHeight by remember { mutableIntStateOf(0) }
    var night by remember { mutableStateOf(false) }
    var nightPending by remember { mutableStateOf(false) }
    var videoSurface by remember { mutableStateOf<Surface?>(null) }
    var autoCrop by remember { mutableStateOf(settings.getBoolean("autoCrop", true)) }
    var dockLocked by remember { mutableStateOf(true) }
    var freeDock by remember { mutableStateOf(DockPlacement()) }
    val look by analyzeFrame(videoSurface, selected != null && (night || autoCrop))
    val loudness = ambientLoudness(playback, selected != null && night)
    val navigator = LocalSpatialNavigator.current
    val spatialActions = rememberCoroutineScope()

    fun changeNight(enabled: Boolean) {
        if (nightPending || enabled == night) return
        nightPending = true
        spatialActions.launch {
            try {
                if (enabled) navigator.openStage(NIGHT_STAGE, StageStyle.Full) else closeStage()
                night = enabled
            } catch (error: Exception) {
                if (error is kotlinx.coroutines.CancellationException) throw error
                status = "夜间空间切换失败"
            } finally {
                nightPending = false
            }
        }
    }

    DisposableEffect(playback) {
        playback.observe {
            status = playback.status()
            isPlaying = playback.playing()
            videoAspect = playback.videoAspect()
            videoWidth = playback.videoWidth()
            videoHeight = playback.videoHeight()
        }
        onDispose { playback.close() }
    }
    val lifecycleOwner = androidx.lifecycle.compose.LocalLifecycleOwner.current
    DisposableEffect(lifecycleOwner, playback) {
        val listener = androidx.lifecycle.LifecycleEventObserver { _, event ->
            if (event == androidx.lifecycle.Lifecycle.Event.ON_STOP) playback.pause()
        }
        lifecycleOwner.lifecycle.addObserver(listener)
        onDispose { lifecycleOwner.lifecycle.removeObserver(listener) }
    }

    fun load(start: Int = 0) {
        if (busy) return
        busy = true
        status = "正在载入"
        hasMore = false
        playback.list(folders.lastOrNull()?.id(), start, object : Playback.Result<EmbyClient.Page> {
            override fun success(result: EmbyClient.Page) {
                titles = result.items()
                offset = start
                nextOffset = result.nextOffset()
                hasMore = result.hasMore()
                status = if (titles.isEmpty()) "此页没有可播放的视频" else ""
                busy = false
            }

            override fun fail(message: String) {
                titles = emptyList()
                status = message
                busy = false
            }
        })
    }

    if (showVersion) {
        VersionScreen { showVersion = false }
        return
    }

    Column(
        Modifier.fillMaxSize().then(if (selected == null) Modifier.background(
            Brush.verticalGradient(listOf(Color(0xFF202D3A), ink, ink))) else Modifier)
            .padding(horizontal = 24.dp, vertical = 18.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp),
    ) {
        if (selected == null && !night && !nightPending) Control("返回窗边室", action = returnToRoom)
        if (!connected) {
            Column(
                Modifier.weight(1f).widthIn(max = 520.dp).fillMaxWidth()
                    .align(Alignment.CenterHorizontally).verticalScroll(rememberScrollState()),
                verticalArrangement = Arrangement.spacedBy(12.dp, Alignment.CenterVertically),
            ) {
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(17.dp)) {
                    Box(Modifier.size(66.dp).clip(RoundedCornerShape(21.dp)).background(accent),
                        contentAlignment = Alignment.Center) { Mark(Symbol.SCREEN, ink, Modifier.size(38.dp)) }
                    Column {
                        Text("静映", color = text, fontSize = 48.sp, fontWeight = FontWeight.SemiBold)
                        Text("连接 Emby", color = muted, fontSize = 22.sp)
                    }
                }
                ControlRow {
                    for (onLan in listOf(true, false)) {
                        Control(if (onLan) "局域网" else "远程 HTTPS", primary = local == onLan, enabled = !busy) {
                            if (onLan != local) {
                                local = onLan
                                address = settings.getString(if (local) "lan" else "wan", "").orEmpty()
                            }
                        }
                    }
                }
                Field("服务器地址", address, { address = it }, KeyboardType.Uri)
                Field("用户名", user, { user = it }, KeyboardType.Ascii)
                Field("密码", password, { password = it }, KeyboardType.Password)
                Control(if (busy) "正在连接" else "连接", primary = true, modifier = Modifier.fillMaxWidth(),
                    symbol = Symbol.ARROW, enabled = !busy) {
                    busy = true
                    status = "正在连接"
                    val entered = address.trim()
                    val onLan = local
                    playback.connect(entered, onLan, user, password, object : Playback.Result<Void> {
                        override fun success(result: Void?) {
                            settings.edit().putBoolean("local", onLan).putString(if (onLan) "lan" else "wan", entered).apply()
                            quality = Quality.valueOf(settings.getString(qualityKey(onLan),
                                if (onLan) Quality.ORIGINAL.name else Quality.FIFTEEN.name)!!)
                            busy = false
                            connected = true
                            password = ""
                            folders.clear()
                            load()
                        }
                        override fun fail(message: String) { busy = false; status = message }
                    })
                }
            }
            Control("版本与设备", modifier = Modifier.align(Alignment.CenterHorizontally), symbol = Symbol.INFO) {
                showVersion = true
            }
        } else if (selected == null) {
            Text(folders.lastOrNull()?.name() ?: "片库", color = text, fontSize = 44.sp,
                fontWeight = FontWeight.SemiBold, maxLines = 1, overflow = TextOverflow.Ellipsis)
            ControlRow {
                Control(if (folders.isEmpty()) "服务器" else "返回", symbol = Symbol.BACK, enabled = !busy) {
                    if (folders.isEmpty()) { connected = false; status = ""; showQuality = false }
                    else { folders.removeAt(folders.lastIndex); load() }
                }
                Control(quality.label, showQuality, symbol = Symbol.QUALITY) { showQuality = !showQuality }
                Control("版本与设备", symbol = Symbol.INFO) { showVersion = true }
            }
            if (showQuality) QualityPanel(quality) {
                quality = it
                settings.edit().putString(qualityKey(local), it.name).apply()
                showQuality = false
            }
            Column(Modifier.weight(1f).widthIn(max = 910.dp).fillMaxWidth().verticalScroll(rememberScrollState()),
                verticalArrangement = Arrangement.spacedBy(9.dp)) {
                for (entry in titles) LibraryItem(entry, !busy) {
                    if (entry.folder()) { folders.add(entry); load() }
                    else { selected = entry; showQuality = false; showPicture = false }
                }
                if (offset > 0) Control("上一页") { load((offset - 60).coerceAtLeast(0)) }
                if (hasMore) Control("下一页") { load(nextOffset) }
                if (!busy && titles.isEmpty()) Control("重试") { load(offset) }
            }
        } else {
            val title = selected!!
            val expanded = showQuality || showPicture
            val bars = if (autoCrop && mode == Stereo.MONO) look.bars else Bars()
            val screenScale = scale * (if (expanded) .73f else 1f)
            val visibleHeight = (SAMPLE_HEIGHT - bars.top - bars.bottom).toFloat() / SAMPLE_HEIGHT
            val attachedDock = DockPlacement(y = (.040f - .265f * screenScale * visibleHeight -
                if (expanded) .102f else .094f).coerceAtLeast(-.304f), z = -distance)
            val shape = RoundedCornerShape(27.dp)
            val dock: @Composable () -> Unit = {
            PlaybackDock(isPlaying, expanded || nightPending) {
            Column(
                Modifier.width(920.dp)
                    .heightIn(max = if (expanded) 318.dp else 174.dp)
                    .clip(shape).background(ink).border(1.dp, line, shape)
                    .verticalScroll(rememberScrollState()).padding(horizontal = 15.dp, vertical = 5.dp),
                verticalArrangement = Arrangement.spacedBy(4.dp),
            ) {
                DockHandle(dockLocked) { dx, dy ->
                    freeDock = freeDock.copy(x = (freeDock.x + dx * .0008f).coerceIn(-.145f, .145f),
                        y = (freeDock.y - dy * .0008f).coerceIn(-.274f, .24f))
                }
                Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    Control("返回片库", symbol = Symbol.BACK, iconOnly = true) {
                        playback.leave()
                        changeNight(false)
                        selected = null
                        showQuality = false
                        showPicture = false
                        load(offset)
                    }
                    Column(Modifier.weight(1f)) {
                        Text(title.name(), color = text, fontSize = 22.sp, fontWeight = FontWeight.SemiBold,
                            maxLines = 1, overflow = TextOverflow.Ellipsis)
                        Text(playbackLabel(status), color = muted, fontSize = 14.sp, maxLines = 1,
                            overflow = TextOverflow.Ellipsis)
                    }
                    Control("画质", primary = showQuality, symbol = Symbol.QUALITY, iconOnly = true) {
                        showQuality = !showQuality; showPicture = false
                    }
                    Control("画面", primary = showPicture, symbol = Symbol.SCREEN, iconOnly = true) {
                        showPicture = !showPicture; showQuality = false
                    }
                    if (!islandStageOpen) Control(if (night) "退出夜间模式" else "夜间模式", primary = night,
                        symbol = Symbol.NIGHT, iconOnly = true, enabled = !nightPending) { changeNight(!night) }
                    Control(if (dockLocked) "解除吸附" else "吸附到银幕", primary = dockLocked,
                        symbol = Symbol.PIN, iconOnly = true) {
                        if (dockLocked) freeDock = attachedDock
                        dockLocked = !dockLocked
                    }
                }
                if (!expanded) {
                    BoxWithConstraints(Modifier.fillMaxWidth()) {
                        val compact = maxWidth < 390.dp
                        Column(horizontalAlignment = Alignment.CenterHorizontally) {
                            if (compact) Timeline(playback, title.id())
                            Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(10.dp, Alignment.CenterHorizontally)) {
                                if (!compact) Box(Modifier.weight(1f)) { Timeline(playback, title.id()) }
                                Control("后退 10 秒", symbol = Symbol.PREVIOUS, iconOnly = true) {
                                    playback.seek(playback.position() - 10_000)
                                }
                                Control(if (isPlaying) "暂停" else "播放", primary = true,
                                    symbol = if (isPlaying) Symbol.PAUSE else Symbol.PLAY, iconOnly = true) { playback.toggle() }
                                Control("前进 10 秒", symbol = Symbol.NEXT, iconOnly = true) {
                                    playback.seek(playback.position() + 10_000)
                                }
                            }
                        }
                    }
                }
                if (showQuality) {
                    Text("串流画质", color = text, fontSize = 23.sp, fontWeight = FontWeight.SemiBold)
                    QualityPanel(quality) {
                        quality = it
                        settings.edit().putString(qualityKey(local), it.name).apply()
                        showQuality = false
                        playback.changeQuality(it.cap)
                    }
                }
                if (showPicture) {
                    ControlRow {
                        for (format in Stereo.entries) Control(format.label, format == mode) { mode = format }
                        Control(if (autoCrop) "自动裁黑边 · 开" else "自动裁黑边 · 关", primary = autoCrop,
                            enabled = mode == Stereo.MONO) {
                            autoCrop = !autoCrop
                            settings.edit().putBoolean("autoCrop", autoCrop).apply()
                        }
                        Control("还原") { scale = 1f; distance = .18f; disparity = 0 }
                    }
                    ControlRow {
                        Stepper("银幕大小", (scale * 100).roundToInt().toString() + "%", Modifier.width(208.dp),
                            less = { scale = (scale - .1f).coerceAtLeast(.6f) },
                            more = { scale = (scale + .1f).coerceAtMost(1.2f) })
                        Stepper("距离偏移", (distance * 100).roundToInt().toString() + " cm", Modifier.width(208.dp),
                            less = { distance = (distance - .05f).coerceAtLeast(.05f) },
                            more = { distance = (distance + .05f).coerceAtMost(.45f) })
                        if (mode != Stereo.MONO) Stepper("立体会聚", disparity.toString(), Modifier.width(208.dp),
                            less = { disparity = (disparity - 2).coerceAtLeast(-12) },
                            more = { disparity = (disparity + 2).coerceAtMost(12) })
                    }
                }
            }
            }
            }
            Box(Modifier.weight(1f).fillMaxWidth()) {
                SpatialScreen(
                    playback, Modifier.matchParentSize(), mode, screenScale, distance, disparity, videoAspect,
                    videoWidth, videoHeight, bars, if (night) look.colors else emptyList(), loudness,
                    if (dockLocked) attachedDock else freeDock, dock,
                    onReady = { playback.play(title, quality.cap) },
                    onError = { status = it },
                    onSurface = { videoSurface = it },
                )
            }
        }
        if (selected == null && status.isNotEmpty()) Text(status, color = muted, fontSize = 17.sp, maxLines = 2)
    }
}

private fun qualityKey(local: Boolean) = if (local) "lanQuality" else "wanQuality"

@Composable
private fun QualityPanel(current: Quality, onChange: (Quality) -> Unit) {
    for (group in Quality.entries.chunked(3)) ControlRow {
        for (quality in group) Control(quality.label, current == quality) { onChange(quality) }
    }
}

@Composable
private fun ControlRow(content: @Composable RowScope.() -> Unit) {
    Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp), content = content)
}

@Composable
private fun LibraryItem(entry: EmbyClient.Title, enabled: Boolean, action: () -> Unit) {
    var focused by remember { mutableStateOf(false) }
    val shape = RoundedCornerShape(19.dp)
    Row(Modifier.fillMaxWidth().clip(shape).background(if (focused) line else panel)
        .onFocusChanged { focused = it.isFocused }.clickable(enabled = enabled, onClick = action).padding(14.dp),
        verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(15.dp)) {
        Box(Modifier.size(49.dp).clip(RoundedCornerShape(13.dp)).background(ink),
            contentAlignment = Alignment.Center) { Mark(if (entry.folder()) Symbol.FOLDER else Symbol.PLAY, accent) }
        Text(entry.name(), modifier = Modifier.weight(1f), color = text, fontSize = 22.sp,
            maxLines = 2, overflow = TextOverflow.Ellipsis)
        if (entry.resumeMs() > 0) Text("续播", color = accent, fontSize = 16.sp)
        Mark(Symbol.ARROW, muted)
    }
}

@Composable
private fun Field(label: String, value: String, onChange: (String) -> Unit, type: KeyboardType) {
    Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
        Text(label, color = muted, fontSize = 17.sp)
        var focused by remember { mutableStateOf(false) }
        val shape = RoundedCornerShape(14.dp)
        BasicTextField(value, onChange, modifier = Modifier.fillMaxWidth().heightIn(min = 53.dp)
            .onFocusChanged { focused = it.isFocused }.clip(shape).background(panel)
            .border(1.dp, if (focused) accent else line, shape).padding(horizontal = 15.dp, vertical = 12.dp),
            singleLine = true, textStyle = TextStyle(color = text, fontSize = 20.sp), cursorBrush = SolidColor(accent),
            keyboardOptions = KeyboardOptions(keyboardType = type, autoCorrect = false),
            visualTransformation = if (type == KeyboardType.Password) PasswordVisualTransformation() else VisualTransformation.None)
    }
}

private fun playbackLabel(status: String) = status.replace("DirectPlay", "原片直放")
    .replace("DirectStream", "视频直拷").replace("Transcode", "服务端转码")

@Composable
private fun VersionScreen(back: () -> Unit) {
    Column(Modifier.fillMaxSize().background(Brush.verticalGradient(listOf(Color(0xFF202D3A), ink))).padding(26.dp),
        horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Control("返回", modifier = Modifier.align(Alignment.Start), symbol = Symbol.BACK, action = back)
        Column(Modifier.widthIn(max = 540.dp).fillMaxWidth().weight(1f).verticalScroll(rememberScrollState()),
            verticalArrangement = Arrangement.spacedBy(12.dp, Alignment.CenterVertically)) {
            Text("版本与设备", color = text, fontSize = 39.sp, fontWeight = FontWeight.SemiBold)
            val info = listOf("静映 VR" to (BuildConfig.VERSION_NAME + " · " + BuildConfig.VERSION_CODE),
                "空间 SDK" to BuildConfig.SPATIAL_SDK, "播放内核" to ("Media3 " + BuildConfig.MEDIA3),
                "设备" to Build.MODEL, "系统" to ("Android " + Build.VERSION.RELEASE + " · API " + Build.VERSION.SDK_INT))
            for ((label, value) in info) {
                Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).background(panel).padding(15.dp),
                    verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    Text(label, modifier = Modifier.weight(1f), color = muted, fontSize = 17.sp)
                    Text(value, color = text, fontSize = 21.sp)
                }
            }
        }
    }
}
