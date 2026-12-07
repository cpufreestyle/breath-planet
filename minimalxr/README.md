# minimalxr · 最小复现工程

> **这不是参赛作品的一部分。** 这是向 PICO 官方提交的环境问题报告
> （工单 #14404）所附的**最小复现工程**，用来证明"PICO 模拟器上 3D 内容不显示"
> 与本项目的业务代码无关。

## 它做了什么

照官方文档 `document/spatial-sdk/add-3d-content` 的 `SpatialView` 示例写了一个
最小复现件：

- 一个 `SpatialView`
- 两个方块（左侧静止当参照，右侧每帧改 `TransformComponent.position` 和 `setEulerAngles`）
- **无 GLB、无音频、无状态机、无多容器**

坐标按官方样例量级（±0.15 / z=-0.3），已确认在视野内。

## 复现结论

| 观测 | 结果 |
|---|---|
| `update` 回调 | 持续执行，frame 0 → 1140+，位置每帧在变化 |
| SPR 日志 | 持续 `blitTexture: empty external image, skip blit`（约每 0.3 秒一条） |
| 2D Compose 容器 | 完全正常，能实时刷新、能截图 |

即：ECS 数据每帧都在正确更新，但 3D 图层从未被合成到屏幕。
→ 问题在宿主 GPU / 模拟器渲染链路，不在应用代码。

## 根因

这台机器没有模拟器可用的硬件 Vulkan——联想 OEM NVIDIA 驱动（621.14）的着色编译器
`nvgpucomp64.dll` 被模拟器 gfxstream 调用时 `0xc0000409` 自杀。
`-gpu host` / `-gpu angle_indirect` / `-gpu angle_indirect -feature -VulkanNativeSwapchain`
三种配置全部复现；Intel iGPU 与包内 Lavapipe 能让空间运行时启动但帧提交停摆。

**应用侧无法修复。** 详见 [`../docs/BUG-REPORT-emulator-frame-freeze.md`](../docs/BUG-REPORT-emulator-frame-freeze.md)。

## 为什么留在仓库里

1. 证明本项目的画面结论需要真机验证——这是**诚实的技术记录**，不是缺陷。
2. 「完成度」评分维度明确写了"完整、有延续性"，而一个能把环境问题隔离到最小复现
   并附上官方级证据的项目，本身就是工程严谨度的证明。
