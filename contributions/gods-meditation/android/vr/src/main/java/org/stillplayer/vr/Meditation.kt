package org.stillplayer.vr

import com.pico.spatial.ui.platform.containers.LocalSpatialNavigator
import android.app.Application
import android.media.MediaPlayer
import kotlinx.coroutines.launch
import com.pico.spatial.ui.platform.containers.closeStage
import androidx.compose.foundation.background
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.compose.LocalLifecycleOwner
import com.pico.spatial.ui.design.Text
import org.json.JSONArray
import org.json.JSONObject

internal enum class House(val title: String, val music: String, val track: Int, val rooms: List<String>) {
    LIBRARY("借光馆","毛毡琴 · 暖木", R.raw.library, listOf("借光室","窗边室")),
    WORKSHOP("修理铺","金属泛音 · 旧砖", R.raw.workshop, listOf("铜作间")),
    GREENHOUSE("温室","木音 · 玻璃", R.raw.greenhouse, listOf("育苗间"))
}

private data class History(val past: List<Int> = emptyList(), val lamp: Int = 0, val future: List<Int> = emptyList()) {
    fun change(next: Int) = History((past + lamp).takeLast(64),next)
    fun undo() = History(past.dropLast(1),past.last(),future + lamp)
    fun redo() = History(past + lamp,future.last(),future.dropLast(1))
    fun encode() = JSONObject().put("past",JSONArray(past)).put("lamp",lamp).put("future",JSONArray(future)).toString()
    companion object {
        fun read(raw: String?): History {
            if (raw == null) return History()
            val data = JSONObject(raw)
            fun steps(key: String): List<Int> = data.getJSONArray(key).let { a -> List(a.length()) { a.getInt(it) } }
            return History(steps("past"),data.getInt("lamp"),steps("future"))
        }
    }
}

@Composable
private fun Sound(application: Application, track: Int, indoor: Boolean) {
    val owner = LocalLifecycleOwner.current
    DisposableEffect(track,owner) {
        val player = MediaPlayer.create(application,track)
        player?.isLooping = true
        val volume = if(indoor) .75f else .35f
        player?.setVolume(volume,volume)
        if(owner.lifecycle.currentState.isAtLeast(Lifecycle.State.STARTED)) player?.start()
        val observer = LifecycleEventObserver { _,event ->
            when(event) {
                Lifecycle.Event.ON_START -> player?.start()
                Lifecycle.Event.ON_STOP -> player?.pause()
                else -> Unit
            }
        }
        owner.lifecycle.addObserver(observer)
        onDispose { owner.lifecycle.removeObserver(observer); player?.release() }
    }
}

@Composable
internal fun Meditation(application: Application) {
    val navigator = LocalSpatialNavigator.current
    val prefs = remember { application.getSharedPreferences("rooms_v1",0) }
    var house by remember { mutableStateOf(House.LIBRARY) }
    var mode by remember { mutableStateOf<IslandMode?>(null) }
    val scope=rememberCoroutineScope()
    var launching by remember { mutableStateOf(false) }
    var room by remember { mutableIntStateOf(-1) }
    var cinema by remember { mutableStateOf(false) }
    var sound by remember { mutableStateOf(false) }
    var pending by remember { mutableStateOf<Int?>(null) }
    var error by remember { mutableStateOf("") }
    var revision by remember { mutableIntStateOf(0) }
    val roomKey = "room." + house.name + "." + room
    val history = remember(roomKey,revision) { History.read(prefs.getString(roomKey,null)) }
    val cityLight = remember(revision) { History.read(prefs.getString("room.LIBRARY.0",null)).lamp }
    fun save(next: History) {
        if (prefs.edit().putString(roomKey,next.encode()).commit()) {
            pending=null; error=""; revision++
        } else error="保存失败，可重新确认"
    }
    if (cinema) {
        Cinema(application,mode!=null) { cinema=false }
        return
    }
    if (sound) key(room>=0) { Sound(application,house.track,room>=0) }
    Column(Modifier.fillMaxSize().then(if(mode==null) Modifier.background(Color(0xff15242b)) else Modifier).padding(18.dp),
        verticalArrangement=Arrangement.spacedBy(8.dp)) {
        Text(if(room<0 && mode!=null) "游乐岛" else if(room<0) "上帝的冥想" else house.rooms[room],fontSize=32.sp,color=Color(0xffffe4ba))
        val activeMode = mode
        if(activeMode!=null && room<0) key(activeMode) {
            IslandModel(application,activeMode,Modifier.fillMaxWidth().weight(1f)) { error=it }
        } else WorldArt(house,room,pending ?: history.lamp,cityLight,Modifier.fillMaxWidth().weight(1f))
        Column(Modifier.fillMaxWidth().heightIn(max=210.dp).verticalScroll(rememberScrollState()),
            verticalArrangement=Arrangement.spacedBy(6.dp)) {
            Strip { IslandControls(mode, { mode=it; error="" }, { error=it }) }
            if(room<0) {
                Strip {
                    Control("进入猫岛",true,enabled=!launching) {
                        val target=mode
                        launching=true
                        scope.launch {
                            try {
                                if(target!=null){closeStage();mode=null}
                                if(target==IslandMode.VR) SpatialWorldServer.open(application,World.CITY,true)
                                else SpatialWorldServer.openIsland(application)
                            } catch(e:kotlinx.coroutines.CancellationException){throw e}
                            catch(_:android.content.ActivityNotFoundException){World.CITY.open(application)}
                            catch(e:Exception){error="猫岛空间未能打开，请重试"}
                            finally {launching=false}
                        }
                    }
                    Control("创世冥想",enabled=!launching) {
                        val target=mode
                        launching=true
                        scope.launch {
                            try {
                                if(target!=null){closeStage();mode=null}
                                SpatialWorldServer.openCreation(application,target==IslandMode.VR)
                            } catch(e:kotlinx.coroutines.CancellationException){throw e}
                            catch(e:Exception){error="创世空间未能打开，请重试"}
                            finally {launching=false}
                        }
                    }
                    World.entries.forEach { world ->
                    Control(world.title,enabled=!launching) {
                        val target=mode
                        if(target==null) world.open(application)
                        else {
                            launching=true
                            scope.launch {
                                try {
                                    closeStage(); mode=null
                                    SpatialWorldServer.open(application,world,target==IslandMode.VR)
                                } catch(e:kotlinx.coroutines.CancellationException){ throw e }
                                catch(e:Exception){ error="空间浏览器未能打开，请重试" }
                                finally { launching=false }
                            }
                        }
                    }
                } }
                Strip { Control("游览手记") { navigator.openWindowContainer(GUIDE_WINDOW) } }
                Strip { House.entries.forEach { h -> Control(h.title,house==h) { house=h } } }
                Strip { house.rooms.forEachIndexed { i,name -> Control("进入"+name) { room=i; error="" } } }
            } else {
                Strip {
                    Control("进入创世房间") {
                        val target=when(house){House.LIBRARY->if(room==0)"lamp" else "film"; House.GREENHOUSE->"leaf"; House.WORKSHOP->"bell"}
                        SpatialWorldServer.openCreation(application,mode==IslandMode.VR,target)
                    }
                    Control("回到城市") { room=-1; pending=null; error="" }
                    if(house==House.LIBRARY && room==1) Control("打开静映银幕") { cinema=true }
                    if(house==House.LIBRARY && room==0 && pending==null) {
                        if(history.lamp==0) Control("创造纸灯") { pending=1 }
                        else {
                            Control("翻新纸灯") { pending=if(history.lamp==1) 2 else 1 }
                            Control("毁灭纸灯") { pending=0 }
                        }
                    }
                    pending?.let { next ->
                        Control("确认",true) { save(history.change(next)) }
                        Control("取消") { pending=null }
                    }
                    if(pending==null && history.past.isNotEmpty()) Control("撤销") { save(history.undo()) }
                    if(pending==null && history.future.isNotEmpty()) Control("重做") { save(history.redo()) }
                }
            }
            Strip {
                Control(if(sound) "静音" else "听建筑配乐",sound) { sound=!sound }
                Text(error.ifEmpty { if(pending!=null) "预览中" else house.music },fontSize=17.sp,color=Color(0xffe1d5bc))
            }
        }
    }
}
@Composable
private fun Strip(content: @Composable RowScope.()->Unit) {
    Row(Modifier.horizontalScroll(rememberScrollState()),horizontalArrangement=Arrangement.spacedBy(8.dp),
        verticalAlignment=androidx.compose.ui.Alignment.CenterVertically,content=content)
}
