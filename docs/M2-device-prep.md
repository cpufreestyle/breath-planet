# M2 · 真机现场测试准备（2026-12-03）

## 这一轮修掉的致命缺陷

### 3D 场景此前从未真正渲染（最严重）

`SpatialView` 的坐标空间**以视图几何中心为原点、量级与视图尺寸同阶**，
不是世界米制。官方文档原文：

> The origin of the coordinate space in `SpatialView` is at its geometric center,
> and `rootEntity` is located at the origin.

之前把球放在 `z = -1.2`、星星放在 `z = -1.3 ~ -1.55`（按米制想象），
结果**整个 3D 层被 culling 掉**，屏幕上只剩 Compose HUD。
这也是为什么之前「截图只有深色背景」——当时误判成 `attachments` 的问题，
其实主因是坐标。

另外 `BreathScene.orb` 只设了 `TransformComponent`，**从来没有挂 `ModelComponent`**，
球体对象根本不存在。

两处都已修：

- 坐标改为 `±0.3` 量级（与官方样例 `0.3 / 0.38` 一致）
- `orb` 补上 `ModelComponent(MeshResource.createSphere(1f), ...)`，用 scale 控制呼吸大小

### 现在的实际画面

见 `docs/evidence/01-idle.png`：球在上、6 颗星左右分列、HUD 在下方，互不遮挡。

## 新增：真机排查日志

`app/src/main/java/com/spatialfab/app/game/EventLog.kt`，统一 tag `BREATH_`：

| 事件 | 字段 |
|---|---|
| `XR_READY` | `spatial` `entities` `sceneAttached` `input` `poseAvailable` |
| `ROUND_START` | `seconds` |
| `STAR_HIT` | `index` `lit=n/6` `source=hud_tap\|ray` |
| `ROUND_END` | `lit` `reason=timeout\|all_stars_lit` |
| `REPLAY` | `litBefore` `litAfter` `secondsLeft` `clean` |
| `INPUT_ANOMALY` | 射线打空 / 非空间平台 / 点击未点亮 |

现场抓法：`adb -s <序列号> logcat -v threadtime | grep BREATH_`

## 新增：最小 XR 连通性包

`minimalxr/`，独立 Gradle 工程、独立 `applicationId = com.minimalxr.app`，
可与主 Demo 同时安装。三个方块 + 射线点中变色 + 兜底点击。

**它不是 Unity 包**：本机 Unity 2022.3.62f3c1 缺 Android Build Support，
PICO Unity SDK 硬性要求 Unity 6.x，按约定未升级。
因此它用与主 Demo **完全相同的工具链**（JDK 17 / AGP 8.13.2 / Spatial SDK 6.3.4 / arm64-v8a）。
它能区分「部署 / XR 初始化 / 输入链路」问题，但区分不了 Unity 专有的初始化问题。

## Full Space Stage 改造（2026-12-03 最新）

**问题**：planar（WindowContainer）下 `ControllerTrackingProvider` / `HandTrackingProvider`
标注 `@RequiredFullSpace`，拿不到手柄 pose（`XR_READY poseAvailable=false`），
真机上无法用控制器点星。

**修复**：默认容器从 `DefaultWindowContainer` 改为 `DefaultStage`，
manifest 用 `pico.spatial.stage.id=BreathPlanetStage` + `pico.spatial.stage.style=1`（Mixed）。

**注意**：Stage（Full Space）里 2D Compose 不会自动出现在场景中，
必须按官方 stage 模板的做法，把 `AttachmentPanel` 生成的实体
`content.addEntity()` 挂进 3D 场景，否则 HUD 不可见。

**模拟器实测**（`containerType=stage` 确认进入 Full Space）：

```
BREATH_ XR_READY spatial=true entities=7 sceneAttached=true input=射线 poseAvailable=false raw=[none]
BREATH_ ROUND_START seconds=60
BREATH_ STAR_HIT index=0..5 lit=1/6→6/6 source=hud_tap
BREATH_ ROUND_END lit=6 reason=all_stars_lit
BREATH_ REPLAY litBefore=6 litAfter=0 secondsLeft=60 clean=true
BREATH_ ROUND_END lit=0 reason=timeout
```

驱动方式：`pico-cli interact act --package com.spatialfab.app --text "开始" --action click`
（`poseAvailable=false raw=[none]` 是因为模拟器无虚拟手柄数据源；真机接手柄后此项应为 true。）

HUD 节点列表（`pico-cli interact query`）：开始 / 有声·点击静音 / 跟着光球呼吸 / 测试入口，
全部可点（见 `docs/evidence/interact-nodes.json`）。

## 已验证 / 未验证

已验证（PICO Emulator 6.3.0，2026-12-03 一次连续会话的 logcat 实据）：

```
BREATH_ XR_READY spatial=true entities=7 sceneAttached=true input=点击 poseAvailable=false
BREATH_ ROUND_START at=1796262822123 seconds=60
BREATH_ STAR_HIT index=0 lit=1/6 source=hud_tap
BREATH_ STAR_HIT index=1 lit=2/6 source=hud_tap
BREATH_ STAR_HIT index=2 lit=3/6 source=hud_tap
BREATH_ STAR_HIT index=3 lit=4/6 source=hud_tap
BREATH_ STAR_HIT index=4 lit=5/6 source=hud_tap
BREATH_ STAR_HIT index=5 lit=6/6 source=hud_tap
BREATH_ ROUND_END lit=6 reason=all_stars_lit
BREATH_ REPLAY litBefore=6 litAfter=0 secondsLeft=60 clean=true
BREATH_ ROUND_END lit=0 reason=timeout        ← 第二轮完全不点星
AudioBus.muted=true / AudioBus.muted=false    ← 静音开关
```

截图证据在 `docs/evidence/`：
`01-idle` / `02-playing` / `03-ended-timeout` / `04-replay-reset` /
`07-muted` / `08-timeout-end` / `05-minimalxr-idle` / `06-minimalxr-hit`。

最小包：

```
MINXR XR_READY spatial=true entities=3 sceneAttached=true input=ray_or_click
MINXR CUBE_HIT source=click total=1
```

`poseAvailable=false` 说明当前 planar 容器不是 FullSpace，
手柄/手势射线拿不到 pose —— 这与 `@RequiredFullSpace` 的标注一致。
**真机第一件事就是看这一位**：如果真机也是 `false`，交互只能靠 HUD 点击。

未验证：真机手柄射线、真机坐姿舒适度、真机文字可读性、Unity 专有初始化问题。
