> ⚠️ **已存档**：本验收表针对《清空 · MR》（`space-pro/`）。参赛主体已切换为《猫岛》（`contributions/gods-meditation/`）——猫岛 12/18 真机要验：平面锚定落位、裸手蓄力"如来神掌"、捏合抓取/双手缩放、渡海加载乐园、空间音频、180°↔360°、首帧进房与帧率。**具体勾选表待真机现场按上列项据实新建，勿直接套清空条目。**

# 真机验收清单（PICO Space Pro / PICO OS 6）

> 给去真机的同学看的，不需要懂代码，照着勾就行。
> 第 1–7 节保留旧包基线。验收新增的「MR 寻物」和无射线手势请按第 8 节安装候选包。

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
      `SHELL_APPLIED nodes=44 materials=36 hidden=8 alpha=0.28`——节点数少于 44 就是没生效（此为旧基线包数值，候选包见第 8 节）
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
| 壳体透光 | `SHELL_APPLIED nodes=44 materials=36 hidden=8 alpha=0.28`（节点数正是 44，此为旧基线包数值，候选包见第 8 节） |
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

## 8. MR 寻物候选包

### 装包与取证

- 当前本地 Debug 候选包：`space-pro/app/build/outputs/apk/debug/app-debug.apk`，47,330,660 字节，构建成功、单测 60/60 通过。PICO 模拟器恢复快照时出现 Vulkan 错误并退出，尚未对当前候选包重跑模拟器验证。
- 候选包 SHA256：`b431c707996b917ec70aadf9d707e3455a103cb57faaee438a9f1762723ee64b`（含白块修复：`room.glb` 根节点里的 Blender 默认立方体 `Cube` 已隐藏，地板/里屋地面改为半透明）。
- 当前交付文件 `device-test/BreathPlanet-MR-device.apk` 仍是旧包，SHA256：`d0dbae6b412b4b50ae0298ad54cc0417da74bd83d2a6bdd2f9d89abb9358e2b7`。通过真机验收后才替换交付文件，并更新本文件和 `docs/HANDOVER.md` 中的交付包校验值。

在仓库根目录执行。先用 `adb devices -l` 确认头显为 `device`；若不是下列序列号，替换成实际的 PICO Space Pro 序列号。不要重启共享 ADB 服务。

```bash
adb devices -l
serial=PB311XKGL4160155B
adb -s "$serial" install -r space-pro/app/build/outputs/apk/debug/app-debug.apk
adb -s "$serial" shell pm grant com.spatialfab.app com.picovr.permission.HAND_TRACKING
adb -s "$serial" shell pm grant com.spatialfab.app com.picovr.permission.SPATIAL_DATA
adb -s "$serial" shell am force-stop com.spatialfab.app
adb -s "$serial" shell am start -W -n com.spatialfab.app/.platform.LaunchActivity
adb -s "$serial" logcat -v threadtime -s BREATH_:I
```

### 真机逐项勾选

- [ ] **两种模式**：回合前在空间 HUD 开启「MR 寻物」，只有真实背景、遗物和箱子，不显示虚拟房间壳体；关闭后恢复房间模式。
- [ ] **真实桌面**：先扫描正前方桌面，再开始寻物，日志为 `MR_MODE enabled=true table=tracked`；查看首件是否落在桌面，后续遗物是否分别出现在左前、右前、侧方。未识别桌面时应落在近地位置，日志为 `table=fallback`。
- [ ] **空间音频**：目标未找到时，转头听提示音的左右方位变化；`MR_CUE_ASSET via=file rate=48000 channels=1`，同一件的 `MR_CUE ... xyz` 与 `MR_TARGET_POSITION ... emitter` 一致。注视命中亮起暖金双环并停止提示音；装箱后坐标切到下一件，提示音随呼吸周期变慢。
- [ ] **拾取与放置**：没有可见瞄准射线；注视并捏合拾取，用拾取物品的同一只手松开放置。手持下压时遗物不穿桌，松手前出现的淡金轮廓与实际落点一致。
- [ ] **左侧薄片**：在原房间模式绕看收纳箱左侧（场景局部 `x < -0.93f`），薄片正反面均可见；日志有 `BOX_LEFT_SHEETS culling=NONE`。
- [ ] **白块与透光**：原房间模式下不再出现无贴图的灰白大平板；日志有 `TEMPLATE_LEFTOVERS hidden=[Cube]` 和 `SHELL_APPLIED nodes=49 materials=38 hidden=11 alpha=0.28`。实地确认墙和地板不会盖住真实房间。

上一版候选包（SHA256 前缀 `7b5f1cff`）在 PICO Emulator 6.3.0 验证了无参数冷启动、两种模式切换和 `table=fallback`。原房间自动回合 `32/32`（98 秒）；MR 模式用 `SCAN` 读取当次角度后模拟注视和确认，日志依次出现 `MR_FOUND`、`FOCUS_HALO`、`ITEM_PICKED`、`PLACEMENT_PREVIEW state=shown` 和首件装箱。命中后超过一个 4 秒周期没有再发出目标 0 提示；装箱后 `MR_CUE` 切到目标 1，两件的声源坐标均与其绑定坐标一致，节拍从 `4.00s` 变为 `4.40s`。模拟器不代替真实手势、双耳听感、透光或 FPS 验收；FPS 工具在模拟器上返回 `SKIPPED`。

## 9. 四箱改开口箱候选包（单测通过，模拟器环境阻塞，真机待验）

### 装包与取证

- 当前本地 Debug 候选包：`space-pro/app/build/outputs/apk/debug/app-debug.apk`，45.4MB，`testDebugUnitTest` **63/63** 通过（含新增 5 个 `SortBoxLayoutTest`）、`assembleDebug` 成功。本机 PICO 模拟器启动即崩溃（`FATAL in validateRequiredHandle ... performBindImageMemory:memory`，Vulkan/ANGLE 环境问题，与代码无关），未能重跑模拟器验证。
- 候选包 SHA256：`b390a4d3c3157c7291bb54d682a88759e071539bdf121ef50149d9329043203d`（四只箱子改为开口箱 + 中文标签，手持物移到箱口正上方时直接显示暖金轮廓，松手即装箱，不再需要二次捏合）。
- 当前交付文件 `device-test/BreathPlanet-MR-device.apk` 仍是旧包，SHA256：`d0dbae6b412b4b50ae0298ad54cc0417da74bd83d2a6bdd2f9d89abb9358e2b7`。通过真机验收后才替换交付文件，并更新本文件和 `docs/HANDOVER.md` 中的交付包校验值。

在仓库根目录执行，步骤与第 8 节相同：

```bash
adb devices -l
serial=PB311XKGL4160155B
adb -s "$serial" install -r space-pro/app/build/outputs/apk/debug/app-debug.apk
adb -s "$serial" shell pm grant com.spatialfab.app com.picovr.permission.HAND_TRACKING
adb -s "$serial" shell pm grant com.spatialfab.app com.picovr.permission.SPATIAL_DATA
adb -s "$serial" shell am force-stop com.spatialfab.app
adb -s "$serial" shell am start -W -n com.spatialfab.app/.platform.LaunchActivity
adb -s "$serial" logcat -v threadtime -s BREATH_:I
```

### 真机逐项勾选

- [ ] **箱子外观**：原房间模式下四只箱子应能看见箱内底部（开口箱），不是封顶方块；箱前有中文标签。
- [ ] **松手直接入箱**：注视并捏合拾取遗物后，移到任意一只箱口正上方，应出现暖金轮廓；此时松手（不需要再次捏合）应直接落入箱底并计入该箱分类。
- [ ] **不穿墙**：手持物从箱子侧面水平靠近箱壁时应被箱壁挡住，只有从箱口正上方往下才能进入箱内。
- [ ] **非箱口落点仍是原逻辑**：手持物在桌面、地面等非箱口位置松手，仍按原「就地放下」逻辑摆正，不受本次改动影响。
- [ ] **瞄准射线/双环/单手释放未变**：全程不出现可见瞄准射线；命中/装箱仍是暖金双环反馈；仍用拾取时的同一只手完成放置。

模拟器因本机 Vulkan/ANGLE 崩溃无法验证，本节全部 5 项均**待真机首验**。

## 10. PR 合并与真机前置（2026-12-10 已收口）

### 协作者权限实测

- `hhh124hhhh`、`nieao` 在 `cpufreestyle/breath-planet` 都是 **Collaborator（push+triage+pull，非 admin/maintain）**，`cpufreestyle` 是仓主（admin）。
- `main` **没有分支保护**（`Branch not protected` 404），没有必需评审/状态检查。
- 结论：**协作者可以直接点合并任何 PR**（包括 #5 v2、#3 草稿），GitHub 不区分谁提的 PR；没有审批闸门。一个协作者就能把 #5 合进 `main`（183 文件纯新增到 `contributions/gods-mitation/`），仓主回滚要 revert。

### 合并结果（已实测）

- **#5 已合并**：合并提交 `b086334`（2026-12-10T02:36:38Z），183 文件 +39625 全为 `contributions/gods-meditation/` 新增，零删除。合并前本地 `git merge --no-commit` 试合并 `Automatic merge went well`、无冲突；合后 `main` 的 `contributions/` 树与 #5 head 逐文件一致，主线 `space-pro/`、`openxr/`、`docs/`、`device-test/` 零改动。
- **#3 随 #5 一并合入，无法再关闭**：#5 分支构建在 #3 分支之上（#3 head `54bcb1d` 是 `origin/main` 的祖先），GitHub 自动标 MERGED。已核实 #3 文件集合是 #5 的严格子集（`comm -23` 为空），**非双作品并存，是新版取代旧版**，符合原定「二选一」意图。
- **#5 与 #4 不互斥（技术上）**：#5 只新增 `contributions/`，#4 改主线代码，路径无关。合并 #5 后 #4 的 rebase 工作量不变。
- **#4 不要由管理员代解冲突**（2 提交 `a9fdefb`+`89750de`，37 文件，主线核心文件）：解冲突 = 本仓库盖章承担未验证代码（PR body 的 test plan 全未勾，单测命令还是旧路径 `cd app`）。须原作者在分支上 rebase 自测通过后再请合并。

### 主线冒烟（合并后已执行）

- [x] `space-pro/` 下 `./gradlew --no-daemon :app:cleanTestDebugUnitTest :app:testDebugUnitTest` BUILD SUCCESSFUL：**11 个测试类、63 项单测全绿（0 失败 / 0 错误 / 0 跳过）**，确认合并未破坏《清空 · MR》主线。
- [ ] #4 等原作者 rebase 到 `space-pro/` 并自测（BreathRitual/MrPlacement/SceneCodes/SpatialInteraction 五个新测试类）。
- [ ] OrbitX 无线 ADB：Pico 设备开无线调试后 `adb connect <ip>:5555`，序列号以 `adb devices -l` 为准（不要再用 `kill-server`）。
