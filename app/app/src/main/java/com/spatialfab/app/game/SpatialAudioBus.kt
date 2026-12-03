package com.spatialfab.app.game

import android.util.Log
import com.pico.spatial.core.ecs.AmbientAudioComponent
import com.pico.spatial.core.ecs.Entity
import com.pico.spatial.core.ecs.LoadType
import com.pico.spatial.core.ecs.ObjectAudioComponent
import com.pico.spatial.core.ecs.audio.AmbientOrientationMode
import com.pico.spatial.core.ecs.audio.AmbisonicsType
import com.pico.spatial.core.ecs.audio.AudioPlayerController
import com.pico.spatial.core.ecs.audio.AudioResourceConfig
import com.pico.spatial.core.ecs.audio.Directivity
import com.pico.spatial.core.ecs.audio.DistanceAttenuationMode
import com.pico.spatial.core.ecs.resource.AudioResource

/**
 * Stage（FullSpace）里的空间音频：音效从「那颗星的位置」发出来，而不是平面声。
 *
 * 走 SDK 的 `AudioResource.load(..., FROM_ASSETS)` + `Entity.playAudio(asset)`，
 * 素材由 `scripts/gen_audio_assets.py` 程序生成后放在 `assets/audio/`。
 * 任何一步失败（非空间平台、素材读不到、原生层没起来）都只让 [ready] 保持 false，
 * 调用方据此退回 [AudioBus] 的平面声，游戏不会因此没声音。
 */
class SpatialAudioBus {

    var ready = false
        private set

    /** 首次 attach 失败的原因，成功后为 null；现场排查用。 */
    var lastError: String? = null
        private set

    var muted = false
        set(value) {
            if (field == value) return
            field = value
            if (!ready) return
            if (value) pad?.pause() else pad?.resume()
        }

    private var scene: BreathScene? = null
    private var chime: AudioResource? = null
    private var startSfx: AudioResource? = null
    private var endSfx: AudioResource? = null
    private var padAsset: AudioResource? = null
    private var pad: AudioPlayerController? = null

    /** 一次点亮会瞬时起多个 chime，超过上限的先关掉。 */
    private val transient = ArrayDeque<AudioPlayerController>()

    /**
     * 加载素材并给场景实体挂上空间音频组件。
     *
     * 必须在 `content.addEntity(scene.root)` 之后调用，否则实体还没进场景。
     * 返回 null 表示成功，否则返回失败原因。
     */
    fun attach(target: BreathScene): String? {
        if (ready) return null
        return try {
            chime = load("star_chime", loop = false)
            startSfx = load("round_start", loop = false)
            endSfx = load("round_end", loop = false)
            padAsset = load("breath_pad", loop = true)

            target.root.components.set(
                AmbientAudioComponent(1f, AmbientOrientationMode.POSITION_AND_ORIENTATION)
            )
            // 星星是点声源：全向 + 随距离平方衰减，玩家转头时方位跟着真实位置走
            target.stars.forEach { it.components.set(objectAudio(0f, 0f)) }
            target.orb.components.set(objectAudio(0.2f, 1.5f))

            scene = target
            ready = true
            lastError = null
            EventLog.spatialAudio(ready = true, sources = target.stars.size + 1)
            null
        } catch (t: Throwable) {
            lastError = "${t.javaClass.simpleName}: ${t.message}"
            Log.w(TAG, "SPATIAL_AUDIO attach failed: $lastError")
            release()
            lastError
        }
    }

    /** 呼吸底噪垫，循环播放。返回是否真的起来（或已经在播）。 */
    fun startPad(): Boolean {
        if (!ready || muted) return false
        val root = scene?.root ?: return false
        val asset = padAsset ?: return false
        val current = pad
        if (current != null) return current.resume()
        return try {
            val controller = root.playAudio(asset) ?: return false
            controller.setLoop(true)
            pad = controller
            true
        } catch (t: Throwable) {
            Log.w(TAG, "startPad failed: ${t.javaClass.simpleName}: ${t.message}")
            false
        }
    }

    /** 结算后关掉底噪垫，免得和结算音糊在一起。 */
    fun stopPad() {
        val controller = pad ?: return
        pad = null
        runCatching { controller.stop() }
        runCatching { controller.close() }
    }

    /** 点亮第 [index] 颗星：声音从那颗星的位置发出。 */
    fun playStarChime(index: Int): Boolean {
        val star = scene?.stars?.getOrNull(index) ?: return false
        return playOn(star, chime)
    }

    fun playRoundStart(): Boolean = playOn(scene?.orb, startSfx)

    fun playRoundEnd(): Boolean = playOn(scene?.orb, endSfx)

    private fun playOn(entity: Entity?, asset: AudioResource?): Boolean {
        if (!ready || muted || entity == null || asset == null) return false
        return try {
            val controller = entity.playAudio(asset) ?: return false
            if (transient.size >= TRANSIENT_CAP) transient.removeFirst().close()
            transient.addLast(controller)
            trimTransient()
            true
        } catch (t: Throwable) {
            Log.w(TAG, "playAudio failed: ${t.javaClass.simpleName}: ${t.message}")
            false
        }
    }

    /** 播完的 controller 立刻释放，否则一局下来会攒下几十个原生对象。 */
    private fun trimTransient() {
        val iterator = transient.iterator()
        while (iterator.hasNext()) {
            val controller = iterator.next()
            // isValid() 在 SDK 里是 internal，应用侧只能靠 isCompleted 判断
            if (controller.isCompleted()) {
                controller.close()
                iterator.remove()
            }
        }
    }

    private fun objectAudio(pattern: Float, sharpness: Float) = ObjectAudioComponent().apply {
        volume = 1f
        directivity = Directivity(pattern, sharpness)
        distanceAttenuationMode = DistanceAttenuationMode.INVERSE_SQUARED
        soundRadiusLevel = 1f
        reverbVolume = 0.25f
    }

    private fun load(name: String, loop: Boolean): AudioResource = AudioResource.load(
        name,
        "audio/$name.wav",
        LoadType.FROM_ASSETS,
        AudioResourceConfig("", AmbisonicsType.NONE, randomStart = false, loopEnable = loop),
    )

    fun release() {
        ready = false
        runCatching { pad?.stop() }
        runCatching { pad?.close() }
        pad = null
        while (transient.isNotEmpty()) runCatching { transient.removeFirst().close() }
        listOfNotNull(chime, startSfx, endSfx, padAsset).forEach { runCatching { it.close() } }
        chime = null
        startSfx = null
        endSfx = null
        padAsset = null
        scene = null
    }

    companion object {
        private const val TAG = "BREATH_"
        private const val TRANSIENT_CAP = 8
    }
}
