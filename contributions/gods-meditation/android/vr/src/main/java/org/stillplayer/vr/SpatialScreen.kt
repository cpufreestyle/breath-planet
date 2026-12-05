package org.stillplayer.vr

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.SideEffect
import androidx.compose.runtime.State
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import android.view.Surface
import android.graphics.Rect
import com.pico.spatial.core.ecs.Entity
import com.pico.spatial.core.ecs.TransformComponent
import com.pico.spatial.core.ecs.VideoComponent
import com.pico.spatial.core.ecs.resource.BlendingMode
import com.pico.spatial.core.ecs.resource.MaterialCullingMode
import com.pico.spatial.core.ecs.resource.MeshResource
import com.pico.spatial.core.ecs.resource.SurfaceRenderTexture
import com.pico.spatial.core.ecs.resource.VideoMaterial
import com.pico.spatial.core.ecs.video.DisplayMode
import com.pico.spatial.core.ecs.video.VideoDimensionMode
import com.pico.spatial.core.math.Color4
import com.pico.spatial.core.math.Vector3
import com.pico.spatial.ui.foundation.content.SpatialView
import com.pico.spatial.ui.foundation.content.AttachmentPanelStyle
import org.stillplayer.common.Playback

internal enum class Stereo(val label: String, val dimension: VideoDimensionMode) {
    MONO("平面 2D", VideoDimensionMode.MONO),
    SBS("左右 3D", VideoDimensionMode.SIDE_BY_SIDE),
    TB("上下 3D", VideoDimensionMode.TOP_AND_DOWN),
}
internal data class DockPlacement(val x: Float = 0f, val y: Float = 0f, val z: Float = -.13f)
private const val DOCK = "floating-player-controls"

@Composable
internal fun SpatialScreen(
    playback: Playback,
    modifier: Modifier,
    mode: Stereo,
    scale: Float,
    distance: Float,
    disparity: Int,
    videoAspect: Float,
    videoWidth: Int,
    videoHeight: Int,
    bars: Bars,
    glowColors: List<Color>,
    glowLoudness: State<Float>,
    dockPlacement: DockPlacement,
    dock: @Composable () -> Unit,
    onReady: () -> Unit,
    onError: (String) -> Unit,
    onSurface: (Surface?) -> Unit = {},
) {
    val entity = remember { Entity() }
    val dockAnchor = remember { Entity() }
    val glow = remember { SpatialGlow() }
    DisposableEffect(glow) {
        onDispose { glow.close() }
    }
    val ready by rememberUpdatedState(onReady)
    val failed by rememberUpdatedState(onError)
    val surfaceChanged by rememberUpdatedState(onSurface)
    var output by remember { mutableStateOf<ScreenOutput?>(null) }
    val easedScale = animateFloatAsState(scale, tween(180), label = "screen scale")
    val easedDistance = animateFloatAsState(distance, tween(180), label = "screen position")

    fun placeDock(dockEntity: Entity?) {
        dockEntity?.components?.get(TransformComponent::class.java)?.setPosition(
            Vector3(dockPlacement.x, dockPlacement.y, dockPlacement.z))
    }
    SpatialView(
        modifier = modifier,
        attachments = { AttachmentPanel(id = DOCK, style = AttachmentPanelStyle()) { dock() } },
        initial = { content, attachments ->
            content.addEntity(entity)
            glow.patches.forEach { content.addEntity(it) }
            content.addEntity(dockAnchor)
            attachments.entity(DOCK)?.let { dockAnchor.addChild(it) }
            placeDock(attachments.entity(DOCK))
        },
        update = { _, attachments -> placeDock(attachments.entity(DOCK)) },
    )
    DisposableEffect(entity, playback) {
        val texture = SurfaceRenderTexture().apply { toGlobal() }
        val mesh = MeshResource.createVideoPanel(.94f, .52875f, 0f)
        val material = VideoMaterial(BlendingMode.OPAQUE, VideoDimensionMode.MONO, MaterialCullingMode.BACK, Color4.BLACK)
        material.bindSurfaceRenderTexture(texture)
        val component = VideoComponent(mesh, material)
        entity.components.set(component)
        val surface = texture.acquireSurface()
        if (surface != null && surface.isValid) {
            output = ScreenOutput(component, material)
            playback.attach(surface)
            surfaceChanged(surface)
            ready()
        } else {
            failed("PICO 空间视频 Surface 无法启动。请在 PICO OS 6 设备或模拟器打开。")
        }
        onDispose {
            if (surface != null) playback.detach(surface)
            surfaceChanged(null)
            entity.enabled = false
            texture.close()
        }
    }
    LaunchedEffect(output, mode) {
        output?.let { screen ->
            screen.material.setDimensionMode(mode.dimension)
            screen.component.setMaterial(screen.material)
            screen.component.setDisplayMode(if (mode == Stereo.MONO) DisplayMode.MONO else DisplayMode.STEREO)
        }
    }
    LaunchedEffect(output, mode, disparity) {
        output?.component?.setStereoDisparity(if (mode == Stereo.MONO) 0f else disparity.toFloat())
    }
    val top = bars.top * videoHeight / SAMPLE_HEIGHT
    val bottom = bars.bottom * videoHeight / SAMPLE_HEIGHT
    LaunchedEffect(output, top, bottom, videoWidth, videoHeight) {
        if (videoWidth > 0 && videoHeight > top + bottom) {
            output?.component?.trimMarginRect(Rect(0, top, videoWidth, videoHeight - bottom))
        }
    }
    val currentScale = easedScale.value
    val currentDistance = easedDistance.value
    val spreadLevel = if (glowColors.isEmpty()) 0f else glowLoudness.value
    SideEffect {
        val eyeAspect = when (mode) {
            Stereo.MONO -> if (videoHeight > top + bottom) {
                videoAspect * videoHeight / (videoHeight - top - bottom)
            } else videoAspect
            Stereo.SBS -> if (videoAspect > 2.5f) videoAspect / 2f else videoAspect
            Stereo.TB -> if (videoAspect < 1.15f) videoAspect * 2f else videoAspect
        }
        val relative = (eyeAspect / (16f / 9f)).coerceIn(.25f, 4f)
        val horizontal = currentScale * minOf(1f, relative)
        val vertical = currentScale * minOf(1f, 1f / relative)
        entity.components[TransformComponent::class.java]?.apply {
            setPosition(Vector3(0f, .040f, -currentDistance))
            setScaleVector(Vector3(horizontal, vertical, currentScale))
        }
        glow.update(glowColors, spreadLevel, horizontal, vertical, currentDistance)
    }
}

private data class ScreenOutput(val component: VideoComponent, val material: VideoMaterial)
