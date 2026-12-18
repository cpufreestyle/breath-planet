# 猫岛 · PICO Space Pro 真机交接

2026 年 12 月 18 日 · 北京时间

## 参赛素材

[手机预览 · 720p](cat-island-preview.mp4) · [下载真人佩戴实录 · 1080p](https://github.com/cpufreestyle/breath-planet/releases/download/cat-island-v0.6.39-build52/cat-island-0.6.39-live.mp4) · [下载测试使用的 APK](https://github.com/cpufreestyle/breath-planet/releases/download/cat-island-v0.6.39-build52/cat-island-0.6.39-52.apk) · [核对真机事件](verification.txt)

实录长 28 秒，1920 × 1080，30 fps，带系统录制音轨。原版的四段实拍经过裁切、转场和字幕处理。前 9 秒展示双手拉近城市，随后捏起轻轨，约第 16 秒开始摊掌蓄力、下拍，最后回看受损街区。三张详情图取自原始录屏，分辨率均为 2560 × 1440，没有添加字幕。

| [黄昏与飞艇](detail-01.png) | [雪夜捏合](detail-02.png) | [落掌后的街区](detail-03.png) |
|---|---|---|
| ![黄昏的猫岛与飞艇](detail-01.png) | ![右手与街道上的感应环](detail-02.png) | ![轻轨下的建筑残骸](detail-03.png) |

## 测试依据

原生入口为 `site.nieao.meditation/org.stillplayer.vr.CatIslandLaunch`。测试的 APK 是团队发布的 0.6.39 调试包，versionCode 52。头显安装文件 SHA-256 与发布包一致。

```text
dbc7ceefd854bb9bbdb0ce112b0468b9c38cb1f00edcf9eba8492ed22f541237
```

[Vibe Lab 镜像 787fff4](https://github.com/cpufreestyle/breath-planet-meditation/commit/787fff4f19e12978fc23a017975c7e6932f7d33c) 的根目录和[团队合入版本](https://github.com/cpufreestyle/breath-planet/pull/9)的 Android 目录共用 Git 树 `a6f30c80f6d62ceb43c946ed3a6446cb3fbcaefc`。本次未取得云打包产物作签名或哈希比对。审核状态以发布账号的版本记录为准。

| 观察项 | 0.6.39 的证据 | 仍需注意 |
|---|---|---|
| 默认启动 | 从 MAIN / LAUNCHER 解析到 CatIslandLaunch，冷启动后出现 Native stage ready 和 mode=city。 | 未经过浏览器或网页确认。 |
| 手势授权 | 仅重置手势授权，启动时出现系统弹窗。佩戴者允许后手部服务启动，左右手同帧出现。 | 已安装包上的首次请求复现。保留存档和眼动授权，未做全新安装。弹窗周围有私人桌面，原片仅本地留存。 |
| 交互 | 真人触发双捏、抓轨道和单掌落地，进入糖果、星核。 | 糖果通过手势松开进入。星核在视线从墨岭切换后仅 44 ms 就触发，可能误选。 |
| 渡海 | 原版自动测试加载 park 后返回。 | 原版未录到真人点击渡海入口。 |
| 街机 | 原版真机自动回放验证三台街机的高亮、捏合、进入和返回。 | 墨岭本次仅有自动测试。 |
| 瑜伽房 | 原版真机自动回放验证独立按钮、照片墙、海边和返回。 | 照片的注视与手势为脚本输入。 |

## 下一版眼动复测

[测试版自动回放](../cat-island-gaze-qa/cat-island-gaze-qa-tour.mp4) · [独立修复 PR #10](https://github.com/cpufreestyle/breath-planet/pull/10)

33 秒的回放来自独立测试包，使用头显姿态、自动调整的构图和脚本生成的注视与捏合。按顺序展示黄昏、乐园、墨岭、星核、糖果、照片墙、海边与夜景。仅用于复核入口和场景，参赛版实录请使用本页第一段视频。

头显回归通过。视线切换仅 44 ms 的捏合被拦下，头朝飞车、手指向神掌时，眼动可选择功能菜单再进入乐园。第一次录制时岛旋转后墨岭未选中，回正后完整通过。建议佩戴复核旋转状态下的目标遮挡、100 ms 停留阈值与手指射线冲突。本次没有进行连续 30 分钟稳定性测试。
