"""生成呼吸星球用到的短音效（16bit / 48kHz / 单声道 WAV）。

不下载、不调用任何付费生成服务：全部用正弦叠加 + 包络现场算出来，
所以素材可以随代码一起复现，也能直接喂给 Spatial SDK 的
AudioResource.load(..., LoadType.FROM_ASSETS) 做空间化播放。

采样率必须是 16kHz 的整数倍（32/48/96kHz）。44.1kHz 不被 Spatial SDK 支持，
真机上 AudioResource.load 会直接抛 INVALID_ARGS / "Illegal file type"。

用法: python -X utf8 scripts/gen_audio_assets.py
"""

import array
import math
import os
import wave

SR = 48000
# 与 BreathMetronome.BASE_PERIOD_SEC 保持一致：底噪垫的一个吸-呼周期。
# 放慢靠播放速率，不改这份素材。
BREATH_PERIOD_SECONDS = 4.0
OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "app", "app", "src", "main", "assets", "audio")


def write_wav(name, samples):
    path = os.path.join(OUT_DIR, name)
    data = array.array("h", [int(max(-1.0, min(1.0, s)) * 32767.0) for s in samples])
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data.tobytes())
    print(f"{name}: {len(samples) / SR:.2f}s {os.path.getsize(path)} bytes")


def tone(start_hz, end_hz, seconds, peak, harmonics=(1.0, 0.35, 0.12), decay=5.0):
    n = int(SR * seconds)
    out, phase = [0.0] * n, 0.0
    for i in range(n):
        p = i / n
        freq = start_hz + (end_hz - start_hz) * p
        phase += 2.0 * math.pi * freq / SR
        env = math.exp(-decay * p)
        voice = sum(weight * math.sin(k * phase) for k, weight in enumerate(harmonics, start=1))
        out[i] = voice * env * peak
    return out


def breath_pad(cycle_seconds=4.0, cycles=2, peak=0.32):
    """跟随 BREATH_PERIOD 的底噪垫：吸-呼包络，接缝处幅度为 0，可无缝循环。"""
    n = int(SR * cycle_seconds * cycles)
    out = [0.0] * n
    for i in range(n):
        t = i / SR
        # 一个周期内先升后降，用 (1 - cos) / 2 保证周期两端连续
        phase = (t % cycle_seconds) / cycle_seconds
        env = (1.0 - math.cos(2.0 * math.pi * phase)) * 0.5
        voice = (
            math.sin(2.0 * math.pi * 98.0 * t)
            + 0.45 * math.sin(2.0 * math.pi * 147.0 * t)
            + 0.20 * math.sin(2.0 * math.pi * 196.0 * t)
        )
        out[i] = voice * env * peak * 0.5
    return out


def arp(seconds, peak):
    notes = (523.25, 659.25, 783.99, 1046.5)
    per = seconds / len(notes)
    out = []
    for k, hz in enumerate(notes):
        n = int(SR * (seconds - k * per))
        seg = [0.0] * n
        phase = 0.0
        for i in range(n):
            p = i / n
            phase += 2.0 * math.pi * hz / SR
            seg[i] = (math.sin(phase) + 0.3 * math.sin(2 * phase)) * math.exp(-4.0 * p) * peak
        out.extend(seg)
    return out


def memory_clip(index, seconds=8.0, peak=0.05):
    """第 index 件遗物的记忆声：慢起慢落的持续音 + 五度 + 慢颤动，像隔着墙的回忆。

    占位素材：正式版应替换为每件遗物的旁白/环境录音（同名 memory_XX.wav 直接覆盖）。
    音高按小调五声音阶逐件走远，32 件各不相同又同属一个调。
    """
    base = 110.0  # A2
    scale = [0, 3, 5, 7, 10]
    degree = scale[index % len(scale)] + 12 * ((index // len(scale)) % 2)
    freq = base * (2.0 ** (degree / 12.0))
    tremolo_hz = 0.11 + (index % 5) * 0.017
    n = int(SR * seconds)
    out, phase = [0.0] * n, 0.0
    for i in range(n):
        t = i / SR
        p = i / n
        env = math.sin(math.pi * p) ** 2
        tremolo = 0.82 + 0.18 * math.sin(2.0 * math.pi * tremolo_hz * t + index)
        voice = (
            math.sin(phase)
            + 0.40 * math.sin(2.0 * math.pi * freq * 1.5 * t + index * 0.7)
            + 0.18 * math.sin(2.0 * math.pi * freq * 2.0 * t)
        )
        phase += 2.0 * math.pi * freq / SR
        out[i] = voice * env * tremolo * peak
    return out


os.makedirs(OUT_DIR, exist_ok=True)
write_wav("item_pick.wav", tone(440.0, 660.0, 0.16, 0.80))
write_wav("item_sort.wav", tone(700.0, 392.0, 0.22, 0.85))
write_wav("round_start.wav", tone(330.0, 440.0, 0.45, 0.60, decay=3.0))
write_wav("round_end.wav", arp(0.9, 0.55))
write_wav("breath_pad.wav", breath_pad(cycle_seconds=BREATH_PERIOD_SECONDS, cycles=2))
for i in range(32):
    write_wav(f"memory_{i:02d}.wav", memory_clip(i))
