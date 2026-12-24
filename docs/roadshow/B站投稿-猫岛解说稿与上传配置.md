# B 站投稿 · 《猫岛》真人佩戴实录（28s）解说与上传配置

> 素材：`cat-island-0.6.39-live.mp4`（PICO 头显系统录制，1920×1080 / 30fps / 28.05s，带系统原声，已下载到本地 `.tmp_qw/bilibili/`）
> 对应证据：`breath-planet/docs/evidence/cat-island-0.6.39/`（GitHub release `cat-island-v0.6.39-build52`）
> 画面分镜（按真机事件核对）：0–9s 双手拉近城市 → 捏起轻轨；约 16s 摊掌蓄力 → 下拍；末段回看受损街区。

## 一、逐秒解说稿（总长约 93 字 / 28 秒，留气口）【已按此合成 F5-TTS 本人音色克隆解说】

| 时间 | 画面 | 解说 |
|---|---|---|
| 0–4.5s | 头显内真实房间 | 「这不是效果图，是我头显里的真实画面。」 |
| 4.8–10.3s | 双手拉近猫岛城市，捏起轻轨 | 「双手一拉，猫岛进了我的房间；捏住，轻轨整个拿起来。」 |
| 10.6–14.5s | 城市/海面/街区漫游 | 「城市、海面、街区，都在同一座岛上。」 |
| 15.6–17.8s | 摊掌蓄力 | 「摊开手掌，蓄力……」 |
| 18.1–22.2s | 蓄力下拍（如来神掌） | 「落掌！如来神掌。整座岛，听手势指挥。」 |
| 22.6–27.3s | 回看受损街区 | 「受损的街区，也能搬回。戴上头显，它才成立。」 |

> 成片（1080p 实录 + 本人克隆音色解说 + 原声压 15% 做底，28.05s / 27.5MB）：
> **https://github.com/cpufreestyle/breath-planet/releases/download/cat-island-v0.6.39-build52/cat-island-0.6.39-narrated-bilibili.mp4**（不进 git，走 release；2026-12-24 迁入 `docs/roadshow/`）
> 合成方式：F5-TTS MLX 本地零样本克隆（参考音 = 你的原声参考.wav 8.28s），6 段解说 atempo 1.15x 排入 28s 时间轴。

## 二、B 站上传配置

- **标题**：【猫岛】把一座活的猫岛锚进你家房间｜PICO Space Program 2026
- **简介**：
  > PICO Space Program 2026 · Spatial 空间应用赛道参赛作品《猫岛》。
  > 平面锚定放置、裸手蓄力"如来神掌"、捏合搬运建筑与居民、双手缩放、渡海按需加载幻想乐园。
  > GitHub：https://github.com/cpufreestyle/breath-planet
  > Vibe Lab 搜索「猫岛」｜PICO Spatial SDK 6.3.4 原生应用
  > #PICO #空间应用 #MR #手势交互
- **标签**：猫岛、PICO、空间应用、MR、手势交互、PICO Space Program
- **分区**：科技 → 数码 / 游戏（投稿时选「科技」）

## 三、上传状态（如实，2026-12-19）

- ✅ **成片已合成并上 release**：`cat-island-0.6.39-narrated-bilibili.mp4`（见 `docs/evidence/cat-island-0.6.39/` 同 release `cat-island-v0.6.39-build52`；1080p 实录 + 本人克隆音色解说 + 原声 15% 底噪，peak -0.48dB 无削波）
- ✅ **解说内容验证**：成片音轨转写 = 6 段解说全文正确（本人音色，零参考音泄漏）
- ⚠️ **B 站投稿自动化在最后一步被卡**：视频已上传解析完成、标题/简介/标签/分区（游戏）/创作声明（含AI生成内容）已填，**唯独封面**——B 站要求封面且封面编辑器的文件注入/AI 生成确认在自动化下反复不保存；biliup-rs API 路线的 cookie 登录被护照 API 拒（-101 账号未登录，SESSDATA 解码后仍被拒）
- 📌 **草稿已就位**：9222 调试 Chrome 的 `member.bilibili.com/platform/upload/video/frame` 标签页，视频+全部元数据已填好

### 人工 20 秒收尾（在该标签页）
1. 点「添加封面」→ 任选：系统推荐帧 / AI生成→立即使用 / 上传本目录 `cover169.png`（黄昏飞艇 2560×1440）
2. 点「立即投稿」→ 等「稿件投递成功」
3. 稿件管理页记下 BV 号，回填本文件 §四

## 四、投稿配置（已按此填入草稿）

- **标题**：【猫岛】把一座活的猫岛锚进你家房间｜PICO Space Program 2026
- **简介**：PICO Space Program 2026 · Spatial 空间应用赛道参赛作品《猫岛》。平面锚定放置、裸手蓄力如来神掌、捏合搬运建筑与居民、双手缩放、渡海按需加载幻想乐园。本片为 PICO 头显系统实录（28s），解说为本人音色。GitHub: https://github.com/cpufreestyle/breath-planet ｜ Vibe Lab 搜索「猫岛」｜ PICO Spatial SDK 6.3.4 原生应用
- **标签**：可爱, 教程攻略, GAL, 猫岛, PICO, 空间应用, MR, 手势交互（B 站自动建议+手动补充，共 8 个）
- **分区**：游戏（B 站 AI 自动识别）
- **创作声明**：含AI生成内容（解说为本人音色克隆，诚实申报）
- **封面**：待人工确认（推荐 `cover169.png` 黄昏飞艇场景）
