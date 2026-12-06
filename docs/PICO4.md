# 清空 · PICO 4 兼容候选版

`device-test/BreathPlanet-PICO4.apk` 是普通 PICO 4 的独立调试包，包名 `com.spatialfab.app.pico4`，可与 Space Pro 原生包并存。不替换 `device-test/BreathPlanet-MR-device.apk`。

- 使用 Godot 4.7.1、Godot OpenXR Vendors 4.3.1、PICO OpenXR 和 OpenGL 兼容渲染器。安装包为 `arm64-v8a`，`minSdk 29`，`targetSdk 32`。最低可用 PICO OS 固件版本待真机验证。
- 兼容范围：轻量虚拟房间、32 件遗物与四类箱、头部注视暖金双环、扳机拾取和同手释放、淡金落点预览。手部追踪可用时支持捏合，未通过真机验收前优先用手柄。没有可见的瞄准射线。
- 寻物模式按节拍从当前遗物位置播放 48 kHz 提示音，注视后停音，分类后切换下一件。若 OpenXR 运行时不接受 Alpha Blend，留在虚拟背景继续寻物。不识别真实桌面、不继承 Space Pro 的空间锚定或原房间模型。
- 构建产物：36,575,165 字节，SHA256 `10191b25284cb9e370ef4663146ef610636390ff2b7d373bd928b927346b4b83`。已通过 APK 签名校验；Godot 无头回归 15/15，包括 32/32 装箱、异手不能释放、桌面夹紧、预览、追踪丢失取消及寻物音源切换。未连接 PICO 4，没有真机运行证据。

## 安装与验收

从仓库根目录运行；若连接多个设备，先用 `adb devices -l` 看清序列号，给后续命令加 `-s <PICO 4 序列号>`。

```bash
adb devices -l
adb install -r device-test/BreathPlanet-PICO4.apk
adb shell am start -W -n com.spatialfab.app.pico4/com.godot.game.GodotAppLauncher
adb logcat -d | rg 'BREATH_ PICO4_'
```

1. 确认 `PICO4_XR_READY active=true`，双眼画面正常，头部注视能看到暖金双环。
2. 分别用左右手柄试拾取和同手释放，再关闭手柄验证捏合（若系统支持）；把手往下压，确认遗物不穿桌。
3. 完成一轮整理，确认 `PICO4_SORT_END sorted=32/32`。再开寻物，确认转头可辨方向、命中后停音、装箱切目标。记录 `PICO4_SEARCH_BACKGROUND` 的透视状态，不把虚拟背景视为透视通过。

## 重建

安装与编辑器同版本的 Android 导出模板，在 Godot 安装项目的 Android 构建模板，并设置 JDK 和 Android SDK 路径。

```bash
GODOT=/Applications/Godot.app/Contents/MacOS/Godot
"$GODOT" --headless --path godot --xr-mode off --script res://tests/pico4_sort_smoke.gd
"$GODOT" --headless --path godot --export-debug 'Android PICO 4' "$PWD/device-test/BreathPlanet-PICO4.apk"
```
