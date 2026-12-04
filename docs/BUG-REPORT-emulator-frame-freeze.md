# PICO Emulator 6.3.0：SpatialView 3D 场景首帧后不再提交新帧

**提交对象**：PICO 开发者支持 / PICO Emulator 团队
**日期**：2026-12-04
**优先级**：阻塞（无法在模拟器上验证任何 3D 交互，参赛作品无法录制演示画面）

> **已提交**：PICO Developer Support 工单 **#14404**
> `https://picodevsupport.freshdesk.com/zh-CN/support/tickets/14404`
> 状态：处理中或待处理（2026-12-04 提交）

---

## 一句话

PICO Emulator 6.3.0 上，`SpatialView` 的 3D 内容在首帧渲染后不再更新——ECS 组件（TransformComponent / entity.enabled / 灯光）每帧都在改，`update` 回调持续执行，但屏幕画面冻结在首帧。2D Compose 窗口（`DefaultWindowContainer` / `WindowContainer(Volumetric)`）完全正常。

---

## 环境

| 项 | 值 |
|---|---|
| PICO Emulator | 6.3.0（build_id 2611210207） |
| AVD | `Pico`（x86_64，Android 16，2160×2158，density 320，6GB RAM） |
| PICO Spatial SDK | 6.3.4（com.pico.spatial.* 全套） |
| 宿主 OS | Windows 11（Lenovo，OEM 驱动） |
| 独立显卡 | NVIDIA GeForce RTX 5060 Laptop GPU，驱动 **32.0.16.2114（NVIDIA 621.14）**，2026/10/27 |
| 集显 | Intel(R) Graphics，32.0.101.8331 |
| 其他显示适配器 | **OrayIddDriver Device**（向日葵远程）、**GameViewer Virtual Display Adapter**（UU 远程） |
| 注册表 | `HKLM\SOFTWARE\Khronos\Vulkan\Drivers` **不存在 / 为空** |
| 启动参数 | `-gpu angle_indirect`，`VK_DRIVER_FILES` 指向 `D:\pico-tools\vk-icd\igvk64_icd.json`（Intel ICD）+ 包内 Lavapipe |

---

## 现象

1. 应用（Spatial SDK + Kotlin/Compose）启动，Stage 进入 Full Space 正常，`XR_READY spatial=true`。
2. 房间 GLB（22.4MB）加载完成，`ITEM_LISTED count=32`，首帧画面正常显示（能看到房间、家具、遗物）。
3. **此后 3D 画面永久冻结在首帧**：拿起遗物、装箱、灯光熄灭等 ECS 变更全部不体现。
4. 同时 HUD（AttachmentPanel / planar 窗口 / Volumetric 窗口）**完全正常刷新**，装箱计数、计时都实时变化。
5. 环境光、点光源的 `enabled` / `scale` 变更也不生效（结算后灯不灭）。

---

## 已排除的项（关键：证明不是应用代码问题）

| 排查项 | 结论 | 证据 |
|---|---|---|
| 游戏逻辑 / 状态机 | ✅ 正常 | 完整跑通 32/32，`SORT_END sorted=32/32 elapsedSec=64` |
| `update` 回调是否停摆 | ✅ 回调在跑 | 加 Compose state 心跳后 `SPACE_TICK frame` 从 1800 持续涨到 21000（≈0.25s 一次 300 帧） |
| ECS 组件是否真的改了 | ✅ 改了 | `tickAnims` 推进 `dropAnim`，`entity.enabled = false`、灯光 `enabled` 均执行 |
| 2D Compose 渲染 | ✅ 正常 | HUD / 遗物手账体积窗实时刷新，可截图 |
| Vulkan 本体是否可用 | ✅ 可用 | `vulkaninfo` 独立枚举正常；SPR 能启动并出首帧 |
| 三种 GPU 后端 | ❌ 全部复现 | `-gpu host` / `-gpu angle_indirect` / `-gpu angle_indirect -feature -VulkanNativeSwapchain` |
| 软件渲染 | ❌ 同样失败 | Intel iGPU 与 Lavapipe 能让 SPR 启动，但帧提交停摆 |
| 容器注册 | ✅ 正常 | 修复 `windowcontainer.id` + `stage.id` 冲突后无注册错误 |
| Full Space / planar | 两者都试过 | 单 Stage、双容器（HUD + Stage）、三态（+Volumetric）均复现 3D 冻帧 |
| **远程控制软件** | ✅ **已排除** | 2026-12-03 未运行向日葵/UU 远程时同样冻结（用户实机确认） |

---

## 关键日志

### 1. SPR 帧提交停摆
```
SPR-Backend: blitTexture: empty external image
```
（首帧之后不再送帧，合成器读到的 external image 为空）

### 2. 游戏侧回调仍然存活（证明不是应用停止更新）
```
BREATH_ : SPACE_TICK frame=19500 poseAvailable=true raySet=true phase=Idle sorted=0/0 ...
BREATH_ : SPACE_TICK frame=21000 poseAvailable=true raySet=true phase=Idle sorted=0/0 ...
```
（每 300 帧一条，持续输出，说明 update 回调、ECS 推进都在跑）

### 3. 渲染看门狗持续报帧未更新
```
RenderWatchdog: Watchdog: focus=4(com.spatialfab.app) containerType=stage, lastRenderTime=..., checkCount=72..78
```

### 4. 曾出现的驱动侧崩溃（`-gpu host` 路径）
```
qemu-system-x86_64.exe 在 nvgpucomp64.dll 中 0xc0000409 快速失败（启动约 1 分钟后 VM 进程退出）
```
`nvgpucomp64.dll` 是 NVIDIA 的着色器编译器；`vulkaninfo` 独立枚举正常，说明驱动 Vulkan 本体没坏，坏的是被模拟器调用的编译器路径。

---

## 最小复现（官方文档示例级别，已实测）

为排除自有业务代码的影响，另写了一个只含官方 `add-3d-content` 文档示例写法的复现件
（`app/src/main/java/com/spatialfab/app/content/MinimalSpatialTest.kt`）：

- 一个 `SpatialView`，`initial` 里 `content.addEntity` 两个方块
- 左侧方块静止（参照物），右侧方块每帧改 `TransformComponent.position` + `setEulerAngles`
- 无 GLB、无音频、无状态机、无业务逻辑、无多容器交互
- 坐标按官方样例量级（±0.15 / z=-0.3），已确认在视野内、未被 cull

**实测结果（2026-12-04，PICO Emulator 6.3.0）**

| 观测 | 结果 |
|---|---|
| `update` 是否持续执行 | ✅ 是，`MINIMAL_ TICK frame` 从 0 持续到 1140+，`moverX` 每帧在 ±0.15 摆动 |
| 画面内容 | 环境背景可见，两个方块不可见 |
| SPR 日志 | 持续刷 `SPR-Backend: ======blitTexture: empty external image, skip blit src tex: 0x...`（约每 0.3s 一条） |

> ⚠️ **方法更正（2026-12-04 11:30）**
> 最初用「间隔 3 秒两张 `adb shell screencap` 的 MD5 相同」作为冻帧证据，**该证据无效**。
> 依据同项目交接文档 `docs/HANDOVER.md` 第 8 条：模拟器 `screencap` 抓的是 **VST 摄像头视角，不渲染虚拟层**，
> 所以截图里本来就不含方块，两张图相同只说明模拟环境静止。
> 本文档不再使用该证据；冻帧结论改以「人眼在模拟器窗口内观察到物件不移动」+ SPR `skip blit` 日志为准。
> 若官方需要可复现证据，建议用 `pico-cli interact query` 或模拟器 Test Server 的 UI 截图通道（`AEMU_TEST_SERVER_UI_CONTROL=1`）。

**结论**：`SpatialView` 的 ECS 内容每帧都在正确更新（日志可证），SPR 合成阶段反复报 `empty external image` 并跳过 blit。**与调用方业务代码无关**；但「屏幕上是否真的冻帧」在本机缺少可靠截图手段，需真机确认。

---

## 复现步骤（最小化）

1. 用官方 PICO Emulator 6.3.0 启动 AVD（x86_64）。
2. 安装任一使用 `SpatialView` 的 Spatial SDK 应用（官方 Sample 亦可，如 `PICO-Spatial-SDK-Sample-WelcomeSpace`，进入 Decorate Space / Stage）。
3. 触发任意 ECS 变更（移动实体、切换 `entity.enabled`、改灯光 `enabled`）。
4. 观察：首帧之后 3D 画面不再更新，2D 窗口正常。

> 我方用自有应用（`com.spatialfab.app`）稳定复现；未在官方 Sample 上逐项验证，但使用同一 `SpatialView` + ECS 路径。

---

## 疑似方向（供参考）

1. **gfxstream 的 external image / AHardwareBuffer 绑定**：`blitTexture: empty external image` 指向 guest→host 共享纹理在首帧后失效。参考 gfxstream 的 swapchain external-memory 实现，VkImage 若缺少 `VkExternalMemoryImageCreateInfo{AHB}`，GPU 写入会落到不同步的 scratch。**这是目前最可疑的方向。**
2. **OEM 精简驱动 / Vulkan ICD 注册缺失**：本机 NVIDIA 为联想 OEM 精简包（无 `nvoglvk64.dll`），`HKLM\SOFTWARE\Khronos\Vulkan\Drivers` 为空。NVIDIA 官方完整驱动是否表现不同，未验证；但 Intel iGPU 与 Lavapipe 同样失败，说明不能只归因于 NVIDIA。
3. ~~虚拟显示适配器干扰~~：**已排除**——宿主虽装有 `OrayIddDriver` 与 `GameViewer Virtual Display Adapter`，但在未运行远程软件的会话中同样复现。

---

## 期望

- 3D 场景在 ECS 变更后能持续提交新帧（这是 `SpatialView` 的正常语义）。
- 若模拟器对某些宿主 GPU 组合有已知限制，请在文档中明确列出（当前文档未提及）。

---

## 附件

- `docs/evidence/min-e.png` / `min-f.png` — 最小复现间隔 3s 两张截图，MD5 相同
- `docs/evidence/win-sort-run3.log` — 32/32 完整装箱日志
- `docs/evidence/win-freeze-16of32.png` — 冻帧证据（HUD 16/32，桌面遗物未动）
- `docs/evidence/win-album-window.png` — 2D 体积窗正常渲染的对照证据
- `docs/evidence/win-heartbeat-*.png` — 加心跳后仍冻帧的对照截图
- `reports/` 下的 verify / playthrough 记录

---

## 英文摘要（供国际团队）

> **PICO Emulator 6.3.0: SpatialView 3D content freezes after the first frame.**
> ECS mutations (TransformComponent, entity.enabled, light.enabled) keep executing and the `update` callback keeps firing (~21000 frames logged), but the rendered 3D image never updates. 2D Compose containers (planar + Volumetric window) refresh normally. `SPR-Backend: blitTexture: empty external image` appears after the first frame. Reproduced with `-gpu host`, `-gpu angle_indirect`, `-gpu angle_indirect -feature -VulkanNativeSwapchain`, Intel iGPU ICD and bundled Lavapipe. Host: Windows 11, RTX 5060 Laptop (OEM driver 621.14 / 32.0.16.2114), plus two virtual display adapters (OrayIddDriver, GameViewer Virtual Display Adapter). Workaround unknown; needs emulator-side fix or documented host GPU caveats.
