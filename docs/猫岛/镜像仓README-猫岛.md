# 猫岛 · PICO Spatial 空间应用

> 你以"上帝视角"进入一座建筑、挑一间房间坐下——MR 透视逐渐合拢成带环境声的沉浸世界。默认落在一座**活的猫岛**上：单手掌心摊开蓄力、下按释放"如来神掌"，捏合就能搬起建筑与居民，沿海面木栈桥渡过去，是按需加载的幻想乐园。

PICO Space Program 2026 参赛作品，**PICO Spatial 空间应用赛道**。
Kotlin + PICO Spatial SDK 6.3.4 原生 Android Spatial 应用；Three.js 场景运行在原生空间窗口容器内。

## 为什么它必须是空间应用

- **平面锚定放置**：猫岛载入时提示面向平面，捏合/扳机确认落位，锚点丢失自动回到确认放置。
- **裸手交互**：摊掌蓄力（约 8.5cm / 3s）→ 下按释放；左右手独立、双掌合击；单手捏合抓取建筑/居民/空中物体，双手捏合缩放；手柄玩家走"如来神掌"兜底。
- **多窗口容器**：原生 `SpatialLaunch` 窗口容器承载 Three.js 内容，空间 HUD 与系统手势避让。
- **空间音频**：环境声与交互音效随岛内位置发声。
- **MR 透光**：墙与地面半透明，真实房间透进来——岛就落在你的房间里。

## 架构

```
vr/    Spatial 壳：窗口容器、平面锚定、手势/手柄输入、空间音频、生命周期
common/ 共享工具
vr/src/main/assets/xr/   Three.js 空间内容（猫岛城市 / 卧室 / 幻想乐园，渡海按需加载）
```

- 空间内容通过应用内本地服务（`127.0.0.1:18743`）提供，会话令牌鉴权（`CreationStore`）。
- 卧室/乐园离线模型在专用 Worker 分帧解码后才提交，退出即释放。
- 视角 180° 默认，空间大按钮渐变切换 360°。

## 从源码构建

```bash
./gradlew :vr:assembleRelease     # 产出 vr-release-unsigned.apk
./gradlew :vr:assembleDebug       # 调试包
```

要求：JDK 17、Android SDK（compileSdk 36 / minSdk 29）、Gradle 8.13。
PICO Spatial SDK BOM `com.pico.spatial:bom:6.3.4` 经 `vr/build.gradle` 直连。

## 测试

Web 侧（空间内容逻辑）测试位于主仓库 `contributions/gods-meditation/tests/`（27 个文件）：

```bash
cd contributions/gods-meditation && npm test
# node --experimental-strip-types --test tests/*.test.ts
# ✔ 131 tests / 131 pass / 0 fail
```

覆盖：岛屿抓取范围、缩放手感、蓄力判定、渡海门户输入、烟花粒子、花园降雨、
别墅交互与感官、创作存储对抗性输入、手势按钮、眼高亮、空间选择等。

## 版本

- 当前：**V0.6.39**（versionCode 52）— PICO 原生 MR 启动器（`SpatialLaunchActivity`，含手势/眼动权限处理）、双手交互、海边街机与瑜伽房。
- 仓库 main HEAD 即提交版本；发布记录见主仓库 `contributions/gods-meditation/RELEASE-0.6.14.md`（历史）。

## 开源与二次开发

MIT 许可证。完整源码（空间内容、全部测试、评分对照、交接文档）在主仓库：

**https://github.com/cpufreestyle/breath-planet**（`contributions/gods-meditation/`）

本仓库是主仓库 `contributions/gods-meditation/android/` 的镜像（subtree split），
作为 Vibe Lab 云打包源；工程根即仓库根。
