# 清空 · PICO 4 / Quest 3 OpenXR 候选版

两个调试包从同一个 `openxr/` 工程导出，均进入 32 件遗物的整理场景。`space-pro/` 仍是独立的原生工程，其交付 APK 不替换。

- 使用 Godot 4.7.1 和 Godot OpenXR Vendors 4.3.1。PICO 4 用 PICO 插件和 OpenGL 兼容渲染器；Quest 3 用 Meta 插件和 Mobile 渲染器。两包都是 `arm64-v8a`、`minSdk 29`，分别以 `32` 和 `36` 为 Android `targetSdk`。
- 兼容范围：轻量虚拟房间、32 件遗物与四类箱、头部注视暖金双环、扳机拾取和同手释放、淡金落点预览。手部追踪可用时支持捏合，未通过真机验收前优先用手柄。没有可见的瞄准射线。
- 寻物模式按节拍从当前遗物位置播放 48 kHz 提示音，注视后停音，分类后切换下一件。若 OpenXR 运行时不接受 Alpha Blend，留在虚拟背景继续寻物。不识别真实桌面、不继承 Space Pro 的空间锚定或原房间模型。
- 两包均已通过 APK 签名校验。Godot 无头回归 15/15，包括 32/32 装箱、异手不能释放、桌面夹紧、预览、追踪丢失取消及寻物音源切换。PICO 4 和 Quest 3 的真机运行、手势、音效方位与透视尚未验收。

| 设备 | 本地 APK | 包名 | SHA256 |
|---|---|---|---|
| PICO 4 | `device-test/BreathPlanet-PICO4.apk` | `com.spatialfab.app.pico4` | `4ee2e8618fa64d9488e881d97c7e039facb02732792d505a33459d38d65390a8` |
| Quest 3 | `device-test/BreathPlanet-Quest3.apk` | `com.spatialfab.app.xr.quest` | `3e9ca5f4b4c91834d48507c721acc6b6ebbfb7aa41606182471639c2b55eea16` |

## 安装与验收

开启头显开发者模式，授权 USB 调试。从仓库根目录用 `adb devices -l` 确认目标头显，设置 `serial` 为对应序列号。按设备选择一组安装与启动命令。

```bash
adb devices -l
serial='<头显序列号>'

adb -s "$serial" install -r device-test/BreathPlanet-PICO4.apk
adb -s "$serial" shell am start -W -n com.spatialfab.app.pico4/com.godot.game.GodotAppLauncher

adb -s "$serial" install -r device-test/BreathPlanet-Quest3.apk
adb -s "$serial" shell am start -W -n com.spatialfab.app.xr.quest/com.godot.game.GodotAppLauncher

adb -s "$serial" logcat -d | rg 'BREATH_ PICO4_'
```

1. 两包共用历史日志前缀 `BREATH_ PICO4_`。确认 `PICO4_XR_READY active=true`，双眼画面正常，头部注视能看到暖金双环。
2. 分别用左右手柄试拾取和同手释放，再关闭手柄验证捏合（若系统支持）；把手往下压，确认遗物不穿桌。
3. 完成一轮整理，确认 `PICO4_SORT_END sorted=32/32`。再开寻物，确认转头可辨方向、命中后停音、装箱切目标。记录 `PICO4_SEARCH_BACKGROUND` 的透视状态，不把虚拟背景视为透视通过。

## 重建

安装与编辑器同版本的 Android 导出模板，在 Godot 安装项目的 Android 构建模板，并设置 JDK 和 Android SDK 路径。

```bash
GODOT=/Applications/Godot.app/Contents/MacOS/Godot
"$GODOT" --headless --path openxr --editor --import --xr-mode off
"$GODOT" --headless --path openxr --xr-mode off --script res://tests/sorting_room_smoke.gd
"$GODOT" --headless --path openxr --export-debug 'Android PICO 4' "$PWD/device-test/BreathPlanet-PICO4.apk"
"$GODOT" --headless --path openxr --export-debug 'Android Quest 3' "$PWD/device-test/BreathPlanet-Quest3.apk"
```
