#!/bin/zsh
# 在 PICO Emulator 上 tap 一个 UI 元素。
# 用法: scripts/emulator-tap.sh <band|mute|testentry|start>
#
# 为什么不用 adb input tap:
#   模拟器的空间窗口每次启动位置都会漂移，adb 注入的绝对坐标打不中。
# 正确做法是先截图定位目标色块，再换算成归一化坐标交给 pico-cli。

export PICO_HOME="/Users/a1-6/Library/PICO/sdk"
SDK="${ANDROID_HOME:-$HOME/Library/Android/sdk}"
TARGET="${1:-band}"

MY_TMP="$(mktemp -t emtap)"
trap 'rm -f "$MY_TMP"' EXIT

"$SDK/platform-tools/adb" -e shell screencap /sdcard/_emtap.png >/dev/null 2>&1
"$SDK/platform-tools/adb" -e pull /sdcard/_emtap.png "$MY_TMP" >/dev/null 2>&1

# 目标色: 呼吸带/测试入口/静音按钮都用 0x233044
read -r X Y <<<"$(python3 - "$MY_TMP" <<'PY'
import sys
from PIL import Image
im = Image.open(sys.argv[1]).convert("RGB")
W, H = im.size
want = {
    "band":       "middle_lower",   # 呼吸引导带(较窄, 靠下)
    "testentry":  "middle_lower",
    "mute":       "right_upper",
    "start":      "middle_lower",
}.get(__import__("sys").argv[2] if len(sys) > 2 else "band", "middle_lower")

pts = [(x, y) for y in range(0, H, 2) for x in range(0, W, 2)
       if all(abs(v - t) < 10 for v, t in zip(im.getpixel((x, y)), (0x23, 0x30, 0x44)))]
if not pts:
    print("0 0"); raise SystemExit

if want == "right_upper":
    # 只保留右上象限的点
    right = [p for p in pts if p[0] > W * 0.45 and p[1] < H * 0.50]
    if not right: right = pts
else:
    # 取 y 最大的那一团（界面上最靠下的 pill）
    ys = sorted(set(p[1] for p in pts))
    right = [p for p in pts if p[1] >= ys[int(len(ys) * 0.75)]]

xs = [p[0] for p in right]; yy = [p[1] for p in right]
print("%.3f %.3f" % (sum(xs) / len(xs) / W, sum(yy) / len(yy) / H))
PY
)"

echo "-> tap normalized ($X, $Y)"
pico-cli emulator input tap --source eye_hand --x "$X" --y "$Y"
