#!/bin/zsh
export JAVA_HOME="/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home"
export ANDROID_HOME="$HOME/Library/Android/sdk"
LOG="${1:-/tmp/build.log}"
ROOT="$(cd -- "$(dirname -- "$0")/space-pro" && pwd)" || exit 1
echo "=== START $(date) ===" > "$LOG"
cd "$ROOT" || exit 1
./gradlew --no-daemon assembleDebug "${@:2}" >> "$LOG" 2>&1
build_status=$?
echo "=== EXIT=$build_status END $(date) ===" >> "$LOG"
exit $build_status
