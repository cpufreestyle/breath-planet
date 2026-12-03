# 已知问题（出发前，2026-12-03）

所有结论来自 PICO Emulator 6.3.0，**真机未验证**。

## 1. `SpatialView` 用视图归一化坐标，不是世界米制

这是本次最大的坑。3D 实体坐标量级应与视图尺寸同阶（官方样例用 0.3 / 0.38），
不是米。此前把球放在 `z=-1.2` 导致整个 3D 场景被裁剪、画面只剩 HUD。
已改为 `±0.3` 量级。**如果真机上 3D 又看不见，先查这里的坐标。**

## 2. 模拟器空间窗口位置会漂移

每次冷启动窗口在空间里的位置不同，`pico-cli emulator input tap` 的归一化坐标
需要每次重新截图定位。已封装成 `scripts/emulator-tap.sh`。
**真机不受影响**（真机是手柄射线，不是屏幕坐标注入）。

## 3. `pico-cli emulator input tap` 返回 `guestResultAvailable: false`

Host 侧发成功，Guest 侧不保证收到。模拟器上约 50% 命中率，
需要靠 logcat 里的 `BREATH_*` 反证。真机用手柄不受此限。

## 4. 静音按钮已独立成一行（已修）

早前静音按钮与呼吸带在同一水平带，空间命中区重叠，模拟器上经常点到呼吸带。
已把静音按钮移到卡片最上一行、独占一行、高度 56dp，实测 `AudioBus.muted=true`
可稳定触发。若真机仍难命中，记录后回来再调。

## 5. 已切到 Full Space Stage（2026-12-03 更新）

默认容器已从 `DefaultWindowContainer`（Shared Space）改为 `DefaultStage`（Full Space）。
**这是让控制器射线能用的前提**——planar 容器下 `@RequiredFullSpace` 的追踪 API 拿不到 pose。

manifest: `pico.spatial.stage.id=BreathPlanetStage` / `pico.spatial.stage.style=1`（Mixed，保留房间视野）。

模拟器实测 `containerType=stage`，HUD 4 个按钮全部可点，两轮完整跑通。
`poseAvailable=false raw=[none]` 是因为模拟器没有虚拟手柄数据源——真机接上手柄后应为 `true`。

**现场第一件事**：看 `XR_READY` 里的 `raw=[...]`。
- `raw=[none]` → 手柄数据完全没到（检查手柄配对/电量）
- `raw=[controller pos=...]` 但 `poseAvailable=false` → 数据到了但坐标转换失败（回来改代码）

## 6. 真机手柄/手势射线路径未验证

`RayPointerSource`（主 Demo）与 `MinimalPointer`（最小包）都按官方
`sample_raycast.md` 实现，但 `ControllerTrackingProvider` / `HandTrackingProvider`
标注 `@RequiredFullSpace`，planar 容器下取不到 pose。
**实测模拟器上就是 `poseAvailable=false`**（`XR_READY ... input=点击 poseAvailable=false`）。
这是现场要验证的第一件事：如果真机也是 `false`，说明当前容器不是 FullSpace，
射线不可用，交互只能走 HUD 点击 —— 那时要么改用 FullSpace 容器，要么接受点击交互。

## 6. 3D 是程序生成的基础几何体

球和星星都是 `MeshResource.createSphere`，没有美术资源。方块同理。

## 7. 未做（按约定不在本次窗口）

手势追踪、运动模式、美术优化、体感/呼吸检测、联网、排行榜。
