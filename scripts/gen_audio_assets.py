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
OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "space-pro", "app", "src", "main", "assets", "audio")


def write_wav(name, samples):
    path = os.path.join(OUT_DIR, name)
    data = array.array("h", [int(max(-1.0, min(1.0, s)) * 32767.0) for s in samples])
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data.tobytes())
    print(f"{name}: {len(samples) / SR:.2f}s {os.path.getsize(path)} bytes")


def de_click(samples, attack_ms=5.0, release_ms=12.0):
    """短音效起音/收尾的 raised-cosine 淡化。

    纯正弦从 0 相位起音时首样本就跳到峰值附近（item_pick 0.095、
    item_sort 0.160），听感是爆破声；淡入后首样本回到 0。
    """
    n = len(samples)
    out = list(samples)
    a = min(int(SR * attack_ms / 1000.0), n)
    for i in range(a):
        out[i] *= 0.5 - 0.5 * math.cos(math.pi * i / max(1, a))
    r = min(int(SR * release_ms / 1000.0), n)
    for i in range(r):
        out[n - 1 - i] *= 0.5 + 0.5 * math.cos(math.pi * i / max(1, r))
    return out


def tone(start_hz, end_hz, seconds, peak, harmonics=(1.0, 0.35, 0.12), decay=5.0):
    n = int(SR * seconds)
    out, phase = [0.0] * n, 0.0
    for i in range(n):
        p = i / n
        freq = start_hz + (end_hz - start_hz) * p
        phase += 2.0 * math.pi * freq / SR
        env = math.exp(-decay * p)
        voice = sum(weight * math.sin(k * phase) for k, weight in enumerate(harmonics, start=1)) / sum(harmonics)
        out[i] = voice * env * peak
    return de_click(out)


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
            seg[i] = (math.sin(phase) + 0.3 * math.sin(2 * phase)) / 1.3 * math.exp(-4.0 * p) * peak
        ka = min(int(SR * 0.004), n)
        for i in range(ka):
            seg[i] *= 0.5 - 0.5 * math.cos(math.pi * i / max(1, ka))
        out.extend(seg)
    return de_click(out, attack_ms=0.0, release_ms=15.0)


os.makedirs(OUT_DIR, exist_ok=True)
write_wav("item_pick.wav", tone(440.0, 660.0, 0.16, 0.80))
write_wav("item_sort.wav", tone(700.0, 392.0, 0.22, 0.80))
write_wav("round_start.wav", tone(330.0, 440.0, 0.45, 0.60, decay=3.0))
write_wav("round_end.wav", arp(0.9, 0.55))
write_wav("breath_pad.wav", breath_pad(cycle_seconds=BREATH_PERIOD_SECONDS, cycles=2))
write_wav("star_chime.wav", tone(810.0, 810.0, 0.18, 0.65, decay=6.0))
