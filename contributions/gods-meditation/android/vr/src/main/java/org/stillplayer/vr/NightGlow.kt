package org.stillplayer.vr

import android.graphics.Bitmap
import android.os.Handler
import android.os.Looper
import android.util.Log
import android.view.PixelCopy
import android.view.Surface
import androidx.compose.runtime.Composable
import androidx.compose.runtime.State
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.produceState
import androidx.compose.ui.graphics.Color
import com.pico.spatial.core.ecs.Entity
import com.pico.spatial.core.ecs.ModelComponent
import com.pico.spatial.core.ecs.TransformComponent
import com.pico.spatial.core.ecs.resource.BlendingMode
import com.pico.spatial.core.ecs.resource.MaterialCullingMode
import com.pico.spatial.core.ecs.resource.MeshResource
import com.pico.spatial.core.ecs.resource.TextureResource
import com.pico.spatial.core.ecs.resource.UnlitMaterial
import com.pico.spatial.core.math.Color4
import com.pico.spatial.core.math.Vector3
import kotlinx.coroutines.delay
import kotlinx.coroutines.suspendCancellableCoroutine
import org.stillplayer.common.Playback
import kotlin.coroutines.resume
import kotlin.math.abs
import kotlin.math.max

private const val SAMPLE_WIDTH = 192
internal const val SAMPLE_HEIGHT = 108

internal data class Bars(val top: Int = 0, val bottom: Int = 0)
internal data class FrameLook(val colors: List<Color> = emptyList(), val bars: Bars = Bars())

private data class GlowPatch(
    val x: Float,
    val y: Float,
    val width: Float,
    val height: Float,
    val strength: Float,
    val first: Int,
    val second: Int = first,
)

private val glowLayout = listOf(
    GlowPatch(-.276f, .198f, .49f, .29f, .34f, 0),
    GlowPatch(.276f, .198f, .49f, .29f, .34f, 1),
    GlowPatch(-.276f, -.198f, .49f, .29f, .34f, 2),
    GlowPatch(.276f, -.198f, .49f, .29f, .34f, 3),
    GlowPatch(0f, .183f, .50f, .29f, .28f, 0, 1),
    GlowPatch(0f, -.183f, .50f, .29f, .28f, 2, 3),
    GlowPatch(-.348f, 0f, .38f, .25f, .25f, 0, 2),
    GlowPatch(.348f, 0f, .38f, .25f, .25f, 1, 3),
)

internal class SpatialGlow : AutoCloseable {
    val patches = glowLayout.map { Entity().apply { enabled = false } }
    private val mesh = MeshResource.createVideoPanel(2f, 2f, 0f)
    private val texture = TextureResource(falloffBitmap())
    private val materials = patches.map { patch ->
        UnlitMaterial.create(BlendingMode.ADD).apply {
            setCullingMode(MaterialCullingMode.NONE)
            setDepthWrite(false)
            setBaseColorTexture(texture)
            setApplyToneMapping(false)
            patch.enabled = false
            patch.components.set(ModelComponent(mesh, this))
        }
    }
    private var previous = emptyList<Color>()

    fun update(colors: List<Color>, loudness: Float, horizontal: Float, vertical: Float, distance: Float) {
        val spread = 1f + .14f * loudness
        if (colors != previous && colors.size == 4) {
            val meanRed = colors.sumOf { it.red.toDouble() }.toFloat() / 4f
            val meanGreen = colors.sumOf { it.green.toDouble() }.toFloat() / 4f
            val meanBlue = colors.sumOf { it.blue.toDouble() }.toFloat() / 4f
            glowLayout.forEachIndexed { index, shape ->
                val a = colors[shape.first]
                val b = colors[shape.second]
                // Mix neighboring samples with the frame average to avoid isolated dark corners.
                val strength = shape.strength
                materials[index].setBaseColor(Color4(
                    ((a.red + b.red) * .28f + meanRed * .44f) * strength,
                    ((a.green + b.green) * .28f + meanGreen * .44f) * strength,
                    ((a.blue + b.blue) * .28f + meanBlue * .44f) * strength, 1f,
                ))
            }
        }
        val active = colors.size == 4
        if (active != (previous.size == 4)) patches.forEach { it.enabled = active }
        previous = colors
        if (!active) return
        patches.forEachIndexed { index, patch ->
            val shape = glowLayout[index]
            val x = shape.x * horizontal
            val y = shape.y * vertical
            // Each gradient tapers to zero before the compositor's rectangular edge.
            val limitX = .75f - abs(x)
            val limitY = .40f - abs(y)
            val radiusX = minOf(minOf(shape.width * horizontal, limitX * .95f) * spread, limitX)
            val radiusY = minOf(minOf(shape.height * vertical, limitY * .95f) * spread, limitY)
            patch.components[TransformComponent::class.java]?.apply {
                setPosition(Vector3(x, .040f + y, -distance - .018f))
                setScaleVector(Vector3(radiusX, radiusY, 1f))
            }
        }
    }

    override fun close() {
        patches.forEach { it.enabled = false }
        materials.forEach { it.close() }
        texture.close()
        mesh.close()
    }
}

private fun falloffBitmap(): Bitmap {
    val size = 128
    val pixels = IntArray(size * size) { index ->
        val x = (index % size + .5f) / (size / 2f) - 1f
        val y = (index / size + .5f) / (size / 2f) - 1f
        val falloff = (1f - x * x - y * y).coerceAtLeast(0f)
        val intensity = (255f * falloff * falloff * falloff).toInt()
        android.graphics.Color.rgb(intensity, intensity, intensity)
    }
    return Bitmap.createBitmap(pixels, size, size, Bitmap.Config.ARGB_8888)
}

@Composable
internal fun ambientLoudness(playback: Playback, active: Boolean): State<Float> {
    DisposableEffect(playback, active) {
        playback.measureAudioLoudness(active)
        onDispose { playback.measureAudioLoudness(false) }
    }
    return produceState(0f, playback, active) {
        value = 0f
        while (active) {
            val target = playback.audioLoudness()
            val fraction = if (target > value) .14f else .058f
            value += (target - value) * fraction
            delay(65)
        }
    }
}

@Composable
internal fun analyzeFrame(surface: Surface?, active: Boolean): State<FrameLook> =
    produceState(FrameLook(), surface, active) {
    var logged = false
    var candidate = Bars()
    var repeats = 0
    var frames = 0
    value = FrameLook()
    while (active && surface != null && surface.isValid) {
        val next = sample(surface, frames == 7)
        if (next != null) {
            frames++
            if (!logged) {
                Log.i("StillNight", "Ambient light sampled from the decoded video Surface")
                logged = true
            }
            if (next.bars != Bars() && candidate != Bars() &&
                kotlin.math.abs(next.bars.top - candidate.top) <= 1 &&
                kotlin.math.abs(next.bars.bottom - candidate.bottom) <= 1) {
                candidate = Bars(minOf(candidate.top, next.bars.top), minOf(candidate.bottom, next.bars.bottom))
                repeats++
            } else if (next.bars == candidate) repeats++
            else { candidate = next.bars; repeats = 1 }
            val bars = if (repeats >= 4) candidate else value.bars
            if (bars != value.bars) Log.i("StillNight", "Stable frame bars " + bars.top + "/" + bars.bottom)
            val colors = next.colors.mapIndexed { index, color ->
                val old = value.colors.getOrNull(index) ?: color
                Color(old.red + (color.red - old.red) * .45f,
                    old.green + (color.green - old.green) * .45f,
                    old.blue + (color.blue - old.blue) * .45f)
            }
            value = FrameLook(colors, bars)
        }
        delay(320)
    }
}

private suspend fun sample(surface: Surface, trace: Boolean): FrameLook? = suspendCancellableCoroutine { result ->
    val bitmap = Bitmap.createBitmap(SAMPLE_WIDTH, SAMPLE_HEIGHT, Bitmap.Config.ARGB_8888)
    try {
        PixelCopy.request(surface, bitmap, { status ->
            val frame = if (status == PixelCopy.SUCCESS && result.isActive) {
                FrameLook(quadrantColors(bitmap), findBars(bitmap, trace))
            } else null
            bitmap.recycle()
            if (result.isActive) result.resume(frame)
        }, Handler(Looper.getMainLooper()))
    } catch (_: IllegalArgumentException) {
        bitmap.recycle()
        if (result.isActive) result.resume(null)
    }
}

private fun quadrantColors(bitmap: Bitmap): List<Color> = List(4) { part ->
    val startX = if (part % 2 == 0) 0 else SAMPLE_WIDTH * 2 / 3
    val startY = if (part < 2) SAMPLE_HEIGHT / 7 else SAMPLE_HEIGHT / 2
    val endY = if (part < 2) SAMPLE_HEIGHT / 2 else SAMPLE_HEIGHT * 6 / 7
    var red = 0
    var green = 0
    var blue = 0
    var used = 0
    for (y in startY until endY) {
        for (x in startX until startX + SAMPLE_WIDTH / 3) {
            val pixel = bitmap.getPixel(x, y)
            val r = (pixel shr 16) and 255
            val g = (pixel shr 8) and 255
            val b = pixel and 255
            if (max(max(r, g), b) < 18) continue
            red += r
            green += g
            blue += b
            used++
        }
    }
    if (used == 0) Color.Black else Color(red / used, green / used, blue / used)
}

private fun findBars(bitmap: Bitmap, trace: Boolean): Bars {
    fun darkRow(y: Int): Boolean {
        var bright = 0
        for (x in 4 until SAMPLE_WIDTH - 4) {
            val pixel = bitmap.getPixel(x, y)
            val r = (pixel shr 16) and 255
            val g = (pixel shr 8) and 255
            val b = pixel and 255
            val peak = max(max(r, g), b)
            if ((peak > 43 || (peak > 27 && peak - minOf(r,g,b) > 14)) &&
                ++bright > SAMPLE_WIDTH / 18) return false
        }
        return true
    }
    val limit = SAMPLE_HEIGHT / 4
    val top = (0 until limit).takeWhile(::darkRow).count()
    val bottom = (0 until limit).takeWhile { darkRow(SAMPLE_HEIGHT - 1 - it) }.count()
    if (trace && BuildConfig.DEBUG) {
        Log.i("StillNight", "Letterbox probe rows: $top/$bottom; " +
            listOf(0, 5, 10, 15, 54, 92, 97, 102, 107).joinToString { y ->
                Integer.toHexString(bitmap.getPixel(SAMPLE_WIDTH / 2, y) and 0xffffff)
            })
    }
    if (top < 4 || bottom < 4 || top >= limit || bottom >= limit || kotlin.math.abs(top - bottom) > 3) return Bars()
    if (darkRow(SAMPLE_HEIGHT / 2) && darkRow(SAMPLE_HEIGHT * 2 / 5) && darkRow(SAMPLE_HEIGHT * 3 / 5)) return Bars()
    return Bars(top, bottom)
}
