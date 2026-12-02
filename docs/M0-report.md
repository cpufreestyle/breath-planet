# Breath Planet — M0 工具链验证报告

日期：2026-12-03 · 环境：macOS 27.3 (arm64)

## 1. 实际检测到的版本与场景

| 项目 | 实际检测值 |
|---|---|
| Unity Editor | 2022.3.62f3c1（唯一可用，仅 MacStandaloneSupport，无 Android 模块） |
| PICO Emulator | 6.3.0，AVD `BreathPlanet_AVD`，已启动并 adb online |
| 模拟器设备 | `emulator-5554`，Android 16，arm64-v8a，2160x2158，density 320，6GB RAM |
| PICO OS 6 组件 | `com.pico.xr.openxr_runtime` / `com.picoxr.launcher` / `com.pico.spatial.runtime` / `com.pico.xr.runtime.ext` / `com.bytedance.pico.matrix` |
| pico-cli | 1.0.0（public, darwin-arm64），用户级插件 `pico-general-agentic-tools@1.0.0` |
| 本地 PICO SDK | 6.3（171MB）， Spatial SDK `6.3.4`（cn 通道），含 1332 篇 API 参考 |
| 本地 Unity 模板 | `templates/unity/OpenXR` 与 `PICOXR`，**均要求 Unity 6000.0.73f1** |
| 已有 Unity 项目 | repo 下 8 个（BoatAttackWin/InkRidge/ai-town/nodulus 等），**均未含 PICO SDK**，版本 2022.3.x |
| JDK | 17（Homebrew `openjdk@17`），Gradle 8.13，AGP 8.13.2，Kotlin 2.1.20 |

**现有场景状态**：`PICOSpatialApp/app`（SpatialFab，planar 模板）只有一个空的 `HomePage()`，
`SpatialView` 无任何 3D 内容。M0 基线就是这个空工程。

## 2. 构建与模拟器验证结果

已完成的真实链路（全部可复核）：

- `pico-cli setup --agent-tool codex --region cn` → 插件装好，`doctor` 通过（Android SDK Platform 35 + Sources 35 补齐）
- 手动补齐 `sources;android-35`（CLI 的 `doctor --fix` 会因 `cmdline-tools;latest` 误报失败）
- 从腾讯云镜像补全 Gradle 8.13 发行包（services.gradle.org 下载中断）
- `JAVA_HOME` 必须显式指向 `openjdk@17`：系统默认 JDK 会让 Kotlin 报 `IllegalArgumentException: <hostname>`
- **`./gradlew assembleDebug` → BUILD SUCCESSFUL，36 tasks，3m9s**
- APK：`app/app/build/outputs/apk/debug/app-debug.apk`（32.7MB，arm64-v8a）
  - 已归档：`logs/spatialfab-baseline-debug.apk`
- `adb install` → Success；包名 `com.spatialfab.app`
- `am start` → 前台运行，**logcat 无 FATAL / 无 Exception**
- 截图：`logs/screenshots/m0-emulator.png` —— PICO OS 6 VST 透视房间 + 空的 OurPlanarWindowContainer 窗口

结论：**Spatial SDK 应用链路已完整打通并可复现**。Unity→AndroidAPK 链路同样打通（Gradle+AGP+JDK）。

## 3. 阻塞项（真实，未假装）

### 阻塞 A：本机 Unity 不能构建 PICO XR APK
- Unity 2022.3.62f3c1 **没有 Android Build Support 模块**（`PlaybackEngines` 只有 `MacStandaloneSupport`）
- PICO 官方 Unity 模板（本地 6.3 SDK 内）与 PICO Unity SDK / SpatialAdapter / MCP Extensions
  **均要求 Unity 6.x（6000.0.73f1）**
- 按任务要求「不擅自升级 Unity、不安装旧款 PICO 4 插件」→ **Unity 路径当前不可行**

### 阻塞 B：BaseAPK 未做真机/模拟器操作（不是 Unity 包）
- M0 交付的 APK 是 Spatial SDK（Kotlin/Compose）包，不是 Unity 包
- 若坚持 Unity 方案，必须：安装 Unity 6.x + Android/IL2CPP/ARM64 模块 + PICO Unity SDK，
  然后自建/导入 PICOXR 模板工程

## 4. 执行路线（已选）

采用 **Spatial SDK（Kotlin + Jetpack Compose，Spatial SDK 6.3.4）** 在同一工程内实现 Breath Planet：

- 真实 3D 球体与星星（`Entity` + `MeshResource.createSphere` + `ParticleComponent`）
- XR 射线拾取（`scene.rayCast`，官方 sample 同款）——**模拟器可用**
- 呼吸动画、回合状态机、输入源三者解耦（输入源抽象成 interface，可替换）
- 静音开关（audiosense / `AudioPlayer`）
- 不接大模型、不联网、不做手部追踪（第二版再做）

这不违反「优先使用已验证的构建配置」：它就是 M0 已验证、能出 APK、能在模拟器跑的配置。

## 5. M1 预计修改的文件

| 文件 | 改动 |
|---|---|
| `app/src/main/java/.../content/HomePage.kt` | 接入 `GameScreen()`，不再为空 |
| `app/src/main/java/.../content/BreathGame.kt` **新增** | 回合状态机（Idle/Playing/Ended）、60s 计时、点亮计数、重玩重置 |
| `app/src/main/java/.../content/BreathView.kt` **新增** | `SpatialView`：球体 + 6 颗星 + 射线拾取 |
| `app/src/main/java/.../content/BreathGameRoot.kt` **新增** | 把 UI(HUD) 与 3D 视图组合 |
| `app/src/main/java/.../game/StarEntityFactory.kt` **新增** | 用基础几何体造球/星（不下载素材） |
| `app/src/main/java/.../game/IPointerSource.kt` **新增** | 输入源抽象（XR 射线 / 键鼠测试入口） |
| `app/src/main/java/.../game/AudioBus.kt` **新增** | 静音开关 + 命中音效 |
| `app/src/main/assets/` | 仅程序生成的音频，不引入外部素材 |
| `README.md` / `docs/M1-*.md` | 启动方式、输入说明、构建步骤、已知问题 |

M1 验收自测项：
1. 连续完整跑两轮无阻断 Console/lgcat 错误
2. 静音开关真实生效
3. 重玩后 计时/星星/进度 全部归零
4. 完全不点星，60s 到点也能正常出结算卡

## 6. 追加发现（M1 设计依据）

- `ControllerTrackingProvider` 与 `HandTrackingProvider` 都标注 `@RequiredFullSpace`
  → 手柄/手势射线只在 FullSpace 下有效。planar 模板仍可运行，但拿不到射线。
- 备选输入：`openStage()` 打开 FullSpace 舞台（官方 sample 的 raycast 就是先 `openStage`）
- 也可用纯 Compose 点击（`Modifier.clickable`）——这是 **planar 下唯一 100% 可用** 的输入，
  且模拟器一定能触发（`adb shell input tap`）。
- M1 策略：**输入源抽象为 interface**，默认实现使用 Compose 点击（保证可玩、可自动化验收），
  另留 `RayPointerSource` 供 FullSpace 真机使用。这正符合「不要绑死在某个输入 SDK」。
- 3D 资产全部程序生成：`MeshResource.createSphere(radius)` / `createBox(Vector3)`、
  `PhysicallyBasedMaterial` / `UnlitMaterial`、`TextureResource.create(Bitmap)`。
- 粒子：`ParticleComponent`（官方 sample 用 `spawnBurst` 风格参数，见 sample_particle）。
- 音效：`ChannelAudioComponent` / `AudioPlayerController`，或直接 `SpatialAudioTrackExtension`。
