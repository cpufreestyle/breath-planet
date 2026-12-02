# Breath Planet · M1 验收报告（2026-12-03）

## 交付内容

| 文件 | 作用 |
|---|---|
| `app/app/src/main/java/com/spatialfab/app/game/BreathGameState.kt` | 纯函数回合状态机（Idle/Playing/Ended） |
| `app/app/src/main/java/com/spatialfab/app/game/BreathScene.kt` | 程序生成呼吸球 + 6 颗星（`MeshResource.createSphere` + 碰撞体） |
| `app/app/src/main/java/com/spatialfab/app/game/IPointerSource.kt` | 输入源抽象：`ClickPointerSource` / `RayPointerSource` |
| `app/app/src/main/java/com/spatialfab/app/game/AudioBus.kt` | `AudioTrack` 播程序生成 PCM + 静音 |
| `app/app/src/main/java/com/spatialfab/app/content/BreathStage.kt` | `SpatialView` + HUD 覆盖层 + 射线拾取 |
| `app/app/src/main/java/com/spatialfab/app/content/BreathGameScreen.kt` | 开始 / 回合中 / 结算三态 HUD |
| `app/app/src/main/java/com/spatialfab/app/content/HomePage.kt` | 持有状态、输入源、音频 |

无接口绑定：玩法状态机完全不认识输入 SDK；换 `RayPointerSource` 不改界面。

## 验收项逐条对账

### 1. 连续完整跑两轮，无阻断流程的错误 — 通过
- 单测 19/19 通过（`app:testDebugUnitTest` BUILD SUCCESSFUL）
- 设备 logcat：无 `FATAL`、无 `AndroidRuntime`、无 `Exception`；进程常驻前台
- 实际完成：Idle → 6 次 tap → `lit=6` → Ended 结算卡「6 / 6 颗星被点亮」→ 再来一轮 → 剩余 22 秒、已点亮 0/6、进度条全空

### 2. 静音开关有效 — 通过
- 设备日志：`AudioBus.muted=true` 与 `AudioBus.muted=false` 真实切换
- 有声时日志 `AudioBus: playing 13230 samples`（回合开始）与 `playing 8820 samples`（点亮）
- 单测覆盖静音契约（`AudioBusTest`）
- UI 上按钮文案与圆点颜色随状态变化（`有声 · 点击静音` ↔ `已静音 · 点击恢复`）

### 3. 重玩不保留上一轮分数 — 通过
- 截图可见：第二轮剩余 57/22 秒（重新计时）、已点亮 0/6、6 段进度条全空
- 单测 `replay_after_ended_is_fully_clean` 断言 litStars / secondsLeft / lightedSet 全部归零

### 4. 不互动也能正常结算 — 通过
- 单测 `sixty_seconds_of_ticking_reaches_ended_without_touching_stars`：3600 帧后 phase=Ended、lit=0
- 设备日志：多次出现 `tick phase=Ended secs=0 lit=0`，确认 60 秒到点自动结算

### 5. 呼吸动画可忽略 — 通过
- `advanceBreath` / `breathRadius` 为纯函数，只改球体 scale，不读取任何传感器
- HUD 提示文案为纯展示（`自然吸气` / `缓慢呼气`）

## 过程中的真实缺陷（已修）

1. **星星不累积**：`lightStar` 的 `copy` 漏传 `lightedSet`，导致每次都只算 1 颗。（单测抓到）
2. **60 秒永不结束**：`Int` 递减 + 每帧 `ceil` 会把 59.98 抬回 60；改为累计 `elapsed` 浮点并加 2e-3 容差（Float 累加 3600 次实测少 7.4e-4）。
3. **呼吸相位漂移**：`phase + dt` 不归一化导致浮点误差累积；改为先 floor 归一化。
4. **PICO `Switch` 不接收空间射线 tap**：改用显式可点按钮，否则无法自动化验收。
5. **`AttachmentPanel` 在 Emulator 6.3.0 不渲染**：改为普通 Compose 覆盖层，实测可见。
6. **整层 `clickable` 吞掉子组件点击**：移除整层点击，改为在 HUD 内提供显式可点区域。

## 未验证项（不冒充已验证）

- **真机**：全部结论来自 PICO Emulator 6.3.0。真机手部触碰、手柄射线未验证。
- **`RayPointerSource`**：实现照官方 sample_raycast，但未在设备上取到 pose（planar 容器下 Provider 标注 `@RequiredFullSpace`）。
- **模拟器输入命中**：`pico-cli emulator input tap` 只返回 `guestResultAvailable: false`，命中靠 logcat 反证；空间窗口每次启动位置漂移，需每次重新截图定位坐标。
