#!/bin/zsh
# 抓真机日志：./device-log.sh <设备序列号>
set -e
SERIAL="${1:?用法: ./device-log.sh <adb devices 里的序列号>}"
OUT="breath-planet-$(date +%Y%m%d-%H%M%S).log"
echo "设备: $SERIAL"
adb -s "$SERIAL" logcat -c
adb -s "$SERIAL" logcat -v threadtime | grep --line-buffered -E "BREATH_|MINXR" | tee "$OUT"
