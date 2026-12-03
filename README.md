# Breath Planet · 呼吸星球

PICO Space Program 2026 参赛项目 — **Spatial 空间应用创作赛道（Kotlin + PICO Spatial SDK）**

60 秒空间呼吸放松回合：跟着发光球体呼吸（变大吸气 / 变小呼气），点亮前方 6 颗星。

## 构建

需要 Homebrew `openjdk@17` 与 Android SDK（Platform 35 + sources 35）。
`JAVA_HOME` 必须显式指定，否则系统默认 JDK 会让 Kotlin 编译报 `IllegalArgumentException`。

```bash
cd app
export JAVA_HOME="/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home"
export ANDROID_HOME="/Users/a1-6/Library/Android/sdk"
./gradlew --no-daemon assembleDebug
```

产物：`app/app/build/outputs/apk/debug/app-debug.apk`（34455280 bytes，arm64-v8a）

## 启动与输入

```bash
pico-cli emulator start --avd BreathPlanet_AVD
adb -e install -r app/app/build/outputs/apk/debug/app-debug.apk
adb -e shell am start -n com.spatialfab.app/.platform.LaunchActivity

# 空间输入注入（不要用 adb input tap：窗口坐标会漂移，点不中）
pico-cli emulator input tap --source eye_hand --x 0.46 --y 0.46
```

| 目标 | 操作 |
|---|---|
| 开始 / 再来一轮 | 点「开始」按钮或顶部呼吸引导带 |
| 点亮一颗星 | 点呼吸引导带 / 底部测试入口 / 真机手柄射线 |
| 静音 | 点右上角「有声 · 点击静音」 |

输入是可替换的：`IPointerSource` 抽象了两个实现 — `ClickPointerSource`（planar / 模拟器，默认）与 `RayPointerSource`（FullSpace 手柄射线，真机用）。

音频同样是两级：Stage（FullSpace）里走 `SpatialAudioBus`（`AudioResource.load` + `Entity.playAudio`，
每颗星一个点声源，声音方位随头部转动变化），planar 容器或空间链路失败时退回 `AudioBus` 的平面提示音。
透视混合度在 `Main.kt` 的 `Stage(immersion = Immersion(default = 70, min = 0, max = 100))` 里定区间，
运行时由系统手势来回滑；应用侧改不了（`SpatialContainerManager` 是 internal）。

## 已打包 / 已启动 / 已完成一轮的实证

- 已打包：`app/app/build/outputs/apk/debug/app-debug.apk`，归档副本 `logs/breath-planet-m2.apk`
- 已启动：PICO Emulator 6.3.0（`BreathPlanet_AVD`，Android 16，arm64-v8a），前台运行，logcat 无 FATAL / 无 Exception
- 已完成一轮：截图在 `logs/screenshots/`（idle / playing / ended / replay-reset / muted）
- 音频：`SpatialAudioBus`（空间）+ `AudioBus`（平面回退），素材由 `scripts/gen_audio_assets.py` 程序生成到 `assets/audio/`，日志 `BREATH_SPATIAL_AUDIO` / `AudioBus: playing N samples`

## 测试

```bash
cd app
export JAVA_HOME="/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home"
./gradlew --no-daemon :app:testDebugUnitTest
```

19 个单测。覆盖：回合状态机（60 秒结束、 6 星结束、重复/越界、重玩全清、浮点计时）、呼吸相位与半径、静音契约。

## 现场测试包

`device-test/` 下有两只 APK（主 Demo + 最小 XR 连通性包）、两小时验收表、
一键抓日志脚本和已知问题清单。详见 `device-test/README.md`。

> **APK 不在 git 里**：两只包各 30MB+，超过 GitHub 仓库体积限制，已从版本追踪中排除。
> 需要二进制请自行按上面的「构建」章节编译；或从项目主页的 Release 下载。

## 已知问题

1. **`SpatialView` 用视图归一化坐标（原点在视图几何中心），不是世界米制。**
   实体坐标量级要与视图尺寸同阶（官方样例用 0.3 / 0.38）。
   早期把 3D 放在 `z=-1.2` 导致整层被裁剪、画面只剩 HUD。
2. `SpatialView(attachments = ...)` 在 Emulator 6.3.0 上不渲染，HUD 改为普通 Compose 覆盖层。
2. 模拟器空间窗口每次启动位置会漂移，归一化坐标要每次重新截图定位再 tap。
3. `pico-cli emulator input tap` 返回 `guestResultAvailable: false`，只有命中时才在 logcat 留证。
4. 真机手柄/手势射线路径（`RayPointerSource`、`scene.rayCast`）已实现但未在真机验证。
5. 3D 球体与星星为程序生成的基础几何体，未接美术。
6. 静音按钮与呼吸引导带在空间里的命中区域偶尔重叠，命中需微调 y。

## 开源与二次开发

本项目采用 **MIT 许可证**（见 `LICENSE`），欢迎二次开发。

可复用的部分：

| 模块 | 位置 | 说明 |
|---|---|---|
| 回合状态机 | `app/app/src/main/java/com/spatialfab/app/game/BreathGameState.kt` | 纯函数，无 Android 依赖，可直接搬走 |
| 输入源抽象 | `app/app/src/main/java/com/spatialfab/app/game/IPointerSource.kt` | 点击 / 射线可互换，真机只需换实现 |
| 程序化音频 | `app/app/src/main/java/com/spatialfab/app/game/AudioBus.kt` | 合成 PCM，不依赖任何音频素材 |
| 空间音频 | `app/app/src/main/java/com/spatialfab/app/game/SpatialAudioBus.kt` | `AudioResource` + `Entity.playAudio`，点声源/距离衰减/循环底噪垫，失败即回退 |
| 音频素材生成 | `scripts/gen_audio_assets.py` | 纯 Python 合成 wav，无外部素材来源 |
| 3D 场景 | `app/app/src/main/java/com/spatialfab/app/game/BreathScene.kt` | 全部几何体程序生成，无需美术资源 |
| 最小 XR 包 | `minimalxr/` | 「方块→点中→变色」连通性验证，可独立使用 |
| 排查日志 | `app/app/src/main/java/com/spatialfab/app/game/EventLog.kt` | `BREATH_*` 事件，现场排障用 |

二次开发时请注意 `docs/M2-device-prep.md` 里的坐标系约定：
**`SpatialView` 的坐标原点在视图几何中心，量级与视图尺寸同阶，不是世界米制。**

## 致谢

- PICO Spatial SDK 6.3.4（`com.pico.spatial`）
- PICO Developer Community

## 不在第一版范围

大模型、联网、登录、排行榜、手势追踪、体感/呼吸检测、健康数据。真机手部触碰留到第二版。
