package org.stillplayer.common;

import android.os.SystemClock;
import androidx.media3.common.C;
import androidx.media3.common.util.UnstableApi;
import androidx.media3.exoplayer.audio.TeeAudioProcessor;
import java.nio.ByteBuffer;
import java.nio.ByteOrder;

@UnstableApi
final class PlaybackLoudness implements TeeAudioProcessor.AudioBufferSink {
    volatile boolean enabled;
    private volatile Reading latest = new Reading(0, 0f);
    private int encoding;
    private double bassCoefficient;
    private double trebleCoefficient;
    private float[] bass = new float[0];
    private float[] band = new float[0];
    private double energy;
    private int frames;
    private int windowFrames;

    @Override public void flush(int sampleRate, int channelCount, int encoding) {
        latest = new Reading(0, 0f);
        this.encoding = encoding;
        bass = new float[Math.max(0, channelCount)];
        band = new float[bass.length];
        bassCoefficient = 1 - Math.exp(-2 * Math.PI * 150 / Math.max(1, sampleRate));
        trebleCoefficient = 1 - Math.exp(-2 * Math.PI * 5000 / Math.max(1, sampleRate));
        windowFrames = Math.max(1, sampleRate / 10);
        frames = 0;
        energy = 0;
    }

    @Override public void handleBuffer(ByteBuffer buffer) {
        if (!enabled || bass.length == 0 || (encoding != C.ENCODING_PCM_16BIT && encoding != C.ENCODING_PCM_FLOAT)) {
            return;
        }
        boolean floating = encoding == C.ENCODING_PCM_FLOAT;
        int frameBytes = bass.length * (floating ? Float.BYTES : Short.BYTES);
        // Independent cursor: the renderer still receives the original samples.
        ByteBuffer pcm = buffer.duplicate().order(ByteOrder.nativeOrder());
        while (pcm.remaining() >= frameBytes) {
            for (int channel = 0; channel < bass.length; channel++) {
                float sample = floating ? pcm.getFloat() : pcm.getShort() / 32768f;
                bass[channel] += (sample - bass[channel]) * bassCoefficient;
                band[channel] += (sample - bass[channel] - band[channel]) * trebleCoefficient;
                energy += band[channel] * band[channel];
            }
            if (++frames == windowFrames) {
                latest = new Reading(SystemClock.elapsedRealtime(), (float) Math.sqrt(energy / (frames * bass.length)));
                energy = 0;
                frames = 0;
            }
        }
    }

    float level(float volume) {
        Reading reading = latest;
        if (SystemClock.elapsedRealtime() - reading.atMs() > 450) return 0f;
        double db = 20 * Math.log10(Math.max(.00001, reading.rms() * volume));
        return (float) Math.max(0, Math.min(1, (db + 44) / 32));
    }

    private record Reading(long atMs, float rms) {}
}
