> ℹ️ **两部作品并列参赛（2026-12-15）**：新增《猫岛》（`contributions/gods-meditation/`，原《上帝的冥想》）为第二部参赛作料；《清空 · MR》（`space-pro/`）仍为已提交作品之一（官网那条 + Vibe Lab V0.4.1 在架）。本文件是《清空 · MR》的开发/PR/真机记录，内容仍有效。提交材料见 `docs/SUBMISSION-CHECKLIST.md`。

# 交接文档 · 清空 · MR（原 Breath Planet）

## 最新交接（2026-12-24）：决赛名单公布节点更正 + PR #10 已被队友合并 + 提交名单增至 487

> 距上一轮 12-19 已 5 天。本节为当前权威状态，并更正旧记录中两处已过时/错误的信息。

- **⚠️ 日程更正（官网 12-24 复核，权威）**：12.19 09:00 作品提交截止（**已过**，最终版本锁定用于评审）→ 12.19–12.23 评审/初筛（**已结束**）→ **决赛入选名单将于 1.1 09:00 公布**（Finalists Announced）→ **1.9 决赛路演**，线下一场，上海漕河泾字节工区。**旧记录（12-18 节）里写的「12/24 09:00 公布决赛入选名单」是笔误，已就地更正**：今天 12-24 名单尚未公布，正处在待 1/1 的窗口，**没有"核查名单结果"这回事**，别按 12/24 去蹲。
- **✅ PR #10 已合并（`2428112`，队友 MichaelQiu 2026-12-20 10:51）**：分支 `codex/cat-gaze-replay-1218`，head 提交 `0adc273 "Resolve MR toolbar gaze before hand rays and reject unstable arcade pinches"`——顶部菜单优先解析眼动、拦截快速扫视造成的街机误选；改 `IslandControlsMR.kt` / `IslandDynamics.kt` / `IslandProbe.kt`，共 **+78/−19**。**main 现为 `2428112`**（本地已 ff 同步）。上一轮「PR #10 有意不合」的判断已被队友实际合并取代，相应更正见 12-18 节。
  - **送审基线不受影响**：Vibe Lab 在审版本仍是镜像 `787fff4` / V0.6.39（送审的是固定 commit 快照，main 前进不会改动已送审基线）。若要把 PR #10 的眼动增强纳入 Vibe Lab 送审，需另走「更新版本」重交——**1/1 名单公布前不动送审**，避免重排审核。
- **官网已提交名单**：473 → **487**（截至 12-24，页面标注"不代表最终审核结果"）。本次自动化展开名单时页面懒加载未渲染全量，未能即时二次确认《猫岛》《清空 · MR》两条目（**以 12-19 已核验在列为准**；如需 1/1 前复核，手动点「展开全部」检索作品名即可，勿据此判定被移除）。
- **✅ B 站投稿已完成（2026-12-24 19:12）**：成片（1080p + 本人音色 F5-TTS 本地零样本克隆解说，6 段逐帧对齐、ASR 转写验证内容全对）已**上 GitHub Release** `cat-island-v0.6.39-build52` → `cat-island-0.6.39-narrated-bilibili.mp4`（不进 git）；原工作区《路演冲刺包》已迁移为仓库 **`docs/猫岛/`**（B站解说稿+两比例封面+镜像README；重名的 PITCH/SCORING/CHECKLIST/verification 按去重保留 `docs/` 权威版）。从 9222 Chrome「本地浏览器存在 1 个未提交的视频 · 继续编辑」恢复草稿，确认封面已为 `cover169.png`（黄昏飞艇 2560×1440）、标题/简介/标签/分区/含AI声明齐全，点「立即投稿」→「稿件投递成功」→「稿件已开放浏览」。**BV 号 `BV1NsSxzdEJD`**（https://www.bilibili.com/video/BV1NsSxzdEJD/ ，2026-12-24 19:12:45 发布），已回填 `docs/猫岛/B站投稿-猫岛解说稿与上传配置.md` §三/§四。旧的自动化卡点（封面编辑器反复不保存 / biliup 护照 -101）已绕过，不再待办。
- **下一步**：B 站投稿收尾已完成；等 **1.1 09:00 决赛入选名单**公布后再定 B 站推广节奏与路演准备；若入选，按 1.9 上海线下路演准备 PPT/演示（见 `docs/PITCH-ROADSHOW.md`、`docs/猫岛/`）。

## 最新交接（2026-12-18）：《猫岛》Vibe Lab 被拒 → 根因修复 → 合并 PR #9（0.6.39 完整版）重交

> 本节针对第二部作品《猫岛》（`contributions/gods-meditation/`，镜像仓 `breath-planet-meditation`）。

- **拒审事实**：Vibe Lab《猫岛》V0.6.14（commit `97912d9`）被评审拒绝，理由「**1、无法正常进行游戏**」，附件为 49 秒录屏 + `aplog.001`（评审设备 logcat，已存 `space pro 比赛/.tmp_qw/medreview/`）。录屏帧显示页面报「**无法打开世界存档**」。
- **根因（从附件日志+录屏坐实）**：默认启动入口 `CatIslandLaunch`（无 `mode` extra 时）走 `SpatialWorldServer.openCityTour`，其 URL `creation/index.html?visit=tour&mode=vr` **不带 `#CreationStore.token`**；而 `CreationStore.serve` 对 `X-World-Session != token` 一律 **403**，web 端 `loadCatalog()` 的 `fetch("state")` 收到 `!ok` 即 throw，被 catch 显示「无法打开世界存档」。`openIsland / openCreation / openUrl` 都带 `#token`，唯独 tour 入口漏带。
- **修复（commit `57d924d`，已并入后续版本）**：① `openCityTour` URL 补 `#CreationStore.token`（与 `openUrl` 一致）；② 打包页 `android/vr/src/main/assets/xr/creation/index.html` 的 `<title>`/`<h1>` 旧名「上帝的冥想」→「猫岛」。曾以 V0.6.15（镜像 `6cfffbd`）重交过一次。
- **合并 PR #9（当天主任务）**：`codex/cat-island-native-mr-0.6.39`（nieao/codex 的 0.6.39 完整版：PICO 原生 MR、双手交互、海边街机、瑜伽房；110 文件 +11.5 万行，含测试与 setup 指南）快进并入 main（**零冲突**，分支已含上述修复）。main = **`ed68504`**，versionCode 52 / versionName 0.6.39。默认入口重写为原生 `SpatialLaunchActivity`（含手势/眼动权限处理），比 token 补丁更根本。
- **同步与验证**：镜像 `breath-planet-meditation` 重 split 后 = **`787fff4f19e12978fc23a017975c7e6932f7d33c`**；origin main 已推 `ed68504`。**全新 clone `:vr:assembleRelease` 实测 BUILD SUCCESSFUL 7m35s**，APK 80.4MB，自定义空间图标（`icon_3d_layer_1.png` 53364B）在包内（`res/e4.png` 精确匹配），assets/xr 64 项。
- **重交状态**：Vibe Lab《猫岛》经「更新版本」入口以 **V0.6.39 / commit `787fff4f…` 重新提交，当前审核中**（V0.6.15 保留为历史版本；版本说明+审核备注已写明修复内容）。
- **遗留注意**：① 本地 Maven 出口（`dl.google.com`/volc）当天多次 TLS 中断，release 验证要靠重试；② bbs.picoxr.com 发帖编辑器在自动化下卡骨架屏，社区帖（SGS 积分活动）需手动发，发完找运营领分；③ **12/18 上海真机**务必验 0.6.39 默认启动路径（原生 MR 入口 + 手势权限首弹窗 + 渡海/街机/瑜伽房能进）——这正是被拒的那条路径，模拟器/云端都不能替代。
- **仓库内版本参考**：`contributions/gods-meditation/RELEASE-0.6.14.md`（0.6.14 发布说明，已过时但保留了镜像同步配方）。
- **按评分标准优化（冲路演入围，`d864447` / 镜像 `fae719e`）**：① 新增镜像仓根 `README.md`（亮点/架构/构建/测试/版本/开源——评委点 GitHub 不再只看到 gradle 文件，服务完成度维度的"开源可二开"加分）；② 新增 `docs/PITCH-ROADSHOW.md`（六维证据映射、5 分钟逐字稿、真机演示流程+离线兜底、评委 Q&A 含「已有作品迭代」规则应答、准入门槛 6 条终检表）；③ `SCORING-CRITERIA.md` §五自评与 `SUBMISSION-CHECKLIST.md` §六/§七 更新至 0.6.39 证据态（Web 侧 **131/131 单测全绿**已实测，27 文件 2.3s）。Vibe Lab 在审版本文案未动（在审中改文案要重交重启审核，不冒险）。
- **PR #11 已合并（`f74730b`，2026-12-19 07:20 前）**：队友 codex 的「PICO 真机素材与入口验收交接」——`docs/evidence/cat-island-0.6.39/`：三张 2560×1440 真机详情图、720p 手机预览 mp4、1080p 真人佩戴实录 28s（GitHub release `cat-island-v0.6.39-build52`）、`verification.txt` 真机事件核对（默认启动 Native stage ready/mode=city、手势授权弹窗复现、渡海自动加载乐园、街机三台、瑜伽房回归全 PASS、70–76Hz、眼动 44ms 误选已定位）。清单 §五已改为「截图与入口验收」。**界面视觉 15 分首次有离线证据**。合并只动 docs/，android/ 树零变化 → 镜像仓维持 `fae719e` 不动；Vibe Lab 送审 commit `787fff4` 与真机 build 52 共用 Git 树 `a6f30c80`（队友已核对）。
- **PR #10 有意不合 →（2026-12-24 更正：已由队友于 12-20 合并 `2428112`，见顶部 12-24 节）**：原计划眼动防误选（44ms 快速扫视捏合拦截）保留为队友下一轮真机复测分支，其 PR 原文明确「请保留当前 Vibe Lab 送审镜像 787fff4 和 0.6.39 安装包」；**实际队友已合并进 main，但送审 Vibe Lab 基线仍是 `787fff4`/V0.6.39，未受影响**。
- **官网状态核验（2026-12-19 07:30）**：spaceprogram-cn.picoxr.com「已提交作品名单」点「展开全部」后，**《猫岛》与《清空 · MR》均在 473 个已提交作品中** ✓。日程：12/19 09:00 提交截止（最终版本锁定用于评审）→ 12.19–12.23 初筛 → ~~12/24 09:00 公布决赛入选名单~~ **（2026-12-24 更正：官网权威为 1.1 09:00 公布决赛入选名单、1.9 上海漕河泾决赛路演，见顶部 12-24 节）**。官网 /api/register 是 create 语义——**不再重复提交**（避免重复登记），截止前材料更新全部经仓库主链接承载（真机证据/镜像 README/路演包均已推送）。
- **B 站投稿（2026-12-19）**：28s 真人佩戴实录 + **本人音色克隆解说**（F5-TTS MLX 本地零样本，参考音 `你的原声参考.wav`，6 段逐帧对齐，ASR 转写验证内容全对）成片完成：`space pro 比赛/.tmp_qw/bilibili/cat-island-bili-narrated.mp4`（1080p/27.5MB）+ 解说稿与投稿配置在 `space pro 比赛/路演冲刺包-20261218/B站投稿-猫岛解说稿与上传配置.md`。**自动化投稿卡在封面**：视频+元数据（标题/简介/标签/分区/含AI声明）已填入 9222 Chrome 的投稿草稿页，封面编辑器注入/AI生成确认反复不保存，biliup-rs cookie 登录被护照 API 拒（-101）。**差人工 20 秒**：该草稿标签页点添加封面（推荐帧/AI/cover169.png）→ 立即投稿。BV 号待回填。

## 历史交接（2026-12-15）：《清空 · MR》主线

> 更新：2026-12-15 · 仓库：https://github.com/cpufreestyle/breath-planet
> 面向：换到 Windows 电脑后继续开发 / 现场真机测试的人

## 最新交接（2026-12-15）：工程目录统一到 breath-planet（已复验，已提交 86f3c8a）

- **仓库目录**：项目从 `/Users/a1-6/AI Shared/repo/space pro 比赛` 改名为 `/Users/a1-6/AI Shared/repo/breath-planet`（使用程序/仓库名），旧路径已不存在；Gradle 工程入口仍是仓库内的 `space-pro/`，顶层没有 `./gradlew`。
- **残留清理**：顶层旧 `app/` 只剩两个图标，已移入本地忽略的 `.trash/migrated-app-20261214/` 并附 `MANIFEST.txt`；同名图标仍保留在 `space-pro/app/src/main/res/drawable/`。迁移记录见 `docs/DIRECTORY-MIGRATION.md`。
- **镜像同步配方**：`README.md`、`space-pro/README.md` 的 `git subtree split` 前缀从 `--prefix=app` 改为 `--prefix=space-pro`，旧 `--prefix=app` 已标为作废。
- **构建复验（新路径）**：在 `breath-planet/space-pro` 执行 `./gradlew --no-daemon :app:testDebugUnitTest :app:assembleDebug` → `BUILD SUCCESSFUL`；11 个测试类、**63/63 单测全绿**（0 失败 0 错误 0 跳过）。仅有 `SortScene.kt:664` 的 `enabled` 弃用警告和 `SpatialAudioBus.kt:229` 恒真条件警告，均为历史遗留。
- **候选 APK**：`space-pro/app/build/outputs/apk/debug/app-debug.apk`（45 MB），SHA256 `89a7fdcd4b94b9253fea6b8715ac70ff0faf66d72725ab7d0eddc7a40cc8f134`。
- **Git 状态**：本轮已提交为 `86f3c8a`（本地 `main`，领先 `origin/main` 1 个提交，未推送）；该提交只含 `README.md`、`space-pro/README.md`、`docs/HANDOVER.md`、`docs/DIRECTORY-MIGRATION.md` 和顶层旧 `app/` 两个图标的删除，不改变业务逻辑。`device-test/BreathPlanet-MR-device.apk` 仍未覆盖。

## 最新交接（2026-12-08）：目录搬迁 + 音频杂音修复 + 模拟器虚拟机跑通（已提交 3aff98d，真机待验）

- **仓库已同步**：`main...origin/main` 0/0，HEAD `3aff98d fix(audio)`。本轮含两次提交：`2d51f83` 目录搬迁（`app/` → `space-pro/`、`godot/` → `openxr/`，129 个纯重命名，`SortBoxLayout` 因内容更新记为删除+新增）、`a981db5` 远端复合图标修复已快进并入（本地 `icon_3d_layer_1.png` / `icon_3d_sdf_1.png` 与远端 MD5 一致）。`README.md`、`docs/*`、`build.sh`、`scripts/*` 的路径引用已全部同步。
- **音频杂音修复（`3aff98d`）**：用户实测「声音有些杂音」。定位为三处：①短音效起音爆破——`item_pick` 首样本 0.095、`item_sort` 0.160 直接跳入，峰值顶到 0.996(0dB)；②`breath_pad` 每装一件就阶跃改速（1.0→0.909→0.833…），变速点出锯齿声；③回退链 `AudioBus` 用 44.1kHz 与空间素材 48kHz 不一致。修复：生成脚本 `scripts/gen_audio_assets.py` 加 raised-cosine 起音淡入(5ms)+收尾淡出(12ms)、谐波归一、琶音段间 4ms 淡化、峰值压到 0.44–0.57（-5～-7dB），并补上此前未纳入生成的 `star_chime.wav`；播放端 `setPadSpeed` 只登记目标速率，`updatePadSpeed(dt)` 每帧以 tau=0.8s 平滑跟随（`BreathApp.driveBreath` 每帧驱动），日志记 `BREATH_PAD speed=… ok=true smoothed`；`SAMPLE_RATE` 44100→48000。验证：模拟器自动回合 `SORT_END 32/32 elapsedSec=99`、无 FATAL。**听感杂音仍需真机复听，不要宣称已消除。**
- **模拟器虚拟机跑通（`BreathPlanet_AVD`）**：`pico-cli emulator start` 走快照恢复必崩（`FATAL in validateRequiredHandle err 4300000000: performBindImageMemory`，ANGLE/Vulkan 外部内存绑定，与代码无关）。 workaround：备份 `~/.pico/avd/BreathPlanet_AVD.avd/config.ini` 后设 `fastboot.forceColdBoot=yes`，用 `pico-cli` 托管参数（`-gpu angle_indirect -sysdir ~/Library/PICO/sdk/6.3/emulator/system-images/system-images`，环境 `ANDROID_AVD_HOME=~/.pico/avd`、`ANDROID_SDK_HOME=~/.pico`、`ANDROID_SDK_ROOT=~/Library/PICO/sdk/6.3/emulator/system-images`）拉起，15s 进系统（`Boot completed in 15021 ms`）。注意：直调 emulator 时设 `ANDROID_SDK_ROOT` 到系统 Android SDK 会找不到 `kernel-ranchu`；`-sysdir` 多一层 `system-images/system-images` 会找不到 backing `vendor.img`。虚拟机要用 `tmux` 常驻（`tmux new-session -d -s picoemu`），后台 `&` 进程会随 exec 会话退出。设备 `emulator-5554`：Android 16，`Pico/swan/pico_spaceos_emulator_arm64:16/BQ2A.260122.002-BP2A.250705.008`。
- **Pico Pro 候选包模拟器验证**：`space-pro/app/build/outputs/apk/debug/app-debug.apk`（45.3MB，SHA256 `095b2a6a9627740fb83693e980299521ce3cdd23e8e318ecd22a6b90accdc777`；含本轮音频修复，旧值 `b390a4d3…`/`bf98b7e1…` 已作废），`./gradlew --no-daemon :app:testDebugUnitTest :app:assembleDebug` BUILD SUCCESSFUL，**63/63 单测全绿**。`install -r` 成功，`HAND_TRACKING`/`SPATIAL_DATA` 均 granted。无参冷启动：`HUD_MOUNT attached`、`TEMPLATE_LEFTOVERS hidden=[Cube]`、`SHELL_APPLIED nodes=49 materials=38 hidden=11 alpha=0.28`、`BOX_LEFT_SHEETS culling=NONE meshes=23`、`SORT_BOXES model=open_top labels=4`、`BOX_LAYOUT overlaps=0`、`ANCHOR_APPLIED`；`interact.act` 点「开始」后 `poseAvailable=true phase=Sorting`；自动回合 `breath_auto_stage+breath_auto_round` → `SORT_END sorted=32/32 elapsedSec=112`（修复前包）/ `99`（修复后包）。完整日志 `logs/pico-emu-breath-20261208.log`（`.gitignore` 的 `logs/*.log`，不入库）。交付包 `device-test/BreathPlanet-MR-device.apk` 仍是旧包（SHA256 `d0dbae6b…`），真机验收通过前不要覆盖。
- **模拟器卡顿（已定位，非 App 问题）**：guest 帧率 18～50 FPS 跳动（`SPACE_TICK` 每 300 帧换算），无 FATAL。主机侧 load average 26（M5/10 核），QEMU 约 400% CPU，`WindowServer`/`LoginItems` 同抢核，内存仅剩 ~179M 空闲。`com.pico.spatial.runtime` 占 guest 196% CPU，本 App 仅 31%。这是模拟器软件渲染的已知路径，**不代表真机 FPS**；不测时停掉 `tmux picoemu` 即可释放。
- **Quest 3（`openxr/`，未动）**：上次已部署 `device-test/BreathPlanet-Quest3.apk`（`com.spatialfab.app.xr.quest` v1.1）并验证冷启动进 `FOCUSED`、`hands=true`。当前设备 `{{SERIAL_x5f0vskj}}` 在线但休眠未佩戴（`mWakefulness=Asleep`），无新帧日志。手部交互、透视和帧率仍未做佩戴验证。注意：Kotlin Spatial 包（`com.pico.spatial.*`）**装不上 Quest 3**，要用 `openxr/` 的 Godot 导出。
- **PR 合并收口（2026-12-10，已实测）**：**#5 nieao《上帝的冥想》v2 已合并**（合并提交 `b086334`，183 文件 +39625，`contributions/gods-meditation/` 纯新增，零删除/零修改主线）。合并前本地 `git merge --no-commit` 试合并确认 `Automatic merge went well`、无冲突；合并后 `main` 的 `contributions/` 树与 #5 head 逐文件一致，`space-pro/`、`openxr/`、`docs/`、`device-test/` 主线目录零改动，`space-pro` 强制重跑单测 **11 个测试类 63/63 全绿（0 失败 0 错误 0 跳过）**。**#3 被自动一并合入且无法再关闭**：#5 的分支 `contribution/nieao-meditation-v2-rally` 本身构建在 #3 的分支 `contribution/nieao-meditation-064` 之上（#3 head `54bcb1d` 是 `origin/main` 的祖先），GitHub 随 #5 合并自动把 #3 标为 MERGED。已核实 **#3 的文件集合是 #5 的严格子集**（`comm -23` 为空），两者路径零重叠，`main` 中不存在重复或被覆盖的残片——**不是两份作品并存，只是同一作品的新版取代旧版**，符合原定「二选一」意图。仓库现为《清空 · MR》+《上帝的冥想》双作品结构。
- **剩余开放 PR**：仅 **#4 `feat(mr-breath-and-stage`**（`hhhh124hhhh`，`mergeable=false` / CONFLICTING，37 文件改主线核心 `RoomShell`/`RelicStory`/`PointerVisuals`，基于旧 `app/` 路径与已搬迁的 `space-pro/` 不兼容；PR body 的 test plan 全未勾选、单测命令仍是旧路径 `cd app`）。**维持不代解**：解冲突等于本仓库盖章承担未验证代码（上次 PR #1 曾删核心状态机 +125 行测试），须原作者在分支上 rebase 到 `space-pro/` 并自测通过后再评估。
- **#4 与协作者合并权限的结论（已证实）**：`hhh124hhhh`、`nieao` 在 `cpufreestyle/breath-planet` 都是 Collaborator（`push+triage+pull`，非 admin/maintain），`main` 无分支保护——协作者**可以直接推 main、也能点合并自己或他人的 PR**（GitHub 不区分「谁提的 PR」）。他们合 #5 只会多一个 `contributions/` 目录，不动《清空》代码；但 **#5/#3 与 #4 互斥**：#4 的 `feat/mr-breath-and-stage`（2 提交：`a9fdefb` MR 真实房间 + `89750de` 敞口木箱/纸灯）是 `CONFLICTING/DIRTY`、37 文件基于旧 `app/` 路径，合并 #5 后路径结构不变，#4 的 rebase 难度不变（仍需按 `app/`→`space-pro/` 映射解冲突+重测）。路径无关性不等于无风险：#4 须原作者在分支上 rebase 并自测（PR body 的 test plan 全未勾选，包括单测命令还是旧路径 `cd app`），**不要由管理员代解 #4 冲突**——解冲突等于本仓库盖章承担未验证代码，且上次 PR #1 曾删核心状态机+125 行测试。结论：放行 #5 合并不影响 #4 的技术可合并性，但「协作者自己就能合」指没有审批闸门，#5 合入前没有构建验证，风险由仓主承担。
- **仍未验证（真机必做）**：`DEVICE-CHECKLIST.md` 第 8/9 节——开口箱外观（看得到箱底）与中文标签、箱口正上方松手直接入箱、不穿墙、非箱口就地放下、MR 桌面 `table=tracked/fallback`、空间音频方位、透光透出真房间、坐姿舒适度与文字可读性、真机 FPS、手柄射线精度、音频杂音复听。模拟器自动回合只证明逻辑与计数闭环，不冒充手势验证。

## 最新交接：四箱改开口箱 + 松手直接入箱（已单测验证，模拟器环境阻塞，真机待验）

- **问题**：上一版四只箱子是封顶彩色方块，肉眼看不出"箱口"，松手只会原地放下，必须再一次注视+捏合才能装箱，和「把遗物放进箱子」的直觉不符。
- **修复**：`SortBoxLayout.kt` 改为 5 块板（底板 + 四面墙）拼出真正的开口箱，`SortBoxVisuals.kt`（新文件）生成共享网格/材质的箱体 + 箱前中文标签贴图；`SortScene.kt` 的 `updatePlacementPreview` 在手持物位于箱口正上方时，直接在箱口画暖金轮廓（不再只在原地画），`dropInto` 改两段动画（先对齐箱口上方，再落入箱底）；`BreathSpace.kt` 松手时若命中箱口直接调 `BreathApp.sortInto`，不需要二次捏合。瞄准射线、注视+捏合拾取、单手释放、暖金双环均未改动。
- `SortBoxLayout.acceptsDrop` 改用**视觉中心**（而非 relic pivot）判定落点，并按箱口尺寸和底部高度区间判断，新增 5 条 `SortBoxLayoutTest`（视觉中心判定、过墙/过高/过低不算入箱、开口能接住居中落点、四箱与地板/相互间隙）全部覆盖。
- 验证：`./gradlew --no-daemon :app:testDebugUnitTest :app:assembleDebug` → **BUILD SUCCESSFUL**，单测 **63/63 全绿**（含新增 5 个 `SortBoxLayoutTest`）。`compileDebugKotlin` 仅有 2 条历史遗留警告（`SortScene.kt:664` 的 `enabled` 已弃用 API、`SpatialAudioBus.kt:217` 恒真条件），均不在本次改动文件内，未处理。
- 当前本地 Debug 候选包：`space-pro/app/build/outputs/apk/debug/app-debug.apk`（45.3MB），SHA256 `095b2a6a9627740fb83693e980299521ce3cdd23e8e318ecd22a6b90accdc777`（含 2026-12-08 音频修复；旧值 `b390a4d3…` 已作废）。
- **模拟器环境阻塞**：`pico-cli emulator start --avd BreathPlanet_AVD` 启动即崩溃退出，日志 `FATAL in validateRequiredHandle, err code: 4300000000: performBindImageMemory:memory`（本机 Vulkan/ANGLE 问题，与本次代码改动无关，此前已出现过同样崩溃）。按约定**未删除 AVD**，未能在模拟器上跑通装箱回归或截图。
- **真机未验证**：`adb devices -l` 只检测到一台 `tcl_m7642`（普通手机），当前环境没有连上 PICO 设备，未能完成无参数冷启动、`BREATH_`/`SORT_BOXES`/`ITEM_SORTED` 日志抓取和真实注视捏合手感验证。
- OpenXR/PICO4/Quest3 对照实现（`openxr/`）完全独立，未受影响：`Godot --headless --path openxr --script res://tests/sorting_room_smoke.gd` → `OPENXR_SMOKE checks=15 failures=0`。
- **未覆盖 `device-test/BreathPlanet-MR-device.apk`**：按既有约定，真机验证通过前不替换交付包。真机复验请安装上方候选包，重点看四只箱子是否呈现开口（能看到箱内底部），手持遗物移到箱口上方时是否出现暖金轮廓，松手后是否不需要二次捏合即可入箱，然后再覆盖交付包并同步两份文档的 SHA256。

## 最新交接：MR 寻物（已有模拟器验证，真机待验）

- 空间 HUD 新增「MR 寻物」，开局前可切换，关闭时恢复原房间。开启后隐藏虚拟房间壳体，当前遗物依次出现在正前桌面、左前、右前、侧方；未识别到桌面时回退到正前近地落点。
- `SpatialAudioBus` 用 48 kHz 单声道 file 源在目标遗物视觉中心发出提示音。周期跟随 `BreathMetronome`；注视命中即停声并亮暖金双环，装箱后切到下一件。拾取仍靠注视后捏合，用拿起物品的同一只手松开放置，无可见瞄准射线。
- 拿起时，淡金轮廓与松手落点共用表面判定；`SortScene.updateCarry` 仍按包围盒夹紧桌面高度。模拟器记录 `BOX_LEFT_SHEETS culling=NONE meshes=23`；双面实际观感待真机确认。
- **白块修复**：`room.glb` 场景根节点里混了一个 Blender 默认立方体 `Cube`（2×2×2 米、无贴图灰色材质，不在 `room` 子树内，与壳体透光/碰撞体无关），`SortScene.attachRoom` 新增 `TemplateLeftovers` 名单在挂载模型前隐藏它；模拟器截图确认白块消失。顺带把地板（`Material_0`）、里屋地面（`Material_4`）从不透明组改成半透明组，使「透过墙看到真实房间」时地板也透光，不被整块灰板挡住；地毯等小摆件仍保持不透明。
- 当前本地 Debug 候选包：`space-pro/app/build/outputs/apk/debug/app-debug.apk`（47,330,660 字节），SHA256 `b431c707996b917ec70aadf9d707e3455a103cb57faaee438a9f1762723ee64b`（白块修复包，已被上方最新候选包取代）。`testDebugUnitTest` 60/60 全绿，`assembleDebug` 成功。PICO 模拟器恢复快照时出现 Vulkan 错误并退出，当前候选包未重跑模拟器验证。
- 上一版候选包（SHA256 前缀 `7b5f1cff`）在 PICO Emulator 6.3.0 验证了无参数冷启动、`table=fallback` 和白块消失。原房间自动回合 `SORT_END sorted=32/32 elapsedSec=98`；MR 首件以虚拟注视和确认验证，命中后一整拍内不再提示，装箱后切到下一件，前后两件的 `MR_CUE xyz` 均与各自的 `MR_TARGET_POSITION emitter` 一致。FPS 工具判定模拟器不适用，未取样。
- **未覆盖 `device-test/BreathPlanet-MR-device.apk`**：它仍是下文的旧基线包，不含本批功能。真机复验请安装上述候选包，按 [验收清单](DEVICE-CHECKLIST.md#8-mr-寻物候选包) 确认真实桌面、双耳方向感、捏合松手放置和渲染效果后，再覆盖交付包并同步两份文档中的交付包 SHA256。

## 零、先读这段（2026-12-04 重大变更）

**项目已从「呼吸星球」切换为「清空 · MR」**，这是 PR #1 合并后的主线，不是支线。

| | 呼吸星球（旧） | 清空 · MR（当前 main） |
|---|---|---|
| 玩法 | 60 秒呼吸 + 点 6 颗星 | 32 件遗物分类装箱（留下/捐赠/回收/丢弃） |
| 状态机 | `BreathGameState.kt`（已删除） | `SortGame.kt` |
| 场景 | `BreathScene.kt`（已删除） | `SortScene.kt` + `room.glb` |
| 容器 | Stage 单容器 | 三态：planar HUD + Stage + 体积窗手账 |

**明天真机测试用的是「清空 · MR」**。如果看到任何文档还在讲呼吸星球/点星，那是旧文档，以本文件为准。

**已归档的旧基线包（复验 MR 寻物请用上方候选包）**

```
device-test/BreathPlanet-MR-device.apk
45.6 MB · SHA256 d0dbae6b412b4b50ae0298ad54cc0417da74bd83d2a6bdd2f9d89abb9358e2b7
源版本 b8baa4d（main，2026-12-05 07:30，含 PR #2 呼吸节拍）
```

> ⚠️ `device-test/BreathPlanet.apk`（32.9MB，12-03 17:01）和 `device-test/MinimalXR.apk`
> 都是**呼吸星球时代的旧包**，明天不要用。`BreathPlanetXR-*.apk` 是 Godot 跨平台支线，也不是明天的包。

**真机验收清单以 `docs/DEVICE-CHECKLIST.md` 为准**（Windows 侧 12-04 11:10 出品，已按清空·MR 写好）。

## 一、项目是什么

「清空 · MR」：玩家站在自己家客厅，面前浮着一位故人住过的旧房间。
墙是半透明的，真实房间从墙后透进来。注视拿起 32 件遗物，分进四只箱子。
每放一件，屋子暗一分；32 件放完，灯全灭。

PICO Space Program 2026 参赛项目，**PICO Spatial 空间应用赛道**
（Kotlin + PICO Spatial SDK 6.3.4 + Jetpack Compose）。

## 二、当前状态（2026-12-04 21:00 实测）

### 已验证 ✅

| 项 | 证据 |
|---|---|
| 构建 + 单测 | `assembleDebug` 成功；**27/27 单测全绿**（AudioBus 4 / RoomAnchor 7 / SortGame 9 / RoomShell 6 / Example 1） |
| 装进 PICO Emulator 6.3.0 并运行 | 无 FATAL |
| **XR 位姿可用** | `SPACE_TICK ... poseAvailable=true`（**606/609 条 tick**）← 旧版一直是 false。注意 `XR_READY` 只打一次，可能是 `false`，判据要用 tick |
| HUD 挂载 | `HUD_MOUNT id=breath_hud state=attached pos=0,1.35,-1.2` |
| 空间音频 | `SPATIAL_AUDIO ready=true sources=4 via=file`，`SPATIAL_PLAY room_tone(loop) playing=true` |
| **自动一轮跑完 32/32** | `ITEM_PICKED` → `ITEM_SORTED` → `SORT_END sorted=32/32 elapsedSec=101` |
| 环境随进度变暗 | `env=0.748 → 0.35`，`ROOM_TONE sorted=32/32 vol=0.082` |
| 模型加载 | `MODEL_LOADED crystal_0/1/2 elapsedMs=2970/898/2568` |
| 壳体透光参数 | `SHELL_APPLIED nodes=44 materials=36 hidden=8 alpha=0.28`（节点数应为 44，此为旧基线包数值，候选包的最新壳体参数见「最新交接」） |
| **多窗口** | HUD 点「▣ 遗物手账」→ `WINDOW_OPEN id=breath_album`，手账列出 32 件及去向 |
| **静音开关** | 「有声 · 点击静音」→「已静音 · 点击恢复」（`pico-cli interact` 实测翻转） |
| 连续两轮 | 两次冷启动均 `sorted=32/32`，0 次 `FATAL EXCEPTION` |
| 帧率（仅参考） | SPR FPS 16–66，`GPU 0%`，模拟器软件渲染，**不代表真机** |
| **呼吸节拍（PR #2）** | `BREATH_METRO sorted=0 period=4.00 speed=1.000` → `sorted=31 period=16.40 speed=0.244`，`BREATH_PAD speed=… ok=true` |

### 未验证 ⚠️（只能真机做）

1. **房间 3D 在真机上是否正常显示**。模拟器上画面冻结在首帧（已确认是模拟器 SPR 侧问题，
   官方示例级最小复现同样冻帧，不是业务代码）。
2. **壳体透光是否真的透出真房间**（本作品「为什么必须是 MR」的立身之本）。
3. **拿起/放下遗物是否跟手**、放进箱子是否消失（模拟器上不动）。
4. **手柄射线精度**（模拟器只有固定映射，不能代表真机手感）。
5. 坐姿舒适度、文字可读性、空间音频方位感。

### 明确没做 ⛔

大模型、联网、登录、排行榜、手势追踪（第二版）、体感/呼吸检测、健康数据采集。

## 三、仓库结构

```text
space-pro/               ← Space Pro 原生工程（Kotlin，PICO Spatial SDK 6.3.4）
  app/src/main/java/com/spatialfab/app/
    game/SortGame.kt          ← 纯函数状态机（32 件遗物分类，核心规则只动这里）
    game/SortScene.kt         ← 3D 装箱场景（room.glb + 遗物 + 四只箱）
    game/BreathApp.kt         ← 跨容器共享状态单例（三棵 Compose 树读写同一份）
    game/IPointerSource.kt    ← 输入源抽象（眼手射线 / 手柄 trigger）
    game/AudioBus.kt          ← 平面音频（失败降级用）
    game/SpatialAudioBus.kt   ← 空间音频（SDK AudioResource，失败自动降级）
    game/RoomShell.kt         ← 壳体透光改造（材质改 TRANSPARENT + 隐藏平面装饰）
    game/RoomShellNodes.kt    ← 44 个壳体节点表
    game/RoomAnchor.kt        ← 地面锚定（把房间落到真实地板）
    game/EventLog.kt          ← 统一日志（BREATH_* 事件）
    content/HomePage.kt       ← planar HUD
    content/RelicAlbum.kt     ← 遗物手账（体积窗，3D 玻璃箱）
    content/BreathSpace.kt    ← Stage（Full Space）容器
  app/src/main/assets/
    models/room.glb           ← 8.6MB，减面 88% 后的房间
    models/crystal_*.glb      ← 遗物模型
    audio/*.wav               ← room_tone / item_pick / item_sort 等
openxr/                  ← PICO 4 / Quest 3 的共享 Godot 工程
device-test/             ← 现场测试包
docs/DEVICE-CHECKLIST.md ← ★ 真机验收清单（以此为准）
docs/HANDOVER.md         ← 本文件
scripts/                 ← 音频生成、Windows 构建/模拟器脚本
```

## 四、换 Windows 电脑后怎么继续

### 4.1 环境准备

| 工具 | 版本 | 说明 |
|---|---|---|
| JDK | **17** | 必须 17。其他版本 Kotlin 编译报 `IllegalArgumentException` |
| Android SDK | Platform 35 + sources 35 + build-tools 35 | `pico-cli doctor` 会检查 |
| Gradle | 8.13（wrapper 自带） | 首次下载慢，可换镜像 |
| PICO CLI | 1.0.0+ | `npm i -g @picoxr/pico-cli` |
| pico-cli setup | — | `pico-cli setup --agent-tool codex --region cn` |

### 4.2 构建主 Demo

```powershell
powershell -ExecutionPolicy Bypass -File scripts\build-win.ps1 -Install -Launch
```

或手动：

```powershell
cd space-pro
$env:JAVA_HOME = "C:\Program Files\Microsoft\jdk-17.0.18.8-hotspot"
$env:ANDROID_HOME = "D:\android-sdk"
.\gradlew.bat :app:assembleDebug
.\gradlew.bat :app:testDebugUnitTest    # 当前工作区基线 60/60
```

产物：`app\build\outputs\apk\debug\app-debug.apk`（约 45.6MB）

### 4.3 Windows 模拟器（三个坑，脚本已处理）

```powershell
powershell -ExecutionPolicy Bypass -File scripts\emulator-win.ps1
```

脚本解决的坑：

- **两份 adb 抢 5037 端口** → 设备一直 offline。脚本强制用模拟器自带的那份 adb。
- **Vulkan ICD 枚举不到** → guest 拿不到硬件 Vulkan，`com.pico.spatial.runtime`
  报 `Failed to find required compute queue families` 直接 abort。脚本用
  `VK_DRIVER_FILES` 只给子进程挂硬件 ICD（不写注册表、不装驱动）。
- **`hardware-qemu.ini.lock` 是目录** → `rm -f` 删不掉，emulator 无日志退出。脚本用
  `Remove-Item -Recurse -Force` 清。

> 模拟器已知限制：3D 舞台画面会冻结在首帧（SPR 持续 skip blit）。
> **已用官方示例级最小复现确认是模拟器侧问题，不是业务代码**。
> 因此模拟器只能验证日志链路与自动一轮，画面效果必须真机看。

### 4.4 Godot / OpenXR 版

当前 PICO 4 与 Quest 3 候选包共用整理场景，打包与真机验收见 [OpenXR 指南](PICO4.md)。以下模拟器结果是旧六星体验的历史记录，不是当前候选包的真机结果。

本机已装 **Godot 4.7.1**（自带 OpenXR 核心，不用升级），OpenXR vendors 扩展用
`4.3.1-stable`（要求 `compatibility_minimum = 4.4`，4.7.1 满足）。

```bash
# 1) OpenXR 扩展（已装在 openxr/addons/godotopenxrvendors/）
# 2) 导出模板（约 1GB），装到：
#    ~/Library/Application Support/Godot/export_templates/4.7.1.stable/
# 3) 导出旧六星体验（可选，仅保留 PICO OS 6 预设）
/Applications/Godot.app/Contents/MacOS/Godot --headless --path openxr \
  --export-debug "Android PICO OS 6" ../device-test/BreathPlanetXR-pico.apk
```

**模拟器实测（PICO Emulator 6.3.0，emulator-5554）**

```text
OpenXR: Created instance for OpenXR 1.1.54
OpenXR: Running on OpenXR runtime:  Pico XRRuntime()   122.0.65537
BREATH_ XR_READY runtime=OpenXR use_xr=true
BREATH_ CONE hit star=-1 angle=6.8deg   ->  BREATH_ ROUND_START seconds=60
BREATH_ CONE hit star=1  angle=3.3deg   ->  BREATH_ STAR_HIT index=1 lit=1/6 source=xr_cone
```

APK 内已确认含 `lib/arm64-v8a/libgodotopenxrvendors.so`（PICO vendor 扩展）
与 `libopenxr_loader.so`。**PICO 与 Quest 两个包都是标准 OpenXR，不依赖任何厂商专有 SDK。**

**导出卡过的三个坑（已解决，别再踩）**

1. **「未在项目中安装 Android 构建模板」** —— 根因是 `export_presets.cfg` 里写了
   `gradle_build/gradle_build_directory`。Godot 源码
   `ExportTemplateManager::get_android_build_directory()` 一旦该值非空，就去
   `<该值>/build/` 找模板、`<该值>/` 找 `.build_version`，与 `res://android/build` 对不上。
   **解法**：删掉这个覆盖项，回到默认 `res://android` 布局。
2. **vendor `.so` 没进 APK** —— OpenXR vendors 是「编辑器插件」，靠导出预设里的
   `xr_features/enable_pico_plugin=true` 才会注入对应 AAR（PICO 预设只开 pico，
   Quest 预设只开 khronos/meta，不能同时开）。
3. **重复注册 `Attempt to register extension class ... already registered`** ——
   AAR 里已自带 `assets/addons/godotopenxrvendors/plugin.gdextension` 和
   `jni/*/libgodotopenxrvendors.so`。**不要再手动把 `.so` 复制到 `addons/` 下**，
   否则同一个 so 会被加载两次。

> **不要删 `plugin.gdextension` 里的平台库条目**（`windows.*` / `linux.*` / `android.*`）。
> `android_aar_plugin = true` 已经让 Godot 在 Android 导出时跳过这个文件，
> 条目留着不影响 APK，但删掉会让 **Windows / Linux 桌面的编辑器加载不了插件**。

**Godot 版特有的两个必改点**

1. **必须设 `get_viewport().use_xr = true`**，否则 OpenXR 每帧刷
   `No viewport was marked with use_xr, there is no rendered output!`（811 条/次）。
2. **`XRController3D` 在 4.7 没有 `get_tracking_status()` / `has_tracking_data()`**，
   追踪状态要用基类 `XRNode3D.get_has_tracking_data()`。

**容错拾取（cone pick）**：纯射线拾取对手柄精度太敏感（模拟器上点第一颗星会差 0.1 米）。
已加锥形最近拾取：射线未命中时，在 `CONE_PICK_ANGLE_DEG = 12°` 锥角内选夹角最小的目标；
回合未开始时「开始」按钮优先。**这个容错对真机同样有价值**（手抖一点也能点中）。

## 五、旧基线真机测试流程（PICO Space Pro / OS 6）

**权威清单：`docs/DEVICE-CHECKLIST.md`**（Windows 侧出品，已按清空·MR 写好）。
本节只补三件它没覆盖的事。

### 带什么

| 文件 | 用途 |
|---|---|
| `device-test/BreathPlanet-MR-device.apk` | **唯一要装的包**，45.6MB |
| 备用 USB 数据线 | 传输不稳时换线 |
| 配好 adb 的电脑 | 装包 + 抓日志 |

**不要带/装**：`device-test/BreathPlanet.apk`、`MinimalXR.apk`（呼吸星球旧包）、
`BreathPlanetXR-*.apk`（Godot 支线）。

### 装包与启动

```bash
adb devices -l                       # 必须是 device，不是 unauthorized
adb install -r device-test/BreathPlanet-MR-device.apk
```

**推荐先跑自动一轮**（不用手玩，直接能录屏）：

```bash
adb shell am start -n com.spatialfab.app/.platform.LaunchActivity \
  --ez breath_auto_stage true --ez breath_auto_round true
```

自动一轮约 95–120 秒跑完 32 件。日志看到
`STAGE_AUTO_ROUND reason=round` 说明是舞台内那份在跑（HUD 看不见也能跑完）。

手动玩：`adb shell am start -n com.spatialfab.app/.platform.LaunchActivity`

### 一到场先看三行

```bash
adb logcat -v threadtime | grep BREATH_
```

| 日志 | 通过标准 | 不通过怎么办 |
|---|---|---|
| `XR_READY spatial=true ... poseAvailable=true` | **`poseAvailable=true`** | `false` 就记下 `raw=[...]` 内容，回来改 `IPointerSource.kt` |
| `HUD_MOUNT id=breath_hud state=attached` | `attached` | `missing` 就用自动模式录屏，别在 HUD 上耗 |
| `SHELL_APPLIED nodes=44 materials=36 hidden=8 alpha=0.28` | 节点数 **44** | 少于 44 = 透光没生效，记下来 |

> 模拟器上 `poseAvailable` 已实测为 `true`，这是比呼吸星球版明显的进步。

### 现场可调项（不用重打包）

```bash
# 壳体透明度，0.15~0.35 之间试，觉得太透就调大
adb shell am broadcast -a com.spatialfab.app.SHELL --ef alpha 0.2
```

### 时间分配（按 DEVICE-CHECKLIST 的验收项走）

| 时间 | 做什么 | 过关标准 |
|---|---|---|
| 0–15 min | 连线、装包、冷启动、看三行日志 | `poseAvailable=true`，HUD `attached`，`SHELL_APPLIED nodes=44` |
| 15–45 min | 自动一轮完整跑完 + 录屏 | `SORT_END sorted=32/32`，灯逐盏熄灭，`env` 降到 0.35 |
| 45–80 min | 手动玩：拿起→装箱→手账玻璃箱 | 物件跟手、放进箱子消失、手账标了去向、多窗口共存 |
| 80–100 min | 测模拟器替代不了的：透光、空间音频方位、瞄准难度 | 透过墙能看到真房间；声音从箱子方向来 |
| 100–120 min | 停止改动，录屏留证据 | 一段完整录屏 + `breath-device.log` + 头显系统版本 |

**最重要的取舍：第一次成功跑完就先录一条。** 别等「全部修完」。

### 已知风险（不是 bug，不用报）

- Full Space 下平面悬浮窗可能不显示，HUD 会出现在场景内（视线前上方面板）——设计内兜底。
- 手账窗可能在视野侧面，需要转头找。
- 首次加载房间模型要十几秒，HUD 会提示"稍候再开始"。
- 小件（奖章、车票根）本就难瞄，连续瞄不中就先换大件验证主流程。

## 六、踩过的坑（别再踩）

1. **`SpatialView` 用视图归一化坐标，不是世界米制。** 原点在视图几何中心，
   量级与视图尺寸同阶（官方样例用 0.3 / 0.38）。把球放在 `z=-1.2` 会被整层裁掉，
   画面只剩 HUD。
2. **Stage（Full Space）里 2D Compose 不会自动显示。** 必须按官方 stage 模板，
   把 `AttachmentPanel` 生成的实体 `content.addEntity()` 挂进 3D 场景。
3. **别在 tracking 监听器里长期持有场景 Entity 引用。** 场景重建后引用失效，
   native 层会刷 `Entity ... invalid at nativeConvertPositionFrom`。
   正确做法：监听器只存原始世界坐标，坐标转换放到使用点做。
4. **空间音频的 assets 通道在模拟器上拿不到 fd**（`INVALID_ARGS / Illegal file type`），
   要退回 file 通道：素材拷到 cacheDir，由应用进程 open 出 fd 再交给服务。
5. **空间音频采样率必须是 16kHz 的整数倍**（用 48kHz）。44.1kHz 会被空间运行时拒掉。
6. **PICO 的 `Switch` 组件不接收空间射线 tap。** 换成普通可点按钮。
7. **`SpatialView(attachments=...)` 在 Emulator 6.3.0 上不渲染**，HUD 改用普通 Compose 覆盖层。
8. **模拟器截屏是 VST 摄像头视角，不渲染虚拟层** —— 看到「只有房间」不代表 HUD 没渲染，
   用 `pico-cli interact query` 查控件。

## 七、待办

- [ ] **明天 10:00 真机测试（PICO Space Pro / OS 6）** —— 按 `docs/DEVICE-CHECKLIST.md` 逐项勾
- [ ] 真机确认 `poseAvailable=true`、`HUD_MOUNT state=attached`、`SHELL_APPLIED nodes=44`
- [ ] 真机录屏：自动一轮 32/32 + 手动拿起装箱 + 手账玻璃箱
- [ ] 透光是否真的透出真房间（本作品「为什么必须是 MR」的立身之本）
- [ ] 把现场问题回填到 `docs/DEVICE-CHECKLIST.md` / 新建 `docs/DEVICE-FINDINGS.md`

### 已完成

- [x] **PR #1 已合并**（`hhhh124hhhh`，12-03），项目主线切换为「清空 · MR」
- [x] 主线构建 + **27/27 单测全绿**
- [x] 模拟器自动一轮跑完 `SORT_END sorted=32/32 elapsedSec=101`
- [x] 模拟器确认 `poseAvailable=true`（旧呼吸星球版一直是 false）
- [x] Godot/OpenXR 双平台支线出包（PICO + Quest 3，**仅支线，不是明天要测的包**）

> ⚠️ **Git 分支提醒**：`main` 现在包含 Windows 侧整条 MR 主线。
> 本机 `device-test/BreathPlanet.apk` 与 `MinimalXR.apk` 是 12-03 呼吸星球时代的旧产物，
> 已被 `device-test/BreathPlanet-MR-device.apk` 取代。

## 八、Git 说明

- 主分支 `main`，远端 `https://github.com/cpufreestyle/breath-planet`
- 仓库 **PUBLIC**，MIT 许可（大赛「开源可二次开发」加分项）
- APK 不在 git 里（各 30MB+，超 GitHub 限制），在 `device-test/` 本地目录

## 九、呼吸 × 清空：怎么合（设计结论）

### 现状：其实没在一起玩

主线切到《清空》后，「呼吸」只剩下一层音垫：

| 「呼吸」还剩什么 | 现状 |
|---|---|
| `breath_pad.wav` 循环 | ✅ 整理期间真的在播（`SpatialAudioBus.startPad()`，`BreathApp.start()` 调起，`Ended` 时 `stopPad()`） |
| 「吸气 / 呼气」文字 | ❌ 已从界面删除 |
| 呼吸球变大变小 | ❌ 随 `BreathGameState.kt` 一起删除 |
| 6 颗星 / 60 秒回合 | ❌ 已删除 |
| `star_chime` / `round_start` / `round_end` | ⚠️ 还在 APK 里，基本没被用 |

代码里还留着 `BreathApp` / `BreathSpace` / `BreathGameScreen` 这些名字，只是命名残留，不是玩法。

### 设计结论：呼吸做节拍，不做第二套玩法

两者是同一个动作的两面 —— **清空是「把东西放下」，呼吸是「把自己放下」**。
并成两个并列模式会互相抢戏，所以呼吸应该成为清空的**节拍层**，而不是另一个入口。

### 三个可选方案

**方案 A · 呼吸当节拍器**（当晚唯一安全，约 30 分钟）

- 4 秒一周期（吸 2s / 呼 2s），房间环境光与墙透明度随呼吸轻微起伏
- 每放下一件遗物，呼吸慢一档（4.0s → 4.4s → 4.8s…），32 件时接近静止
- 不碰 `SortGame` 状态机，自动一轮不受影响
- 复用：`SHELL` alpha 广播通道、`breath_pad` 播放速率
- 落地位置：新增纯函数 `BreathPace`（可单测），在 `BreathApp.tick()` 里驱动场景

**方案 B · 呼吸当仪式**（赛前做，最贴题）

- 进门：3 个呼吸周期（12 秒）光圈起伏 +「吸气 / 呼气」，然后才进整理
- 整理中：**不强制跟拍**（守住原约束「不做屏息、不强制跟拍」）
- 装完、灯全灭后：2 个呼吸周期「告别」，再出结算卡
- 代价：要在 `SortGame` 外包一层 `Idle → IntroBreath → Sorting → OutroBreath → Ended`，
  auto round 与 27 个单测需重新验

**方案 C · 呼吸当动作**（最大胆，测试前不要碰）

- 拿起遗物后，只有「呼气」阶段放进箱子才算放下，吸气阶段放会被轻轻弹回
- 最贴「放下」的隐喻，但违背「不做屏息 / 不强制跟拍」，且改的是核心交互

### 推荐顺序

1. 先按现有包完成真机 5 项验收（画面 / 透光 / 跟手 / 射线 / 声音方位）
2. 回来做**方案 B**（「呼吸 + 清空」真正的合体形态）
3. 时间紧就只做**方案 A**（节拍层，改动小、可单独回滚）

> ✅ **方案 A 已由 PR #2 落地并合并**（`b8baa4d`）：`BreathMetronome.kt`，
> 4 秒一呼一吸、每放下一件慢 0.4 秒，环境光 / 墙透明度 / `breath_pad` 播放速率同步放慢。
> 模拟器实测 `BREATH_METRO period 4.00 → 16.40`、`BREATH_PAD speed ok=true`，
> 32/32 单测（含 `BreathMetronomeTest` 5 个）+ 连续两轮 32/32 通过。
> 旧包保留为 `device-test/BreathPlanet-MR-device-prev.apk`（`405c14d9…`）可随时回滚。
