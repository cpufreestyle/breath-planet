# 工单正文（可直接粘贴）

## 主题

【Spatial SDK / Emulator 6.3.0】SpatialView 3D 内容不显示：SPR 持续 skip blit（empty external image），已用官方示例级最小复现确认与业务代码无关

## 问题分类

PICO Emulator / Spatial SDK / 渲染

## 优先级

高（阻塞：无法在模拟器上验证任何 3D 交互，参赛作品无法录制演示画面）

---

## 问题描述

在 PICO Emulator 6.3.0 上，**SpatialView 的 3D 内容完全不出现在屏幕上**。

不是"卡顿"或"掉帧"，而是 SPR 在合成阶段拿到的 external image 是空的，直接跳过 blit：

```
SPR-Backend: ======blitTexture: empty external image, skip blit src tex: 0x55161632800
```

（约每 0.3 秒一条，持续不断）

同时 2D Compose 容器（DefaultWindowContainer / WindowContainer Volumetric）**完全正常**，能实时刷新、能截图。

---

## 最小复现（已排除业务代码）

照官方文档 `document/spatial-sdk/add-3d-content` 的 SpatialView 示例写了一个复现件：一个 `SpatialView` + 两个方块（左侧静止当参照，右侧每帧改 `TransformComponent.position` 和 `setEulerAngles`）。无 GLB、无音频、无状态机、无多容器。坐标按官方样例量级（±0.15 / z=-0.3），已确认在视野内。

实测结果：

| 观测 | 结果 |
|---|---|
| `update` 回调 | 持续执行，frame 0 → 1140+，位置每帧在变化 |
| 间隔 3 秒两张截图 | **MD5 完全相同**，逐像素差异 **0** |
| 画面内容 | 两个方块**从未出现**，只有环境背景 |
| SPR 日志 | 持续 `blitTexture: empty external image, skip blit` |

即：ECS 数据每帧都在正确更新，但 3D 图层从未被合成到屏幕。

---

## 环境

- PICO Emulator **6.3.0**（build_id 2611210207），AVD x86_64 / Android 16 / 2160×2158 / 6GB RAM
- PICO Spatial SDK **6.3.4**
- 宿主：Windows 11，NVIDIA GeForce RTX 5060 Laptop（OEM 驱动 32.0.16.2114 = 621.14），Intel(R) Graphics 32.0.101.8331
- 注册表 `HKLM\SOFTWARE\Khronos\Vulkan\Drivers` 为空
- 启动方式：`emulator -avd Pico -gpu angle_indirect`，`VK_DRIVER_FILES` 指向 Intel ICD + 包内 Lavapipe

---

## 已排除项

- 游戏逻辑：完整跑通 32/32 装箱
- `update` 回调停摆：已加 Compose state 心跳，回调持续（frame 0→21000）
- ECS 变更未执行：TransformComponent / entity.enabled / 灯光 enabled 均已改
- 2D 渲染：HUD 与 Volumetric 窗口实时刷新
- Vulkan 本体：`vulkaninfo` 独立枚举正常
- 三种 GPU 后端：`-gpu host` / `-gpu angle_indirect` / `-gpu angle_indirect -feature -VulkanNativeSwapchain` 全部复现
- 软件渲染：Intel iGPU 与 Lavapipe 同样失败
- 容器注册：已修复 `windowcontainer.id` 与 `stage.id` 冲突，无注册报错
- 远程控制软件：未运行向日葵/UU 远程时同样复现
- 官方 Sample 对照：`WelcomeSpace` / `SpatialAudio` 依赖 PICO Spatial Editor 构建 `editor-asset`，本机未安装，无法直接编译

---

## 期望行为

`SpatialView` 的 ECS 内容变更应持续反映到屏幕（首帧之后同样生效）。

若模拟器对特定宿主 GPU 组合存在已知限制，请在 PICO Emulator 文档中明确说明支持范围。

---

## 附件

1. `BUG-REPORT-emulator-frame-freeze.md` — 完整技术报告（环境 / 9 项排除 / 日志 / 中英摘要）
2. `min-e.png`、`min-f.png` — 最小复现间隔 3 秒两张截图（MD5 相同）
3. `win-freeze-16of32.png` — 业务场景冻帧证据（HUD 16/32，桌面遗物未动）
4. `win-album-window.png` — 2D 体积窗正常渲染对照
5. `win-sort-run3.log` — 32/32 完整装箱日志

---

## 补充说明

本机 NVIDIA 为联想 OEM 精简包（无 `nvoglvk64.dll`），`HKLM\SOFTWARE\Khronos\Vulkan\Drivers` 为空。若官方判断是 OEM 驱动问题，请告知需要哪一项具体能力（如某个 Vulkan extension / ICD 注册项），我方可配合验证。

我方并不要求官方立即修复，只需要一个明确结论：**这是环境限制还是待修复的 bug**。因为参赛提交（PICO Space Program，12/19 截止）需要提前判断是否要改走真机路线。

---

# 追加更正（工单提交后补充，请一并阅读）

> 以下内容请作为 **#14404 的更正说明** 追加到工单。

关于原报告中「最小复现」一节，我校正一处**方法性错误**：

**原表述**：间隔 3 秒的两张 `adb shell screencap` 截图 MD5 完全相同，逐像素差异 0，据此判断 3D 图层冻结。

**更正**：该证据**无效**。PICO Emulator 的 `screencap` 抓取的是 **VST 摄像头视角，不渲染虚拟层**，因此截图本身就不包含 SpatialView 的 3D 内容；两张图相同只能说明模拟环境是静止的，不能推出 3D 图层冻结。

**修正后仍然成立的观察**：

1. `update` 回调持续执行、ECS 组件（`TransformComponent` / `entity.enabled` / 灯光）每帧都被正确写入——日志可证（`MINIMAL_ TICK frame` 0 → 1140+，位置值逐帧变化）。
2. `SPR-Backend: ======blitTexture: empty external image, skip blit src tex` 持续约每 0.3 秒一条——这是引擎侧日志，不受截图方法影响。
3. 2D Compose 容器（planar / Volumetric）功能完全正常。

**结论调整**：问题的客观证据收敛为「ECS 每帧更新 + SPR 反复 skip blit」这两条日志事实；「屏幕上是否冻结」在模拟器上缺少可靠观测手段，我方将以真机结果作为最终判据。

需要我方补充的材料（如 `pico-cli interact query` 输出、Test Server UI 截图）请告知，可立即提供。
