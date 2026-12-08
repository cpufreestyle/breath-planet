"""用本地 CosyVoice2 合成《清空 · MR》的记忆旁白，输出 48kHz/16bit 单声道 WAV。

旁白是逝者的第一人称：每件遗物第一次被拿起时，他在原处"说一句话"。
素材名与 SpatialAudioBus 的懒加载约定一致（memory_XX.wav），直接覆盖
assets/audio/ 即可，应用侧零改动。

用法:
  python -X utf8 scripts/gen_memory_vo.py                       # 全量 32 段（覆盖 assets）
  python -X utf8 scripts/gen_memory_vo.py --only 12 --out logs/vo_sample_default.wav
  python -X utf8 scripts/gen_memory_vo.py --only 12 --voice laieosili --out logs/vo_sample_male.wav

--only 模式不写 assets，用来试听选声线。
"""

import argparse
import os
import sys
import wave

import numpy as np
import torch
import torchaudio

COSYVOICE_REPO = r"D:/AI语音/CosyVoice"
MODEL_DIR = r"D:/AI-Models/CosyVoice2-0.5B"
ASSETS_AUDIO = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "app", "app", "src", "main", "assets", "audio")
SR_OUT = 48000  # Spatial SDK：16kHz 整数倍，44.1kHz 会被拒
PEAK = 0.25     # 旁白要清楚，比占位音（0.05）响；响度随距离自然衰减

# 声线候选：zero-shot 参考音 + 参考语文本。default 是 CosyVoice 自带中文女声。
VOICES = {
    "default": (os.path.join(COSYVOICE_REPO, "asset", "zero_shot_prompt.wav"), "请问现在的天气怎么样？"),
    "laieosili": (r"D:/AI语音/莱欧斯利_不好好生活是会被抓起来的哦.wav", "不好好生活是会被抓起来的哦"),
    "ningguang": (r"D:/AI语音/凝光_欢迎回来一切尽在掌握之中.wav", "欢迎回来，一切尽在掌握之中"),
}

# 32 件遗物的记忆旁白（下标即 RELIC_NAMES 顺序）：逝者第一人称，每件一句。
MEMORY_LINES = [
    "这件衬衫，领口都洗薄了。她总说，让我换件新的。",
    "制服穿了三十年，袖口磨出了毛边。退休那天，我把它叠得整整齐齐。",
    "这只箱子跟过我出远门。锁扣坏了一个，一直说要修，一直没修。",
    "她的针线盒。扣子掉了都是她缝。那个结，我学了很多年，总学不会。",
    "厂里发的杯子。纪念什么来着……那一年，产量超了百分之二十。",
    "小时候的书，边角都卷了。字，倒是都还在。",
    "镜腿松了，用线缠了两圈。看报，离不开它。",
    "喝茶的杯子，有一道裂纹。倒热水前，要先温一温。",
    "药盒，周一到周日，一格一格。到后来，她自己都数不清了。",
    "戏匣子。每天傍晚六点，雷打不动。",
    "字条：记得买酱油。就这一天，没忘。",
    "她织的椅套。颜色是她挑的，说耐脏。",
    "这张是结婚那年照的。她笑得太好看了。",
    "我的茶杯。茶垢厚，她老念叨，说这像什么样子。",
    "皮鞋，打了油能照见人。后来……走得少了。",
    "铁盒子，装票据的。这些年，都攒在这儿了。",
    "钳子。家里什么东西松了，都靠它。",
    "棉被是她弹的棉花。冬天盖着不重，还暖和。",
    "她的枕头。她走后睡不着的时候，我就靠着坐一会儿。",
    "相册。这一页，是孩子们回来的时候照的。",
    "奖章。那年评先进，她比我还高兴。",
    "早年停电用的灯。现在不停电了，留它做个伴儿。",
    "她的布鞋，纳的底，走路没声。",
    "搪瓷碗，掉了两块瓷。用了四十年，没舍得换。",
    "孩子们的奖状，贴在这儿，抬头就能看见。",
    "挂钟，走慢两分钟。拨了一辈子，也没拨准过。",
    "那几年的车票。来回的路，都走熟了。",
    "她年轻时剪下的一缕头发。红绳，是她自己系的。",
    "这封信，写了三遍。想说的话，最后也没寄出去。",
    "衣柜里那只木匣的钥匙。锁了一辈子，里头装的，是女儿小时候的布老虎。",
    "表停在十点四十七分。那天之后，我也没再给它上过弦。",
    "顶针，戴久了都发黑了。一家人的衣裳，就是这么一针一针缝出来的。",
]


def synthesise(model, text, prompt_wav, prompt_text, speed):
    out = None
    for item in model.inference_zero_shot(text, prompt_text, prompt_wav, speed=speed):
        out = item["tts_speech"]
    if out is None:
        raise RuntimeError(f"no audio yielded for: {text}")
    wav = torchaudio.functional.resample(out, orig_freq=model.sample_rate, new_freq=SR_OUT)
    pcm = wav.squeeze(0).numpy().astype(np.float32)
    peak = np.max(np.abs(pcm)) or 1.0
    pcm = pcm / peak * PEAK
    # 首尾 0.4s 淡入淡出：叠在空间场景里不生硬
    n_fade = int(0.4 * SR_OUT)
    pcm[:n_fade] *= np.linspace(0.0, 1.0, n_fade)
    pcm[-n_fade:] *= np.linspace(1.0, 0.0, n_fade)
    return (pcm * 32767.0).astype(np.int16)


def write_wav(path, pcm):
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR_OUT)
        w.writeframes(pcm.tobytes())
    print(f"{os.path.basename(path)}: {len(pcm) / SR_OUT:.2f}s {os.path.getsize(path)} bytes")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", type=int, default=None, help="只合成某一件（试听，不写 assets）")
    ap.add_argument("--out", default=None, help="--only 的输出路径")
    ap.add_argument("--voice", default="default", choices=sorted(VOICES))
    ap.add_argument("--speed", type=float, default=0.95)
    args = ap.parse_args()

    sys.path.insert(0, COSYVOICE_REPO)
    from cosyvoice.cli.cosyvoice import CosyVoice2

    prompt_wav, prompt_text = VOICES[args.voice]
    model = CosyVoice2(MODEL_DIR, load_jit=False, load_trt=False, load_vllm=False, fp16=True)

    if args.only is not None:
        text = MEMORY_LINES[args.only]
        write_wav(args.out, synthesise(model, text, prompt_wav, prompt_text, args.speed))
        return

    os.makedirs(ASSETS_AUDIO, exist_ok=True)
    for i, text in enumerate(MEMORY_LINES):
        path = os.path.join(ASSETS_AUDIO, f"memory_{i:02d}.wav")
        write_wav(path, synthesise(model, text, prompt_wav, prompt_text, args.speed))
    print(f"done: {len(MEMORY_LINES)} clips -> {ASSETS_AUDIO}")


if __name__ == "__main__":
    main()
