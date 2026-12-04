# 现场测试包 · PICO Space Pro（PICO OS 6）

> **更新时间：2026-12-05 07:40**
> **本目录只有 1 个包是明天要装的 —— 见下表第一行。**

## 装哪个包

| 文件 | 大小 | 用不用 | 说明 |
|---|---|---|---|
| **`BreathPlanet-MR-device.apk`** | **45.6 MB** | ✅ **装这个** | 清空 · MR 主线 + 呼吸节拍（PR #2），源版本 `b8baa4d` |
| `BreathPlanet-MR-device-prev.apk` | 45.6 MB | ⬜ 回滚 | 节拍之前的已验证版本（`405c14d9…`），新版出问题就退回它 |
| `BreathPlanet.apk` | 32.9 MB | ❌ 不要 | 呼吸星球时代旧包（12-03 17:01），玩法已废弃 |
| `MinimalXR.apk` | 30.6 MB | ❌ 不要 | 呼吸星球时代的最小包 |
| `BreathPlanetXR-pico.apk` | 65.6 MB | ⬜ 备选 | Godot/OpenXR 支线，不是主线 |
| `BreathPlanetXR-quest.apk` | 66.9 MB | ⬜ Quest 3 | Godot/OpenXR 支线，明天用不到 |

```bash
# SHA256（校验用）
d0dbae6b412b4b50ae0298ad54cc0417da74bd83d2a6bdd2f9d89abb9358e2b7  BreathPlanet-MR-device.apk
```

包名：`com.spatialfab.app`　入口：`com.spatialfab.app.platform.LaunchActivity`

## 明天怎么做

**权威验收清单：`docs/DEVICE-CHECKLIST.md`**（在仓库 docs 目录，不在本目录）。

最省事的跑法 —— 自动一轮，不用手玩，直接能录屏：

```bash
adb devices -l
adb install -r BreathPlanet-MR-device.apk
adb logcat -c
adb shell am start -n com.spatialfab.app/.platform.LaunchActivity \
  --ez breath_auto_stage true --ez breath_auto_round true
adb logcat -v threadtime | grep BREATH_
```

约 95–120 秒跑完 32 件。日志出现 `SORT_END sorted=32/32` 就是完整跑通。

## 一到场先看三行

| 日志 | 通过标准 |
|---|---|
| `XR_READY spatial=true ... poseAvailable=true` | **`poseAvailable=true`**（模拟器已实测通过） |
| `HUD_MOUNT id=breath_hud state=attached` | `attached` |
| `SHELL_APPLIED nodes=44 materials=36 hidden=8 alpha=0.28` | 节点数 **44** |

## 目录里的其它文件

| 文件 | 用途 |
|---|---|
| `device-log.sh` | 一键抓 `BREATH_*` 日志 |
| `CHECKLIST.md` / `KNOWN-ISSUES.md` | **旧（呼吸星球时代）**，以 `docs/DEVICE-CHECKLIST.md` 为准 |
| `release-notes-v0.3.0.md` | v0.3.0 发布说明 |

---

## 重要前提（务必先读）

**`MinimalXR.apk` 不是 Unity 包。** 本机 Unity 2022.3.62f3c1 缺 Android Build Support，
而 PICO Unity SDK / 官方 Unity 模板硬性要求 Unity 6.x（模板里写着 `m_EditorVersion: 6000.0.73f1`），
按「不擅自升级 Unity」的约束没有升级。

所以最小包用**与主 Demo 完全相同的工具链和容器形态**构建：同一 JDK 17、同一 AGP 8.13.2、
同一 Spatial SDK 6.3.4、同一 arm64-v8a 配置，并且同样是 **Full Space Stage**
（planar 容器拿不到手柄 pose，那样最小包就区分不了输入问题）。

它仍然能回答现场最关键的那个问题：

- 最小包能显示方块 + 能点中 → 部署、XR 初始化、输入链路都是好的 → 主 Demo 出问题就是**项目问题**
- 最小包也黑屏 / 点不中 → 是**部署 / XR 初始化 / 输入配置**问题，与主 Demo 代码无关

唯一区分不出来的是「Unity 专有的初始化问题」（例如 IL2CPP、Unity 的 XR Plug-in Management 配置）。
如果现场怀疑是这一类，记下来回来用 Unity 6 单独排查。

## 部署

```bash
adb devices -l                      # 必须看到 device，不是 unauthorized
adb -s <真机序列号> install -r BreathPlanet.apk
adb -s <真机序列号> install -r MinimalXR.apk
```

**模拟器如果还开着，一定要用 `-s <真机序列号>`**，否则会装到模拟器上。

## 抓日志

```bash
adb -s <序列号> logcat -c
adb -s <序列号> logcat -v threadtime | grep -E "BREATH_|MINXR" | tee device.log
```

如果头显连上了 PICO CLI，还有一个更可靠的驱动方式（比坐标注入稳）：

```bash
pico-cli interact query --package com.spatialfab.app      # 列出可点控件
pico-cli interact act --package com.spatialfab.app --text "开始" --action click
```

关键事件（主 Demo）：

| 事件 | 含义 |
|---|---|
| `BREATH_ XR_READY spatial=true entities=7 sceneAttached=true input=...` | 空间平台就绪、7 个实体（球+6星）已挂上 |
| `BREATH_ ROUND_START seconds=60` | 回合开始 |
| `BREATH_ STAR_HIT index=0 lit=1/6 source=hud_tap` | 成功点亮一颗 |
| `BREATH_ ROUND_END lit=6 reason=all_stars_lit` | 回合结束（`all_stars_lit` 或 `timeout`） |
| `BREATH_ REPLAY litBefore=6 litAfter=0 secondsLeft=60 clean=true` | 重开且已归零 |
| `BREATH_ INPUT_ANOMALY ...` | 输入链路异常（射线打空 / 非空间平台） |

最小包：`MINXR XR_READY ...`、`MINXR CUBE_HIT index=N total=M`。

## 现场快速判定

| 现象 | 先看 |
|---|---|
| 黑屏 | 最小包是否也黑 → 是则环境问题 |
| 点不动 | 日志有没有 `INPUT_ANOMALY` / `CUBE_HIT` |
| 结算卡死 | `ROUND_END` 有没有打出来 |
| UI 看不清 | 记录距离与字号，回来调 `BreathGameScreen.kt` |
