package org.stillplayer.vr

import android.app.Application
import android.util.Log
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import com.pico.spatial.core.ecs.Entity
import com.pico.spatial.core.ecs.ModelFormat
import com.pico.spatial.core.ecs.ModelComponent
import com.pico.spatial.core.ecs.TransformComponent
import com.pico.spatial.core.ecs.resource.*
import com.pico.spatial.core.math.Color4
import com.pico.spatial.core.math.Vector3
import com.pico.spatial.ui.foundation.content.SpatialView
import com.pico.spatial.ui.platform.containers.*
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.launch

internal enum class IslandMode(val stage: String, val label: String, val style: StageStyle) {
    MR("meditation-mixed", "MR 透视", StageStyle.Mixed),
    VR("meditation-full", "VR 沉浸", StageStyle.Full)
}

@Composable
internal fun IslandBackdrop() {
    val sphere = remember { MeshResource.createSphere(22f) }
    val material = remember { UnlitMaterial.create(BlendingMode.OPAQUE).apply {
        setCullingMode(MaterialCullingMode.FRONT)
        setBaseColor(Color4(.07f,.15f,.2f,1f))
    } }
    val sky = remember { Entity().apply { components.set(ModelComponent(sphere,material)) } }
    SpatialView(initial = { scene, _ -> scene.addEntity(sky) })
    DisposableEffect(sky) { onDispose { sky.destroy(true); material.close(); sphere.close() } }
}

@Composable
internal fun IslandModel(application: Application, mode: IslandMode, modifier: Modifier, failed: (String)->Unit) {
    var model by remember { mutableStateOf<Entity?>(null) }
    val onError by rememberUpdatedState(failed)
    SpatialView(modifier=modifier,initial={ content,_ ->
        try {
            val island = application.assets.open("park-island.glb").use { Entity.load(it,ModelFormat.GLTF) }
            val scale = if(mode==IslandMode.MR) .023f else .034f
            island.components[TransformComponent::class.java]?.apply {
                setScaleVector(Vector3(scale,scale,scale))
                setPosition(Vector3(0f,-.13f,-.10f))
            }
            content.addEntity(island)
            model=island
            Log.i("MeditationIsland","Loaded park-island.glb in "+mode.name)
        } catch(e: Exception) {
            Log.e("MeditationIsland","Island model load failed",e)
            onError("小岛载入失败，请返回后重试")
        }
    })
    DisposableEffect(Unit) { onDispose { model?.destroy(true) } }
}

@Composable
internal fun IslandControls(mode: IslandMode?, changed:(IslandMode?)->Unit, failed:(String)->Unit) {
    val navigator=LocalSpatialNavigator.current
    val scope=rememberCoroutineScope()
    var busy by remember { mutableStateOf(false) }
    fun switch(target:IslandMode?) {
        if(busy || mode==target) return
        busy=true
        scope.launch {
            try {
                if(mode!=null) { closeStage(); changed(null) }
                if(target!=null) {
                    val result=navigator.openStage(target.stage,target.style)
                    if(result is OpenStageResult.Allowed) changed(target)
                    else failed("系统未开启空间，请重试")
                }
            } catch(e:CancellationException) { throw e }
              catch(e:Exception) { failed("空间切换失败，请重试") }
            finally { busy=false }
        }
    }
    IslandMode.entries.forEach { target ->
        Control(target.label,primary=mode==target,enabled=!busy) { switch(target) }
    }
    if(mode!=null) Control("返回城市窗口",enabled=!busy) { switch(null) }
}
