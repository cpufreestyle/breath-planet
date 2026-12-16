# 猫岛 · 清空 · MR（breath-planet）

> **PICO Space Program 2026 · PICO Spatial 空间应用赛道**
> 本仓库以**两部作品并列参赛**（官方允许一队多作品，各自独立评审）：**①《猫岛》**（主打，`contributions/gods-meditation/`）、**②《清空 · MR》**（`space-pro/`，已提交 + Vibe Lab V0.4.1 在架）。以下先《猫岛》，后《清空 · MR》存档段。

> 你以"上帝视角"进入一座建筑、挑一间房间坐下——眼前的 MR 透视逐渐合拢成带环境声的沉浸世界。
> 默认落在一座完整的**猫岛**上：把它锚定在你房间的桌面或地板上，单手掌心摊开蓄满、下按释放
> （手柄走"如来神掌"），捏合就能搬起建筑与居民、双手拉开缩放；沿海面木栈桥渡过去，才是幻想乐园。

| | |
|---|---|
| 赛道 | **PICO Spatial 空间应用**（Kotlin + PICO Spatial SDK 6.3.4；Three.js 空间内容） |
| 参赛工程 | `contributions/gods-meditation/android`（App 名"猫岛"，包 `site.nieao.meditation`） |
| 构建 | `cd contributions/gods-meditation/android && JAVA_HOME="<jdk17>" ./gradlew :vr:assembleDebug`（已验证 BUILD SUCCESSFUL，产物 `vr/build/outputs/apk/debug/vr-debug.apk` 68.9MB） |
| 版本 | 0.6.15（合并队友 v0.6.15：首进免确认页 + 大改 assets/js；含自定义猫岛空间图标 + gradlew LF 修复；`assembleRelease` 本地实测通过 59M） |
| 提交材料 | [`docs/SUBMISSION-CHECKLIST.md`](docs/SUBMISSION-CHECKLIST.md) · 评分对照 [`docs/SCORING-CRITERIA.md`](docs/SCORING-CRITERIA.md) |
| 许可 | MIT |

> **迭代说明**：《猫岛》（原《上帝的冥想 / Cat Island》）基于既有 Three.js / WebXR 网页原作、并内嵌"原作"乐园，赛期内完成空间化升级（原生 Spatial 容器 / 平面锚定 / 裸手蓄力与抓取 / Worker 分帧加载 / 空间音频）。完整措辞见提交清单 §三。
> **待办**：镜像仓 `breath-planet-meditation` 未建、`assembleRelease` 未跑、真机截图/海报/详情图全缺（依赖 12/18 真机）、compileSdk 36 云端兼容性未验。

---

## 《清空 · MR》（参赛第二作品，已提交）

> 本作（`space-pro/`，Kotlin + Spatial SDK，遗物装箱 MR 叙事）**已作为第二作品提交**（官网 submissionCount=1 那条即它，Vibe Lab V0.4.1 在架）。以下为它的技术文档。

# 清空 · MR（breath-planet）


> **PICO Space Program 2026 · PICO Spatial 空间应用赛道**
> 一个人在四十七年前走了，留下一间屋子。你站在自己家的客厅里，
> 面前浮着他住过的那间旧房间——墙是半透明的，你家的真房间就在墙后透进来。
> 注视拿起他的三十二件遗物，分进四只箱子：**留下 / 捐赠 / 回收 / 丢弃**。
> 每放进去一件，屋子就暗一分。三十二件放完，灯全灭。

| | |
|---|---|
| 赛道 | **PICO Spatial 空间应用**（Kotlin + PICO Spatial SDK 6.3.4） |
| 真机包 | [Release v0.3.0-floor-anchor](https://github.com/hhhh124hhhh/breath-planet/releases)  —— 暂存原 fork，迁移待办 |
| 构建 | `cd space-pro && JAVA_HOME="..." ./gradlew assembleDebug -q` |
| 许可 | MIT |

## 工程目录

| 目录 | 目标设备 | 构建入口 |
|---|---|---|
| `space-pro/` | PICO Space Pro（OS 6） | Gradle，原生空间应用 |
| `openxr/` | PICO 4、Quest 3 | Godot，同一套玩法、两个 APK 预设，见 [安装与构建](docs/PICO4.md) |

> **迭代说明**：《清空》原为网页版 2D 作品，赛期内完成空间化升级（原生空间应用 /
> 三态容器 / 壳体透光 / 地面锚定 / 性能优化 88%）。详见
> [`docs/SUBMISSION-CHECKLIST.md`](docs/SUBMISSION-CHECKLIST.md) §三。

比赛用 demo 范围（有意砍掉）：双手 IK、走动（玩家钉在房间原点）、40 件全量（用 32 件）。手账叙事以**遗物手账体积窗**的形式保留（见下）。

## 「在现实房间里放进去一间别人的房间」

这是本作品的核心命题，也是「为什么必须是 MR 而不是纯 VR」的答案。实现分两步，缺一不可。

### 第一步：让真房间透进来（材质改造）

房间 GLB 的墙 / 天花板 / 门窗框原本全是 `OPAQUE`，
真机上真实房间只能从三扇小窗看进来，其余全被挡——那和纯 VR 没区别，"为什么必须是 MR"
这个问题会被评委当场问住。

**改造方式（纯材质，不动资产）**：把壳体节点的材质改成 `BlendingMode.TRANSPARENT` + 可调
`opacity`，真房间就从墙后透进来；零厚度的窗外景片与墙上的平面挂画直接隐藏（墙透明后它们
若还在，就是"悬在真实房间里的画"，而这扇旧窗户本该通向的是你家真房间）。地板 / 地毯 /
墙上的小摆件保持原样。三片延伸至地板以下的烘焙光束始终隐藏，改用随房间锚定的浅暖色窗边灯，
在室内表面形成渐弱的局部光照。

### 第二步：让房间落在你的真实地板上（地面锚定）

墙透了之后，房间如果还钉在世界原点（`ROOM_POSITION = (0,0,0)`），那它还是"贴在脸上"
的盒子，不是"放在你家地板上"的屋子。所以接入 PICO 的语义平面感知：

```
PlaneTrackingManager.start() + subscribeAnchorUpdate
  → 取朝上（HORIZONTAL_UPWARD）且语义为 FLOOR / UNKNOWN 的最大平面
  → 用它的中心高度把房间落到玩家真实地板上
```

遗物与四只分类箱是房间的子节点，跟着一起落位。房间朝向保持不变（桌面墙在正前方，
硬转会让人找不到方位）。

> 空间感知**仅真机可用**（官方样例注明），模拟器上安静降级：房间留在原点，不崩不卡。
> 需要 `com.picovr.permission.SPATIAL_DATA` 权限（见 `AndroidManifest.xml`）。

| 文件 | 作用 |
|---|---|
| `game/RoomShell.kt` | 透光逻辑：材质改写、隐藏平面装饰、实时调参 |
| `game/RoomShellNodes.kt` | 节点分组，**由脚本生成勿手改** |
| `scripts/glb_shell_groups.py` | 从 `room.glb` 推导分组（`--write` 生成 / `--check` 校验） |
| `game/RoomAnchor.kt` | 地面锚定：语义平面扫描 → 房间落到真实地板 |

**真机上实时调参**（不用重打包——真机窗口只有 7 天，现场调比重编译值钱）：

```bash
# 墙透明度
adb shell am broadcast -a com.spatialfab.app.SHELL --ef alpha 0.2   # 0..1，1=全不透明
adb shell am broadcast -a com.spatialfab.app.SHELL --ez restore true # 恢复不透明做 A/B 对照

# 地面锚定
adb shell am broadcast -a com.spatialfab.app.ANCHOR                 # 打印扫描状态
adb shell am broadcast -a com.spatialfab.app.ANCHOR --ez rescan true # 重启平面扫描
adb shell am broadcast -a com.spatialfab.app.ANCHOR --ez reset true  # 放回原点做 A/B 对照
```

**启动参数**：`--ef breath_shell_alpha 0.2` 覆盖默认透明度（默认 0.28）。

**现场取证**：`adb logcat | grep BREATH_` 看 `SHELL_APPLIED nodes=44 materials=36 hidden=8 alpha=0.28`；
节点数明显少于 44 说明 GLB 结构变了或房间没挂上。锚定看 `ANCHOR_FLOOR` / `ANCHOR_APPLIED`，
失败看 `ANCHOR_FAILED`。

## 三态容器（对应官方「多窗口是基本要求」）

| 容器 | 内容 | 入口 |
|---|---|---|
| `WindowContainer`（planar） | HUD：开始 / 静音 / 瞄准盘 / 结算 | `--ez breath_auto_stage false` |
| `WindowContainer(form = Form.Volumetric)` | **遗物手账**：32 件遗物逐条列出，已装箱的显示去向（留下 / 捐赠 / 回收 / 丢弃），四箱计数实时同步 | 平面 HUD「▣ 遗物手账」按钮 |
| `Stage`（Full Space） | 3D 房间 + 32 件遗物 + 四箱，HUD 默认停在「开始」 | 无参数冷启动、平面 HUD「打开空间舞台」或 `STAGE` 广播 |

三棵树共享进程级单例 `BreathApp`；时钟只在 Stage 里推进，手账只读不 tick——避免多窗口各自跑一份导致「世界时间翻倍」。手账是独立 Activity，模拟器上 Stage 3D 帧冻结时它**照常打开、照常刷新**（HUD 的装箱进度会实时反映到手账里）。

## 构建（Windows）

需要 JDK 17 与 Android SDK（Platform 35）。`JAVA_HOME` 必须显式指定，否则 Kotlin 编译报 `IllegalArgumentException`。

```bash
cd space-pro
JAVA_HOME="C:\Program Files\Microsoft\jdk-17.0.18.8-hotspot" ./gradlew assembleDebug -q
```

产物：`space-pro/app/build/outputs/apk/debug/app-debug.apk`（arm64-v8a）。
Release 里已上传可直接安装的包：[v0.3.0-floor-anchor](https://github.com/hhhh124hhhh/breath-planet/releases/tag/v0.3.0-floor-anchor)。

> 该 Release 目前仍在原开发 fork 上，迁移到本仓库后此处链接会更新。

## 启动与自动验收

模拟器必须经 `scripts/emulator-win.ps1` 启动（本机无注册表 Vulkan ICD，直接拉起 `emulator.exe` 会在一分钟内自杀；脚本从 DriverStore 取真 ICD 挂给模拟器进程）：

```powershell
powershell -ExecutionPolicy Bypass -File scripts/emulator-win.ps1 -Avd Pico
# Windows 本机 AVD 实际名是 Pico（picoAvdConfig/avd/Pico_avd）；
# M0 报告里的 BreathPlanet_AVD 是 macOS 那台机器的名字，Windows 上不存在，
# 用错名字会弹「The data folder for Android Virtual Device ... was not found」。
adb install -r space-pro/app/build/outputs/apk/debug/app-debug.apk
adb shell am start -n com.spatialfab.app/.platform.LaunchActivity --ez breath_auto_stage true --ez breath_auto_round true
```

- 不传参数时直接进入全沉浸 Stage，空间 HUD 停在「开始」。传 `--ez breath_auto_stage false` 可退回平面 HUD；遗物手账体积窗只从平面 HUD 打开。
- `breath_auto_round`：等房间模型挂载完成后自动跑完整一轮（每 1.5 秒确认一次），日志链 `SORT_START → ITEM_PICKED/ITEM_SORTED ×N → SORT_END`。

真机操作：点「开始」后，看向遗物，高亮时用拇指和食指捏合再松开；看向箱子，再捏合即可装箱。应用不绘制瞄准射线。平面 HUD 保留「开始 / 再来一轮 / 静音」和底部测试入口。

碰到床、桌等虚拟家具时，手柄短振，裸手则用短音和 HUD 提示；应用不会阻挡真实手或系统手模型。手里的遗物会停在家具表面。用裸手拿起后，再捏住并移动遗物；可放置时，承托面上会显示淡金色落点轮廓，松手即可放下。也可以点空间 HUD 的「就地放下」。放下的遗物可在原处重新拿起，不计入装箱进度；看向箱子短捏合仍可装箱。

### 模拟器上怎么"玩"

模拟器没有 pico-cli，`adb input tap` 注入的 2D 触摸进不了空间浮动面板（面板输入只走空间运行时的射线管线），所以点击类操作用广播遥控代替——每条命令等同一次点击：

```bash
adb shell am broadcast -a com.spatialfab.app.STAGE   # 打开 3D 舞台（老房间）
# 等日志 ITEM_LISTED count=32（房间 GLB 解析 ~20s）
adb shell am broadcast -a com.spatialfab.app.START   # 开始一轮
adb shell am broadcast -a com.spatialfab.app.STEP    # 拿起一件 / 再发一条 = 装箱一件
adb shell am broadcast -a com.spatialfab.app.MUTE    # 切静音
adb shell am broadcast -a com.spatialfab.app.ALBUM   # 打开遗物手账体积窗（多窗口）
```

`STEP` 交替执行「拿起 → 装箱」，日志为 `ITEM_PICKED/ITEM_SORTED source=remote_step`；真机正常操作不需要广播。

**虚拟头显（推荐）**——AIM/TAP/SCAN 三个广播通过 rayCast 模拟「转头 + 捏合」（`source=ray`）；真机手势使用系统注视点选事件（`source=spatial_tap`）：

```bash
adb shell am broadcast -a com.spatialfab.app.SCAN                    # logcat 打印 AIM_SCAN 全部方位角
adb shell am broadcast -a com.spatialfab.app.AIM --ef yaw -49.9 --ef pitch -51.8   # 注视（度）
adb shell am broadcast -a com.spatialfab.app.TAP                     # 拿起 / 对着箱子 = 装箱
adb shell am broadcast -a com.spatialfab.app.LIGHT --ef boost 2.5    # 灯光整体调亮 2.5 倍（真机）
```

灯光也可走启动参数 `am start ... --ef breath_light 2.5`：房间就绪后把太阳、两盏屋灯、环境光整体乘倍，首帧即生效——模拟器画面冻结在首帧，所以只有启动参数里的灯光能被看到（对比截图 `docs/evidence/win-light-boost-2.5.png`）；`LIGHT` 广播则供真机运行时调光。

**HUD 瞄准盘（鼠标可玩，推荐）**：HUD 卡片底部有四个方向按钮（左转 / 抬头 / 低头 / 右转，每次 ±5°）和一条「确认：拿起 / 装箱」大按钮。方向按钮驱动 `VirtualAim` 虚拟视线增量转动，确认条对 VirtualAim 射线做真实 rayCast——与广播 AIM/TAP 走同一条拾取链路，场景未就绪时自动退回逐件拾取。模拟器里手柄射线不可见时，这是唯一用鼠标就能玩完整轮的路径。

流程：`SCAN` 取每件遗物/箱子的 yaw/pitch → `AIM` 瞄准 → `TAP` 触发射线。空手 TAP 遗物=拿起，手里有货 TAP 箱子=装箱；TAP 空处会记 `INPUT_ANOMALY`。

**已知模拟器限制（诚实记录）**：模拟器上 3D 画面自房间加载完成后的第一帧起就不再更新——拾取、装箱、auto_round 全流程逻辑正常跑完（`auto_round` 95 秒整理 32 件的日志与 HUD 均正常），但屏幕上的物件不会消失/移动；HUD 是独立 Compose 窗口所以正常刷新，交互与音频全通。已验证 update 回调存活时渲染同样冻结；真机不受影响（真机走正常 XR 合成）。

根因（2026-12-03 定位）：这台机器没有模拟器可用的硬件 Vulkan——联想 OEM NVIDIA 驱动（621.14）的着色编译器 `nvgpucomp64.dll` 被模拟器 gfxstream 调用时 `0xc0000409` 自杀（`-gpu host`、`-gpu angle_indirect`、`-gpu angle_indirect -feature -VulkanNativeSwapchain` 三种配置全部复现；`vulkaninfo` 独立枚举正常，说明驱动 Vulkan 本体没坏，坏的只是被模拟器调用的编译器路径；崩溃全部是用户态进程死，不涉及内核）。Intel iGPU 与包内 Lavapipe 能让空间运行时 SPR 正常启动，但帧提交停摆（`SPR-Backend: blitTexture: empty external image`，首帧后不再送帧）。对局中段证据：HUD 计数已到 16/32、手里拿着老虎钳，桌面遗物仍原位未动（`docs/evidence/win-freeze-16of32.png`）。注册表注册 ICD 与 `VK_DRIVER_FILES` 环境变量等价（同一加载器同一 DLL），不改变结果。唯一出路是更换驱动编译器版本（联想官网 83F4 的 592.01 旧版包，或 NVIDIA 下一版驱动），应用侧无法修复。因此模拟器录屏只能体现 HUD 与逻辑链路，画面变化需在真机上确认。

## 已跑通的实证链（Windows 模拟器，2026-12-03）

最终轮自动验收日志 `docs/evidence/win-sort-run3.log`：

```
STAGE_OPEN allowed
SPATIAL_AUDIO ready=true sources=4 via=file      ← 空间音频 4 个源挂载成功
XR_READY spatial=true sceneAttached=true
MODEL_LOADED path=models/room.glb elapsedMs=18742 ← 22.4MB 房间 GLB，模拟器解析 ~19s
MODEL_LOADED crystal_0/1/2.glb                    ← 3 件水晶遗物
ITEM_LISTED count=29 → count=32                   ← 29 个 item:* 节点 + 3 水晶，0 缺失
SORT_START total=32
ITEM_PICKED / ITEM_SORTED ×32（箱子按 留下→捐赠→回收→丢弃 轮转）
SORT_END sorted=32/32 elapsedSec=96               ← 墙钟 98s，全部装箱，进入灯光收尾
```

截图：`docs/evidence/13-sort-mid.png`（回合中）、`14-sort-ended.png`（结算，四箱 8/8/8/8）。

## 音频

素材由 `scripts/gen_audio_assets.py` 纯 Python 合成（16bit/48kHz/单声道 WAV，采样率不是 16kHz 整数倍会被空间运行时判非法）：`item_pick / item_sort / round_start / round_end / breath_pad`。

模拟器这版 runtime 的 `FROM_ASSETS` 通道取不到 fd，`SpatialAudioBus` 失败后回退 `load(name, uri, context)`：拷到 cacheDir 由应用进程 open fd 交给服务。日志 `BREATH_SPATIAL_AUDIO ... via=file`。

## 测试

```bash
cd space-pro && JAVA_HOME="..." ./gradlew :app:testDebugUnitTest
```

**26 个单测**（`SortGameTest` 9 + `RoomShellTest` 6 + `RoomAnchorTest` 7 + `AudioBusTest` 4）：

- 回合状态机 9 个：回合重置、拿起/装箱轮转、持物不可再拿、已装箱不可重拿、32 件收尾、结束拒绝、静音跨轮保留、计时门控、落箱动画消费。
- 壳体分组 6 个：分组互斥、地板/玻璃保持不透明、遗物家具不被波及、alpha 钳制。
- 地面判定 7 个：朝上地板可用、语义未知但朝上可用、天花板不可用、朝下不可用、桌面不可用、墙面不可用、朝向未知不可用。
- 空间音频 4 个：通道回退、48kHz 采样率校验、资源释放。

## 交接

换机器或换人继续做，看 **[docs/HANDOVER.md](docs/HANDOVER.md)**：
当前状态（已验证 / 未验证）、Windows 环境与构建、模拟器两个大坑、
现场两小时测试流程、8 条踩坑记录、待办清单。

## 可复用模块

| 模块 | 位置 | 说明 |
|---|---|---|
| 回合状态机 | `space-pro/app/src/main/java/com/spatialfab/app/game/SortGame.kt` | 纯函数，无 Android 依赖 |
| 遗物/箱子场景 | `space-pro/app/src/main/java/com/spatialfab/app/game/SortScene.kt` | room.glb 挂载 + 遗物拾取 + 四箱 + 灯光收尾 |
| 空间音频 | `space-pro/app/src/main/java/com/spatialfab/app/game/SpatialAudioBus.kt` | `AudioResource` + `Entity.playAudio`，FROM_ASSETS 失败回退 cacheDir |
| 音频素材生成 | `scripts/gen_audio_assets.py` | 纯 Python 合成 wav |
| 排查日志 | `space-pro/app/src/main/java/com/spatialfab/app/game/EventLog.kt` | `BREATH_*` 事件 |
| 模拟器启动 | `scripts/emulator-win.ps1` | Vulkan ICD 修复 + 免注册表启动 |

## 真机部署（PICO Space Pro · PICO OS 6）

**本节的原生包只支持 Space Pro（OS 6）**，使用 PICO Spatial SDK（Kotlin），`minSdk 35`。
普通 PICO 4 请用 [独立 OpenXR 兼容候选包](docs/PICO4.md)，不要安装这里的原生包。

| 步骤 | 说明 |
|---|---|
| 安装 | `adb install -r app-debug.apk`，或头显内下载 ⚠️ 需允许未知来源 |
| **首次启动** | 允许手部追踪以取得手部位姿；点「开始」后允许眼动追踪以启用注视高亮 |
| 一键自动验收 | `am start -n com.spatialfab.app/.platform.LaunchActivity --ez breath_auto_stage true --ez breath_auto_round true` |

### 自动一轮有两条入口（保命线）

planar 容器的 `HomePage` 一份、Stage 容器内的 `BreathSpace` 一份，共用进程级闸门
`AutoRoundGate`，只有先到的那份执行。**即使真机 Full Space 下平面窗整层不加载、HUD 全黑，
只要 3D 舞台起来就能自动跑完一轮并录屏**（已验证：`SORT_END sorted=32/32 elapsedSec=98`）。

### 上手先看两条日志

```bash
adb logcat -v threadtime | grep BREATH_
```

| 日志 | 判读 |
|---|---|
| `HUD_MOUNT id=breath_hud state=attached` | HUD 实体已挂进 3D 场景；`state=missing` 说明 AttachmentPanel 没生成实体，HUD 会是黑的 → 直接走自动模式 |
| `XR_READY ... raw=[none]` | 手柄/手势数据没到，查配对电量；`raw` 有值但 `poseAvailable=false` 是坐标转换失败；`poseAvailable=true` 射线通 |

完整现场验收表见 [`docs/DEVICE-CHECKLIST.md`](docs/DEVICE-CHECKLIST.md)。

## 加载性能（房间 GLB）

`room.glb` 原来 **22.3MB / 510,162 三角面**，模拟器上加载要 **91.7 秒**——
其中 499,864 面属于一个巨型 mesh（柜内静物 `item:wooden-box` / `item:cloth-tiger`，
玩家不交互、不在 32 件清单里），而真正能交互的 29 件遗物合计只有约 6,800 面。

| | 优化前 | 优化后 |
|---|---|---|
| 文件大小 | 22.3 MB | **8.2 MB** |
| 三角面 | 510,162 | **60,284**（降 88.2%） |
| room.glb 加载 | 91.7 s | **20.7 s** |
| 到全部就位（含三颗水晶） | ≈107 s（串行） | **≈20 s**（并行） |

两个手段：

- **减面**（`scripts/glb_optimize.py`）：只对 >50k 面的 mesh 做 COLLAPSE，
  不 join、不改名、不动层级——代码靠 `item:<name>` 节点名找遗物，必须保住。
  校验 31 个 `item:` 节点全部保留，`ITEM_LISTED count=32` 照常。
- **并行解码**（`BreathSpace`）：房间与三颗水晶同时在 IO 线程解，总耗时≈最慢的一个。

顺带修了一个隐蔽问题：原 `room.glb` 的 JSON chunk 用 `0x00` 填充，
而 GLB 规范要求 `0x20` 空格，导致 Blender / glTF 工具直接报
`Bad glTF: json error: Extra data` 而无法处理（PICO SDK 宽容所以一直没暴露）。
`scripts/fix_glb_padding.py` 修掉了。

> 模拟器是 x86 模拟 + 软件渲染，真机（3nm 骁龙至尊）应显著更快，实测待补。

## 已知问题 / 未验证（如实记录）

1. **真机手柄/手势射线路径（`RayPointerSource`）已实现但未在真机验证**——模拟器没有位姿源，自动化全靠固定锚点。
2. **壳体透光与地面锚定的视觉效果尚未在真机确认**——模拟器 3D 渲染冻结（见下），只能证明逻辑生效（`SHELL_APPLIED nodes=44` / `ANCHOR_STATE state=STARTED`）。真机上需确认：墙是否真的半透明、透过墙能否看到真房间、房间是否落在真实地板上、alpha 定档（0.15~0.35 现场用广播调）。已写入 `docs/DEVICE-CHECKLIST.md`。
3. **模拟器渲染帧率突发+长停顿**（SPACE_TICK 实测 1500 帧/88s ≈ 17fps 平均），画面有顿挫；真机硬件更强会好于模拟器。
4. update 回调是突发模式，dt 一度按 100ms/帧截断导致用时严重缩水（显示 14s、实际 ~100s）；已改为纯真实时钟不设上限，最终轮 elapsedSec=96 vs 墙钟 98s。
5. 房间 GLB 里不是所有小物件都挂在 `item:*` 命名节点下（如木盒、布老虎），当前 29+3 件可拾；不能走动，钉在房间原点。
6. 房间解析要 ~25 秒（模拟器 CPU），HUD 有「加载中」提示，回合开始有 0 件门槛兜底。
7. **模拟器 `adb shell screencap` 抓的是 VST 摄像头视角，不渲染虚拟层**——截图里看不到 3D 内容与 HUD 本该叠加的层。因此**不能拿截图变化与否判断 3D 是否渲染**（本项目曾误用此法得出冻帧结论，已更正）。判断渲染请看 `pico-cli interact query` 或模拟器 Test Server 的 UI 通道。
8. **演示视频必须用真机素材**——模拟器录不出墙透光与地面锚定的效果，而这两点正是「MR 而非 VR」的唯一视觉证据。录制方案见 [`docs/VIDEO-SCRIPT.md`](docs/VIDEO-SCRIPT.md)。

## 参赛与提交

**赛道**：PICO Spatial 空间应用（Kotlin + PICO Spatial SDK 6.3.4）

| 项 | 内容 |
|---|---|
| 仓库 | `https://github.com/cpufreestyle/breath-planet`（PUBLIC，MIT） |
| 真机包 | [Releases](https://github.com/hhhh124hhhh/breath-planet/releases) — `v0.3.0-floor-anchor`  —— 暂存原 fork，迁移待办 |
| 提交材料清单 | [`docs/SUBMISSION-CHECKLIST.md`](docs/SUBMISSION-CHECKLIST.md) |
| 演示视频脚本 | [`docs/VIDEO-SCRIPT.md`](docs/VIDEO-SCRIPT.md)（90 秒分镜，可直接照拍） |
| 真机预约 | [`docs/DEVICE-BOOKING.md`](docs/DEVICE-BOOKING.md) |
| 真机验收表 | [`docs/DEVICE-CHECKLIST.md`](docs/DEVICE-CHECKLIST.md) |

**迭代说明（提交表单必填）**：《清空》原为网页版 2D 作品，赛期内完成空间化升级——
原生空间应用（Compose 多窗口 + ECS 3D）／三态容器／壳体材质透光（44 节点）／
地面锚定（PlaneAnchor）／GLB 减面 88.2%。完整措辞见提交清单 §三。

## 许可

MIT（见 `LICENSE`）。

## 交接

换机器或换人继续做，看 **[docs/HANDOVER.md](docs/HANDOVER.md)**：当前状态（已验证 / 未验证）、
Windows 环境与构建、模拟器两个大坑、现场两小时测试流程、踩坑记录、待办清单。

工程同步关系：`space-pro/` 目录是 Vibe Lab 云端打包用的工程，另有独立镜像仓库
[cpufreestyle/breath-planet-spatial](https://github.com/cpufreestyle/breath-planet-spatial)
（工程根目录即仓库根目录，满足 Vibe Lab 要求）。更新镜像时以 `space-pro/` 为导出根：

```bash
git subtree split --prefix=space-pro -b split-space-pro
git push -f https://github.com/cpufreestyle/breath-planet-spatial.git split-space-pro:main
```

旧 `--prefix=app` 配方对应搬迁前的目录，已作废；发布前先核对镜像分支，不直接强推。
