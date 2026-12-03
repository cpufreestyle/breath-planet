# 交接文档 · Breath Planet

> 更新：2026-12-03 · 仓库：https://github.com/cpufreestyle/breath-planet
> 面向：换到 Windows 电脑后继续开发 / 现场真机测试的人

## 一、项目是什么

**呼吸星球**：60 秒空间呼吸放松回合。玩家正前方有一个发光球体，
球变大=吸气、变小=呼气；6 颗星分列左中右，点亮星=得���。60 秒后结算，可重玩。

PICO Space Program 2026 参赛项目，走 **Spatial 空间应用创作赛道**
（Kotlin + PICO Spatial SDK 6.3.4 + Jetpack Compose）。

## 二、当前状态（请先读这段）

### 已验证 ✅

| 项 | 证据 |
|---|---|
| 主 Demo APK 构建 | `app/app/build/outputs/apk/debug/app-debug.apk`，34.5MB，arm64-v8a |
| 装进 PICO Emulator 6.3.0 并前台运行 | logcat 无 FATAL / 无 Exception |
| 跑通完整两轮 | `ROUND_START` → `STAR_HIT×6` → `ROUND_END all_stars_lit` → `REPLAY clean=true` → `ROUND_END timeout` |
| 重玩归零 | 截图：剩余 57/22 秒、0/6、进度条全空 |
| 不互动也结算 | 单测 `sixty_seconds_of_ticking_reaches_ended_without_touching_stars` |
| 静音开关 | `AudioBus.muted=true/false` + 音效 `playing N samples` |
| 空间音频 | `SPATIAL_AUDIO ready=true sources=6 via=file`，`SPATIAL_PLAY star_chime.wav playing=true` |
| 眼手射线 | 改用 SDK 的 `rightAim.aimPose`（与系统准星同一条射线）+ `pinchValue` 上升沿 |
| 单元测试 | 19/19 通过 |
| Full Space Stage | `containerType=stage`，HUD 用 `AttachmentPanel` 挂进 3D 场景 |

### 未验证 ⚠️（真机相关，只能在现场做）

1. **真机控制器/手势射线**。模拟器没有虚拟手柄数据源（`raw=[none]`），
   代码路径已就绪但**没有在真机上跑过**。这是两小时现场的核心。
2. **真机坐姿舒适度 / 文字可读性 / 音效是否吓人**。
3. **真机空间音频的空间化效果**（模拟器只验证了「真的在播」）。

### 明确没做 ⛔

大模型、联网、登录、排行榜、手势追踪、体感/呼吸检测、健康数据采集。
真机手部触碰留到第二版。

## 三、仓库结构

```
app/                     ← 主 Demo（Kotlin，PICO Spatial SDK）
  app/src/main/java/com/spatialfab/app/
    game/BreathGameState.kt    ← 纯函数回合状态机（核心，改规则只动这里）
    game/BreathScene.kt        ← 程序生成呼吸球 + 6 颗星
    game/IPointerSource.kt     ← 输入源抽象（点击 / 眼手射线可换）
    game/AudioBus.kt           ← 平面音频（Android framework，零素材）
    game/SpatialAudioBus.kt    ← 空间音频（SDK AudioResource，失败自动降级）
    game/EventLog.kt           ← 统一日志（BREATH_* 事件）
    content/BreathStage.kt     ← SpatialView + HUD + 射线拾取
    content/BreathGameScreen.kt← 三态 HUD
minimalxr/               ← 最小 XR 连通性包（独立 applicationId）
  → 方块 → 射线点中 → 变色。用来区分「项目问题」vs「部署/XR/输入问题」
godot/                   ← OpenXR 版（进行中，见第五节）
device-test/             ← 现场测试包：两只 APK + 验收表 + 抓日志脚本
docs/                    ← M0/M1/M2 报告、证据截图
scripts/                 ← 音频生成、Windows 构建/模拟器脚本
```

## 四、换 Windows 电脑后怎么继续

### 4.1 环境准备

| 工具 | 版本 | 说明 |
|---|---|---|
| JDK | **17** | 必须 17。其他版本 Kotlin 编译报 `IllegalArgumentException` |
| Android SDK | Platform 35 + sources 35 + build-tools 35 | `pico-cli doctor` 会检查 |
| Gradle | 8.13（wrapper 自带） | 首次下载慢，可换镜像 |
| PICO CLI | 1.0.0+ | `npm i -g @picoxr/pico-cli` |
| pico-cli setup | — | `pico-cli setup --agent-tool codex --region cn` |

### 4.2 构建主 Demo

```powershell
# 编辑 scripts/build-win.ps1 顶部的 JAVA_HOME / ANDROID_HOME，再执行：
powershell -ExecutionPolicy Bypass -File scripts\build-win.ps1 -Install -Launch
```

或手动：

```powershell
cd app
$env:JAVA_HOME = "C:\Program Files\Microsoft\jdk-17.0.18.8-hotspot"
$env:ANDROID_HOME = "D:\android-sdk"
.\gradlew.bat :app:assembleDebug
.\gradlew.bat :app:testDebugUnitTest
```

产物：`app\build\outputs\apk\debug\app-debug.apk`

### 4.3 Windows 模拟器（两个大坑，脚本已处理）

```powershell
powershell -ExecutionPolicy Bypass -File scripts\emulator-win.ps1
```

脚本解决的坑：
- **两份 adb 抢 5037 端口** → 设备一直 offline。脚本强制用模拟器自带的那份 adb。
- **Vulkan ICD 枚举不到** → guest 拿不到硬件 Vulkan，`com.pico.spatial.runtime`
  报 `Failed to find required compute queue families` 直接 abort。脚本用
  `VK_DRIVER_FILES` 只给子进程挂硬件 ICD（不写注册表、不装驱动）。
- **`hardware-qemu.ini.lock` 是目录** → `rm -f` 删不掉，emulator 无日志退出。脚本用
  `Remove-Item -Recurse -Force` 清。

### 4.4 Godot / OpenXR 版（进行中）

本机已装 **Godot 4.7.1**（自带 OpenXR 核心，不用升级），OpenXR vendors 扩展用
`4.3.1-stable`（要求 `compatibility_minimum = 4.4`，4.7.1 满足）。

```bash
# 1) OpenXR 扩展（已装在 godot/addons/godotopenxrvendors/）
#    https://github.com/GodotVR/godot_openxr_vendors/releases/download/4.3.1-stable/godotopenxrvendorsaddon.zip
# 2) 导出模板（约 1GB），装到：
#    ~/Library/Application Support/Godot/export_templates/4.7.1.stable/
# 3) 打开工程
/Applications/Godot.app/Contents/MacOS/Godot --path godot
```

**当前进度**：`godot/scripts/breath_game_state.gd` 已把回合状态机 1:1 移植过来
（与 Kotlin 版语义一致，改规则两边都要改）；`godot/scripts/breath_planet.gd`
已写好 3D 球 + 6 星 + 眼手射线 + 空间 HUD；`godot/project.godot` 已配好
Mobile renderer + `openxr/enabled=true`。**还没有导出 APK，也没有在设备上跑过。**

## 五、现场两小时测试（最重要）

完整验收表：`device-test/CHECKLIST.md` · 已知问题：`device-test/KNOWN-ISSUES.md`

### 带什么

- `device-test/BreathPlanet.apk`（主 Demo，已在模拟器跑完两轮）
- `device-test/MinimalXR.apk`（最小 XR 包，用来区分问题归属）
- 一根**确认能传数据**的备用 USB 线
- 已经配好 ADB 的电脑

### 提前确认借来的头显

- 允许装第三方包吗？
- 能开开发者选项 / USB 调试吗？
- 能录屏吗？（PICO 系统录屏 / 手机拍头显都行）

### 现场抓日志

```bash
adb devices -l                      # 必须显示 device，不是 unauthorized
adb logcat -c
adb logcat -v threadtime | grep -E "BREATH_|MINXR" | tee device.log
```

如果头显连上了 PICO CLI，有个更稳的驱动方式（比坐标注入可靠）：

```bash
pico-cli interact query --package com.spatialfab.app      # 列出可点控件
pico-cli interact act --package com.spatialfab.app --text "开始" --action click
```

### 一到场先看这一行

```
BREATH_ XR_READY ... input=眼手射线 poseAvailable=false raw=[...]
```

| raw | 含义 | 怎么办 |
|---|---|---|
| `raw=[none]` | 手柄/手势数据完全没到 | 查手柄配对、电量、是否连上 |
| `raw=[controller pos=...]` 但 `poseAvailable=false` | 数据到了但坐标转换失败 | 记录下来，回来改 `IPointerSource.kt` |
| `raw=[...]` 且 `poseAvailable=true` | 射线链路通 | 可以开始测左右手射线 |

### 时间分配

| 时间 | 做什么 | 过关标准 |
|---|---|---|
| 0–15 min | 连线、授权、装包、冷启动 | `adb devices` 显示 device；从头显能打开 Demo |
| 15–35 min | 坐着跑完整两轮 | 第一轮点星；第二轮不点星也结算；重玩后全归零；左右手各试一次射线 |
| 35–60 min | 测模拟器替代不了的体验 | 正前方文字不用探身就能读；左右星不用扭头；球体变化不刺眼、音效不吓人 |
| 60–90 min | 只修黑屏/点不了开始/结算卡死/UI 看不清 | 改完重打包冷启动复测；修不稳就退回已验证版本 |
| 90–120 min | 停止改动，录屏留证据 | 录一条「开始→点星→结算→重玩」；存日志、APK 版本、头显系统版本、未解决问题 |

**最重要的取舍：第一次成功跑完就先录一条。** 别等「全部修完」。
前 30 分钟主流程没跑起来 → 切最小包排查；主流程能跑 → 剩余时间优先验证坐姿舒适度和重玩，
不要现场加玩法。

## 六、踩过的坑（别再踩）

1. **`SpatialView` 用视图归一化坐标，不是世界米制。** 原点在视图几何中心，
   量级与视图尺寸同阶（官方样例用 0.3 / 0.38）。把球放在 `z=-1.2` 会被整层裁掉，
   画面只剩 HUD。
2. **Stage（Full Space）里 2D Compose 不会自动显示。** 必须按官方 stage 模板，
   把 `AttachmentPanel` 生成的实体 `content.addEntity()` 挂进 3D 场景。
3. **别在 tracking 监听器里长期持有场景 Entity 引用。** 场景重建后引用失效，
   native 层会刷 `Entity ... invalid at nativeConvertPositionFrom`。
   正确做法：监听器只存原始世界坐标，坐标转换放到使用点做。
4. **空间音频的 assets 通道在模拟器上拿不到 fd**（`INVALID_ARGS / Illegal file type`），
   要退回 file 通道：素材拷到 cacheDir，由应用进程 open 出 fd 再交给服务。
5. **空间音频采样率必须是 16kHz 的整数倍**（用 48kHz）。44.1kHz 会被空间运行时拒掉。
6. **PICO 的 `Switch` 组件不接收空间射线 tap。** 换成普通可点按钮。
7. **`SpatialView(attachments=...)` 在 Emulator 6.3.0 上不渲染**，HUD 改用普通 Compose 覆盖层。
8. **模拟器截屏是 VST 摄像头视角，不渲染虚拟层** —— 看到「只有房间」不代表 HUD 没渲染，
   用 `pico-cli interact query` 查控件。

## 七、待办

- [ ] Godot/OpenXR 版导出 APK，在 PICO 模拟器上验证 OpenXR 链路
- [ ] Godot 版导出 Quest 3 包（换 Meta XR runtime，导出配置只改 vendor）
- [ ] 真机手柄射线验证（现场）
- [ ] PR #1（`hhhh124hhhh`）**建议不合并**：它把项目换成了另一个游戏「清空 · MR」，
      删掉了 `BreathGameState.kt` 和它的测试，作者自己写了「运行时未验证」。
      其中可取的部分已单独移植进来：`aimPose` 射线、`SpatialAudioBus`、Windows 脚本。

## 八、Git 说明

- 主分支 `main`，远端 `https://github.com/cpufreestyle/breath-planet`
- 仓库 **PUBLIC**，MIT 许可（大赛「开源可二次开发」加分项）
- APK 不在 git 里（各 30MB+，超 GitHub 限制），在 `device-test/` 本地目录
