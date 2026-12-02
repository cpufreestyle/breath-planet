#!/bin/zsh
export JAVA_HOME="/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home"
export ANDROID_HOME="$HOME/Library/Android/sdk"
LOG="${1:-/tmp/build.log}"
ROOT="/Users/a1-6/AI Shared/repo/space pro 比赛/app"
echo "=== START $(date) ===" > "$LOG"
cd "$ROOT"
./gradlew --no-daemon assembleDebug "$2" >> "$LOG" 2>&1
echo "=== EXIT=$? END $(date) ===" >> "$LOG"
