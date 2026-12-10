# Contributions · 独立参赛作品

本目录收录与《清空 · MR / Breath Planet》（仓库根目录的 `space-pro/`、`openxr/`）**无代码依赖**的独立 XR 作品。各作品保留自己的构建系统、资源与许可证，可在对应子目录独立构建，不影响主仓主线。

## 已收录

| 作品 | 技术栈 | 平台 | 说明 |
| --- | --- | --- | --- |
| [`gods-meditation/`](gods-meditation/) | TypeScript / WebXR + 独立 Android 工程 | PICO | 《上帝的冥想》v2，PR #5 合入 |
| [`starcore-ascension/`](starcore-ascension/) | PICO Spatial SDK (Kotlin/Compose) + Three.js/WebXR | PICO Space Pro / Quest 3 | 《星核升维》，PICO Space Program 2026 Spatial 赛道参赛作品 |

## 构建独立工程

- **Starcore PICO Spatial 工程**（与根目录 `space-pro/` 各自独立，互不干扰）：
  ```bash
  cd contributions/starcore-ascension/spatial-app
  ./gradlew :app:testDebugUnitTest
  ```
- **Starcore WebXR 原型**：见 [`starcore-ascension/README.md`](starcore-ascension/README.md) 与 `webxr/index.html`，浏览器直接打开即可。
- **Gods Meditation**：见 [`gods-meditation/README.md`](gods-meditation/README.md)。

各子目录的 LICENSE 与第三方许可以其目录内文件为准；本仓库根目录的 MIT LICENSE 仍适用于《清空 · MR》主线。
