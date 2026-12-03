package com.spatialfab.app.game

import android.content.Context
import android.media.AudioAttributes
import android.media.AudioFormat
import android.media.AudioManager
import android.media.AudioTrack
import android.util.Log

/**
 * 短音效播放与静音开关。
 *
 * 用 Android 原生 `AudioTrack` 直接播程序生成的 PCM，而不是 Spatial SDK 的
 * `AudioResource.load` + `Entity.playAudio`（那条路需要先准备 wav 素材文件）。
 * 好处：零素材依赖、静音就是一个 bool、行为可断言。
 *
 * 注意：AudioTrack 用静态模式一次性播放 250ms 的短音，用完即弃，不做循环与混音管理。
 */
class AudioBus {

    private var audioTrack: AudioTrack? = null

    var muted: Boolean = false
        set(value) {
            if (field != value) Log.i("BreathStage", "AudioBus.muted=$value")
            field = value
            if (value) stopNow()
        }

    /** 点亮星星的提示音：频率上滑、指数衰减。静音时不播。 */
    fun playStarChime() {
        if (muted) {
            Log.i("BreathStage", "AudioBus: muted, skip chime")
            return
        }
        play(buildTone(startHz = 660f, endHz = 990f, seconds = 0.20f, peak = 0.9f))
    }

    /** 回合开始提示音：低一点、长一点。 */
    fun playRoundStart() {
        if (muted) {
            Log.i("BreathStage", "AudioBus: muted, skip round start")
            return
        }
        play(buildTone(startHz = 330f, endHz = 440f, seconds = 0.30f, peak = 0.6f))
    }

    /** 回合结算提示音：比开始音更长、更高，和空间版的 round_end 对位。 */
    fun playRoundEnd() {
        if (muted) {
            Log.i("BreathStage", "AudioBus: muted, skip round end")
            return
        }
        play(buildTone(startHz = 523f, endHz = 1047f, seconds = 0.60f, peak = 0.7f))
    }

    private fun play(pcm: ShortArray) {
        stopNow()
        if (pcm.isEmpty()) return
        val bytes = pcm.size * 2
        val track = AudioTrack.Builder()
            .setAudioAttributes(
                AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_GAME)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                    .build(),
            )
            .setAudioFormat(
                AudioFormat.Builder()
                    .setEncoding(AudioFormat.ENCODING_PCM_16BIT)
                    .setSampleRate(SAMPLE_RATE)
                    .setChannelMask(AudioFormat.CHANNEL_OUT_MONO)
                    .build(),
            )
            .setBufferSizeInBytes(bytes)
            .setTransferMode(AudioTrack.MODE_STATIC)
            .build()
        track.write(pcm, 0, pcm.size)
        track.setVolume(AudioTrack.getMaxVolume())
        track.play()
        audioTrack = track
        Log.i("BreathStage", "AudioBus: playing ${pcm.size} samples")
    }

    private fun stopNow() {
        try {
            audioTrack?.pause()
            audioTrack?.flush()
            audioTrack?.release()
        } catch (_: IllegalStateException) {
        } finally {
            audioTrack = null
        }
    }

    /** 立刻停止并释放（DisposableEffect 用）。 */
    fun release() {
        stopNow()
    }

    companion object {
        private const val SAMPLE_RATE = 44100

        /** 频率从 startHz 线性上滑到 endHz 的正弦，叠加 exp 衰减包络。 */
        private fun buildTone(
            startHz: Float,
            endHz: Float,
            seconds: Float,
            peak: Float,
        ): ShortArray {
            val n = (SAMPLE_RATE * seconds).toInt().coerceAtLeast(1)
            val out = ShortArray(n)
            var phase = 0.0
            for (i in 0 until n) {
                val progress = i.toFloat() / n
                val freq = startHz + (endHz - startHz) * progress
                phase += 2.0 * Math.PI * freq / SAMPLE_RATE
                val envelope = Math.exp(-5.0 * progress).toFloat()
                val v = (Math.sin(phase) * envelope * peak).toFloat()
                out[i] = (v * Short.MAX_VALUE).toInt().toShort()
            }
            return out
        }
    }
}
