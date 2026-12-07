"""
合成「老屋室内底噪」room_tone.wav

为什么是合成而不是 AI 生成：
- 底噪（room tone）本质是噪声 + 滤波 + 慢调制，不需要"音乐性"；
  音乐生成模型反而会硬塞旋律与节奏，与需求相悖。
- 合成可控：频率、电平、循环点都能精确指定，且 48kHz 满足 PICO 空间音频的
  「采样率必须是 16kHz 整数倍」约束。

分层设计（对应一间住了四十七年、如今空了的屋子）：
  1. 低频嗡鸣  —— 50/100/150Hz 正弦，模拟电流与管道，极低电平
  2. 空气层    —— 粉红噪声低通到 ~900Hz，房间本身的"底"
  3. 窗缝气流  —— 带通噪声 + 0.05Hz 慢调制，几乎察觉不到但一直在
  4. 远处车过  —— 30-45Hz 短包络，30 秒里一两次，来得慢去得也慢

循环：末尾 0.5s 交叉淡化到开头，接缝听不出来。
输出：48000Hz / 单声道 / 16-bit PCM，峰值约 -18 dBFS（底噪不该抢戏）。
"""

from __future__ import annotations

import wave
from pathlib import Path

import numpy as np

SR = 48_000
DUR = 30.0
N = int(SR * DUR)
XCROSS = int(0.5 * SR)  # 交叉淡化长度

OUT = Path(__file__).resolve().parents[1] / "space-pro" / "app" / "src" / "main" / "assets" / "audio" / "room_tone.wav"

rng = np.random.default_rng(20261204)
t = np.arange(N) / SR
freqs = np.fft.rfftfreq(N, 1 / SR)


def shaped_noise(shape_fn) -> np.ndarray:
    """白噪 → FFT → 乘频率响应 → 逆变换。精确、无递归、无相位拖尾。"""
    white = rng.normal(0.0, 1.0, N)
    spec = np.fft.rfft(white)
    spec *= shape_fn(freqs)
    out = np.fft.irfft(spec, n=N)
    peak = np.max(np.abs(out))
    return out / peak if peak > 0 else out


# 1) 低频嗡鸣：所有频率在 30s 内都是整数周期，天然无缝
hum = (
    0.50 * np.sin(2 * np.pi * 50 * t)
    + 0.24 * np.sin(2 * np.pi * 100 * t)
    + 0.10 * np.sin(2 * np.pi * 150 * t)
)
# 极慢的振幅呼吸（0.0667Hz = 30s 内 2 个整周期，循环点连续）
hum *= 1.0 + 0.18 * np.sin(2 * np.pi * (2 / DUR) * t - 1.1)
hum *= 0.0075

# 2) 空气层：粉红噪声（幅度 ∝ 1/sqrt(f)）+ 900Hz 以上滚降
air = shaped_noise(lambda f: (1.0 / np.sqrt(np.maximum(f, 1.0))) / (1.0 + (f / 900.0) ** 2))
air *= 0.020

# 3) 窗缝气流：200-2000Hz 带通 + 极慢调制
def wind_shape(f):
    low = f / (f + 200.0)          # 200Hz 以下衰减
    high = 1.0 / (1.0 + (f / 2000.0) ** 2)  # 2000Hz 以上衰减
    return low * high


wind = shaped_noise(wind_shape)
wind *= 0.45 + 0.55 * (0.5 + 0.5 * np.sin(2 * np.pi * (1 / DUR) * t - 0.6))
wind *= 0.009

# 4) 远处车过：低频短包络，两次
rumble = np.zeros(N)
for start, dur, amp in ((6.5, 4.0, 0.0055), (19.0, 3.2, 0.0042)):
    i0 = int(start * SR)
    i1 = min(N, int((start + dur) * SR))
    seg = np.arange(i1 - i0) / SR
    env = np.exp(-(((seg - dur / 2) ** 2) / (2 * (dur / 5.0) ** 2)))
    f0 = rng.uniform(30.0, 44.0)
    body = np.sin(2 * np.pi * f0 * seg) + 0.35 * np.sin(2 * np.pi * (2 * f0) * seg + 0.7)
    rumble[i0:i1] += body * env * amp

mix = hum + air + wind + rumble

# 首尾交叉淡化：把最后 0.5s 淡入到开头，循环接缝不可闻
fade = np.linspace(0.0, 1.0, XCROSS)
mix[:XCROSS] = mix[:XCROSS] * fade + mix[-XCROSS:] * fade[::-1]
mix = mix[:-XCROSS]

# 峰值归一到 -18 dBFS（底噪定位：听得见存在，但绝不抢戏）
target_peak = 10 ** (-18 / 20)
mix = mix / (np.max(np.abs(mix)) + 1e-12) * target_peak

pcm = np.clip(mix * 32767.0, -32768, 32767).astype("<i2")

OUT.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(OUT), "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())

rms = float(np.sqrt(np.mean(mix**2)))
print(f"写出: {OUT}")
print(f"时长: {len(mix)/SR:.1f}s  采样率: {SR}Hz  声道: 1  位深: 16bit")
print(f"峰值: {20*np.log10(np.max(np.abs(mix))):.1f} dBFS   RMS: {20*np.log10(rms+1e-12):.1f} dBFS")
print(f"大小: {OUT.stat().st_size/1024:.0f} KB")
