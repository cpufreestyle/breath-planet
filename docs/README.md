# 文档索引

> 评审与协作者从这里开始。**《清空 · MR》** 是 PICO Space Program 2026 的参赛作品
> （PICO Spatial 空间应用赛道）。

---

## 先看这三个

| 文档 | 用途 | 谁该看 |
|---|---|---|
| [`SUBMISSION-CHECKLIST.md`](SUBMISSION-CHECKLIST.md) | **提交表单填什么、迭代说明怎么写、缺哪两张截图、六维评分自查** | 组长（提交前必读） |
| [`VIDEO-SCRIPT.md`](VIDEO-SCRIPT.md) | 90 秒演示视频分镜 + 解说词 + 录制步骤 | 拍摄 / 剪辑 |
| [`DEVICE-BOOKING.md`](DEVICE-BOOKING.md) | 真机测试预约（入口、规则、可调试日、到场必查清单） | 组长（**最急**） |

---

## 真机相关

| 文档 | 内容 |
|---|---|
| [`DEVICE-CHECKLIST.md`](DEVICE-CHECKLIST.md) | 真机验收表：墙透光 / 地面锚定 / 多窗口 / 玩法闭环，逐项打勾 |
| [`DEVICE-BOOKING.md`](DEVICE-BOOKING.md) | 北上广字节办公室真机预约行动清单 |
| [`M2-device-prep.md`](M2-device-prep.md) | 真机部署准备（安装、权限、一键自动验收） |

---

## 开发过程与实证

| 文档 | 内容 |
|---|---|
| [`M0-report.md`](M0-report.md) | M0 里程碑报告 |
| [`M1-acceptance.md`](M1-acceptance.md) | M1 验收记录（含完整实证日志链） |
| [`evidence/`](evidence/) | 39 张实证截图与日志（HUD 装箱 / 手账体积窗 / 结算 / 空间音频） |
| [`../evidence-win/`](https://github.com/hhhh124hhhh/breath-planet/tree/main/evidence-win) | Windows 模拟器排查过程截图 |

---

## 给 PICO 官方的技术工单

这两份是**向 PICO 提交的环境问题报告**，与作品本身无关，但保留在仓库里是为了
说明一件事：模拟器上 3D 渲染冻结是**本机显卡驱动问题，不是代码问题**——
我们做了最小复现并附了官方级证据，避免误判。

| 文档 | 内容 |
|---|---|
| [`BUG-REPORT-emulator-frame-freeze.md`](BUG-REPORT-emulator-frame-freeze.md) | 完整技术报告：环境 / 9 项排除 / 日志 / 中英摘要 |
| [`TICKET-submission-text.md`](TICKET-submission-text.md) | 工单正文（工单 #14404），可粘贴 |
| [`../minimalxr/`](https://github.com/hhhh124hhhh/breath-planet/tree/main/minimalxr) | **最小复现工程**：一个 `SpatialView` + 两个方块，用于证明"与业务代码无关" |

> 工单结论：模拟器 3D 冻结的根因是本机联想 OEM NVIDIA 驱动的着色编译器
> `nvgpucomp64.dll` 被模拟器 gfxstream 调用时崩溃（`0xc0000409`），
> 应用侧无法修复。真机不受影响。
> **所以本项目的所有画面证据必须来自真机**——这正是要做真机预约的原因。
