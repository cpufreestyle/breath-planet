# 真机验收清单（PICO Space Pro / PICO OS 6）

> 给去真机的同学看的，不需要懂代码，照着勾就行。

## 0. 前提（务必先确认）

**必须是 PICO Space Pro（PICO OS 6）**。
本项目用 PICO Spatial SDK（Kotlin），**只在 OS 6 上能跑，PICO 4 Ultra 装不上**。
确认路径：设置 → 通用 → 关于 → 系统版本，应是 **PICO OS 6.x**。

---

## 1. 安装

**有 adb（推荐）**

```
adb install -r app-debug.apk
```

**没 adb**
把 `app-debug.apk` 传到头显（数据线 / 网盘），用文件管理器点开安装，允许"未知来源"。

---

## 2. 启动

**方式 A：全自动跑一轮（推荐，不用手玩）**

```
adb shell am start -n com.spatialfab.app/.platform.LaunchActivity --ez breath_auto_stage true --ez breath_auto_round true
```

会自动打开 3D 舞台，等房间模型加载完后自动整理 32 件遗物，约 95 秒跑完。
适合只想看效果、不想操作的场景。

> ✅ **这一版已加保命线**：自动一轮有两份入口——planar HUD 一份、3D 舞台内一份，共用同一个闸门只跑一次。
> 所以**即使 HUD 完全看不见，只要 3D 舞台起来了，也能自动跑完一轮**，可以录屏。
> 日志里看到 `STAGE_AUTO_ROUND reason=round` 就说明是舞台内那份在跑。

---

## 2.5 上手先看两行日志（5 分钟出结论）

```bash
adb logcat -v threadtime | grep BREATH_
```

**① HUD 活没活**

```
BREATH_ HUD_MOUNT id=breath_hud state=attached pos=0,1.35,-1.2
```

| state | 含义 | 怎么办 |
|---|---|---|
| `attached` | HUD 实体已挂进 3D 场景 | 应该能看到面板；看不到就是位置/朝向问题，记下来 |
| `missing` | AttachmentPanel 没生成实体 | HUD 是黑的，直接用自动模式录屏，别在 HUD 上耗 |

**② 手柄数据到没到**

> ⚠️ **2026-12-04 模拟器实测修正**：`XR_READY` 只在启动瞬间打一次，
> 那一刻可能还没拿到位姿，所以它写 `poseAvailable=false` 是正常的。
> **要看稳态的 `SPACE_TICK`**（每 300 帧一条）。模拟器实测 606/609 条 tick 是 `true`。

```
BREATH_ : SPACE_TICK frame=300 poseAvailable=true raySet=true phase=Idle ...
```

| tick 里的 poseAvailable | 含义 | 怎么办 |
|---|---|---|
| `true` | 位姿可用，射线链路通 | 直接开测手动玩法 |
| `false` 连续几十条 | 数据没到或坐标转换失败 | 记下 `XR_READY` 的 `raw=[...]`，回来改 `IPointerSource.kt` |

看 tick 里这一段的命令：

```bash
adb logcat -d | grep BREATH_ | grep SPACE_TICK | tail -5
```

**方式 B：手动玩**

```
adb shell am start -n com.spatialfab.app/.platform.LaunchActivity
```

在 HUD 点「开始」→ 手柄射线瞄准一件遗物 → 扣扳机拿起 → 瞄准四个箱子之一 → 扣扳机放下。

---

## 3. 要看什么（逐项勾）

这是**模拟器上验证不了**的部分，也正是最需要真机确认的：

- [ ] **房间 3D 是否正常显示？**（模拟器上这里坏了：画面冻结在首帧）
- [ ] **墙是半透明的吗？** 转头看墙，能看到墙的花纹/踢脚线/门框（还是实体），
      **同时要能透过墙看到你家真实房间的墙和家具**。这是本作品"MR 而非 VR"的立身之本，
      确认不了整个创意就塌了。
- [ ] **窗外看到的是你家真房间吗？**（不是一张假的室外布景）
- [ ] **壳体透光生效了吗？** `adb logcat | grep BREATH_` 看
      `SHELL_APPLIED nodes=44 materials=36 hidden=8 alpha=0.28`——节点数少于 44 就是没生效
- [ ] **透明度合适吗？** 现场调，不用重打包：
      `adb shell am broadcast -a com.spatialfab.app.SHELL --ef alpha 0.2`（0.15~0.35 之间试）；
      觉得太透就调大，调好记下数值
- [ ] 墙上/窗外有没有"悬空"的平面装饰？（应为已隐藏；看到就调 alpha 排查）
- [ ] **拿起遗物时，物件是否跟着手/射线移动？**（模拟器上物件不动）
- [ ] **放进箱子后，物件是否从桌上消失？**（模拟器上不消失）
- [ ] HUD 数字是否从 `0/32` 一路涨到 `32/32`？
- [ ] 全部装完后，**灯是否一盏一盏熄灭、环境变暗**？（模拟器上灯不灭）
- [ ] 点 HUD 的「**▣ 遗物手账**」按钮，能否打开 3D 玻璃箱？里面 32 件遗物是否标了去向（留下/捐赠/回收/丢弃）？
- [ ] 手账窗能否和 HUD、房间 **同时存在**（多窗口）？
- [ ] **空间音频**：装箱时声音是否从箱子方向传来？
- [ ] **手柄射线**能否稳定瞄准小物件（奖章、车票根、老花镜这类）？

---

## 4. 要带回来的东西

1. **全程录屏（最重要）**——头显内录屏就行，一段完整体验
2. 几张关键截图：房间全景 / 手里拿着遗物 / 装箱后 / 结算熄灯 / 手账玻璃箱
3. 如果有 adb，抓一份日志：
   ```
   adb logcat -d | grep BREATH_ > breath-device.log
   ```
4. 口头反馈：**哪里别扭、哪里卡、手柄瞄准难不难**——这些比"能跑"更有价值

---

## 5. 已知风险（不是 bug，不用报）

- **Full Space 下平面悬浮窗可能不显示**，HUD 会出现在场景内（视线前上方一块面板）。这是设计内的兜底，正常。
- **手账窗打开后可能在视野侧面**，需要转头找一下。
- **首次加载房间模型要十几秒**，HUD 会显示"房间模型加载中，稍候再开始"，等一下就好。
- 遗物里有些小件（奖章、车票根）本就难瞄，如果连续瞄不中，换大件（衬衫、手提箱、折叠棉被）先验证主流程。

---

## 6. 出问题怎么记

如果哪一项和上面描述不符，记三件事就够了：

1. **在哪一步**（比如"第 3 件装箱时"）
2. **看到了什么**（比如"物件没消失，还飘在箱子旁边"）
3. **屏幕/日志有没有报错**（截图或 logcat 片段）

有这三条我就能定位。

---

## 7. 模拟器已自测通过项（2026-12-04 基线）

下面这些在 PICO Emulator 6.3.0 上已由 agent 自动验证通过，真机上只需确认「同样成立」：

| 项 | 模拟器证据 |
|---|---|
| 构建 + 单测 | `assembleDebug` 成功；**27/27 单测全绿** |
| 自动一轮跑完 32/32 | `STAGE_AUTO_ROUND reason=round` → `SORT_END sorted=32/32 elapsedSec=100` |
| 连续两轮 | 两次冷启动均 `sorted=32/32`，0 次 `FATAL EXCEPTION` |
| HUD 挂载 | `HUD_MOUNT id=breath_hud state=attached pos=0,1.35,-1.2` |
| 壳体透光 | `SHELL_APPLIED nodes=44 materials=36 hidden=8 alpha=0.28`（节点数正是 44） |
| 房间模型 | `MODEL_LOADED path=models/room.glb elapsedMs=7272` |
| 环境随进度变暗 | `ROOM_TONE sorted=8/32 vol=0.433` → `16/32 vol=0.316` → `24/32 vol=0.199` → `32/32 vol=0.082` |
| 空间音频 | `SPATIAL_AUDIO ready=true sources=4 via=file`，`room_tone(loop) playing=true` |
| 位姿可用 | `SPACE_TICK ... poseAvailable=true`（606/609 条） |
| **多窗口** | 点「▣ 遗物手账」→ `WINDOW_OPEN id=breath_album`，手账窗列出 32 件及去向 |
| **静音开关** | 「有声 · 点击静音」→ 点击后变「已静音 · 点击恢复」 |
| 帧率 | SPR FPS 16–66（模拟器软件渲染，`GPU 0%`，**不代表真机**） |

### 模拟器上没验证、必须真机看的

- 3D 画面是否正常（模拟器冻结在首帧，已确认是模拟器 SPR 侧问题）
- 壳体透光是否真的透出真房间
- 拿起/放下遗物是否跟手、放箱后是否消失
- 手柄射线真实瞄准手感
- 空间音频方位感

### 不装工具也能验静音（pico-cli）

```bash
pico-cli interact query --package com.spatialfab.app --format json \
  | jq -r '.data.controls[]?|select(.name|test("静音"))|.name'
# 点一次后再查，文案应变
pico-cli interact act --package com.spatialfab.app --text "点击静音" --action click
```
