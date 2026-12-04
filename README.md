# 清空 · MR（breath-planet）

把《清空》的核心玩法搬进 PICO MR 的垂直切片：注视遗物 → 拿起 → 放入 **留下 / 捐赠 / 回收 / 丢弃** 四只箱子 → 32 件全部装箱 → 灯光变暗收尾。

比赛用 demo 范围（有意砍掉）：双手 IK、走动（玩家钉在房间原点）、40 件全量（用 32 件）。手账叙事以**遗物手账体积窗**的形式保留（见下）。

## 「在现实房间里放进去一间别人的房间」

房间 GLB 的墙 / 天花板 / 门窗框原本全是 `OPAQUE`（147 个材质里只有窗玻璃是半透明），
真机上真实房间只能从三扇小窗看进来，其余全被挡——那和纯 VR 没区别，"为什么必须是 MR"
这个问题会被评委当场问住。

**改造方式（纯材质，不动资产）**：把壳体节点的材质改成 `BlendingMode.TRANSPARENT` + 可调
`opacity`，真房间就从墙后透进来；零厚度的窗外景片与墙上的平面挂画直接隐藏（墙透明后它们
若还在，就是"悬在真实房间里的画"，而这扇旧窗户本该通向的是你家真房间）。地板 / 地毯 /
窗玻璃 / 墙上的小摆件保持不透明——房间要有实体感，遗物要有立足处。

| 文件 | 作用 |
|---|---|
| `game/RoomShell.kt` | 透光逻辑：材质改写、隐藏平面装饰、实时调参 |
| `game/RoomShellNodes.kt` | 节点分组，**由脚本生成勿手改** |
| `scripts/glb_shell_groups.py` | 从 `room.glb` 推导分组（`--write` 生成 / `--check` 校验） |

**真机上实时调透明度**（不用重打包）：

```bash
adb shell am broadcast -a com.spatialfab.app.SHELL --ef alpha 0.2   # 0..1，1=全不透明
adb shell am broadcast -a com.spatialfab.app.SHELL --ez restore true # 恢复不透明做 A/B 对照
```

**启动参数**：`--ef breath_shell_alpha 0.2` 覆盖默认透明度（默认 0.28）。

**现场取证**：`adb logcat | grep BREATH_` 看 `SHELL_APPLIED nodes=44 materials=36 hidden=8 alpha=0.28`；
节点数明显少于 44 说明 GLB 结构变了或房间没挂上。

## 三态容器（对应官方「多窗口是基本要求」）

| 容器 | 内容 | 入口 |
|---|---|---|
| `DefaultWindowContainer`（planar） | HUD：开始 / 静音 / 瞄准盘 / 结算 | 应用启动 |
| `WindowContainer(form = Form.Volumetric)` | **遗物手账**：32 件遗物逐条列出，已装箱的显示去向（留下 / 捐赠 / 回收 / 丢弃），四箱计数实时同步 | HUD「▣ 遗物手账」按钮，或 `am broadcast -a com.spatialfab.app.ALBUM` |
| `Stage`（Full Space） | 3D 房间 + 32 件遗物 + 四箱，装箱玩法 | HUD「打开空间舞台」或 `STAGE` 广播 |

三棵树共享进程级单例 `BreathApp`；时钟只在 Stage 里推进，手账只读不 tick——避免多窗口各自跑一份导致「世界时间翻倍」。手账是独立 Activity，模拟器上 Stage 3D 帧冻结时它**照常打开、照常刷新**（HUD 的装箱进度会实时反映到手账里）。

## 构建（Windows）

需要 JDK 17 与 Android SDK（Platform 35）。`JAVA_HOME` 必须显式指定，否则 Kotlin 编译报 `IllegalArgumentException`。

```bash
cd app
JAVA_HOME="C:\Program Files\Microsoft\jdk-17.0.18.8-hotspot" ./gradlew assembleDebug -q
```

产物：`app/app/build/outputs/apk/debug/app-debug.apk`（约 53MB，arm64-v8a）。

## 启动与自动验收

模拟器必须经 `scripts/emulator-win.ps1` 启动（本机无注册表 Vulkan ICD，直接拉起 `emulator.exe` 会在一分钟内自杀；脚本从 DriverStore 取真 ICD 挂给模拟器进程）：

```powershell
powershell -ExecutionPolicy Bypass -File scripts/emulator-win.ps1 -Avd Pico
# Windows 本机 AVD 实际名是 Pico（picoAvdConfig/avd/Pico_avd）；
# M0 报告里的 BreathPlanet_AVD 是 macOS 那台机器的名字，Windows 上不存在，
# 用错名字会弹「The data folder for Android Virtual Device ... was not found」。
adb install -r app/app/build/outputs/apk/debug/app-debug.apk
adb shell am start -n com.spatialfab.app/.platform.LaunchActivity --ez breath_auto_stage true --ez breath_auto_round true
```

- `breath_auto_stage`：直接打开空间舞台（老房间 3D）。
- `breath_auto_round`：等房间模型挂载完成后自动跑完整一轮（每 1.5 秒确认一次），日志链 `SORT_START → ITEM_PICKED/ITEM_SORTED ×N → SORT_END`。

真机/手动操作：眼手射线点遗物拿起，点箱子装箱；planar HUD 有「开始 / 再来一轮 / 静音」，底部「测试入口」点击 = 拿起/装箱。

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

`STEP` 交替执行「拿起 → 装箱」，日志 `ITEM_PICKED/ITEM_SORTED source=remote_step`；真机上有手柄射线，直接注视点选即可，不需要广播。

**虚拟头显（推荐）**——AIM/TAP/SCAN 三个广播模拟"转头 + 捏合"，与真机走同一条 rayCast 链路（`source=ray`）：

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
cd app && JAVA_HOME="..." ./gradlew :app:testDebugUnitTest
```

9 个单测：回合重置、拿起/装箱轮转、持物不可再拿、已装箱不可重拿、32 件收尾、结束拒绝、静音跨轮保留、计时门控、落箱动画消费。

## 可复用模块

| 模块 | 位置 | 说明 |
|---|---|---|
| 回合状态机 | `app/app/src/main/java/com/spatialfab/app/game/SortGame.kt` | 纯函数，无 Android 依赖 |
| 遗物/箱子场景 | `app/app/src/main/java/com/spatialfab/app/game/SortScene.kt` | room.glb 挂载 + 遗物拾取 + 四箱 + 灯光收尾 |
| 空间音频 | `app/app/src/main/java/com/spatialfab/app/game/SpatialAudioBus.kt` | `AudioResource` + `Entity.playAudio`，FROM_ASSETS 失败回退 cacheDir |
| 音频素材生成 | `scripts/gen_audio_assets.py` | 纯 Python 合成 wav |
| 排查日志 | `app/app/src/main/java/com/spatialfab/app/game/EventLog.kt` | `BREATH_*` 事件 |
| 模拟器启动 | `scripts/emulator-win.ps1` | Vulkan ICD 修复 + 免注册表启动 |

## 真机部署（PICO Space Pro · PICO OS 6）

**只支持 Space Pro（OS 6）**。本项目用 PICO Spatial SDK（Kotlin），`minSdk 35`，
在 PICO 4 Ultra（OS 5）上装不上。

| 步骤 | 说明 |
|---|---|
| 安装 | `adb install -r app-debug.apk`，或头显内下载 ⚠️ 需允许未知来源 |
| **首次启动** | 会弹**手部追踪**授权，**必须允许**——否则射线拿不到位姿、无法拾取 |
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
| 文件大小 | 22.3 MB | **8.6 MB** |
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
2. **模拟器无透视源**，背景恒黑；真机上透视可用时房间会叠加在真实环境上。
3. **模拟器渲染帧率突发+长停顿**（SPACE_TICK 实测 1500 帧/88s ≈ 17fps 平均），画面有顿挫；真机硬件更强会好于模拟器。
4. update 回调是突发模式，dt 一度按 100ms/帧截断导致用时严重缩水（显示 14s、实际 ~100s）；已改为纯真实时钟不设上限，最终轮 elapsedSec=96 vs 墙钟 98s。
5. 房间 GLB 里不是所有小物件都挂在 `item:*` 命名节点下（如木盒、布老虎），当前 29+3 件可拾；不能走动，钉在房间原点。
6. 房间解析要 ~25 秒（模拟器 CPU），HUD 有「加载中」提示，回合开始有 0 件门槛兜底。
7. **模拟器 `adb shell screencap` 抓的是 VST 摄像头视角，不渲染虚拟层**——截图里看不到 3D 内容与 HUD 本该叠加的层。因此**不能拿截图变化与否判断 3D 是否渲染**（本项目曾误用此法得出冻帧结论，已更正）。判断渲染请看 `pico-cli interact query` 或模拟器 Test Server 的 UI 通道。

## 许可

MIT（见 `LICENSE`）。
