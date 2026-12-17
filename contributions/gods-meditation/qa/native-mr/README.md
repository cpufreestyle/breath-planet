[查看 0.6.39 双手横向校准与游戏机验证](0.6.39.md)

[查看 0.6.38 原生 MR 完整版与掌印回调](0.6.38.md)

[查看 0.6.36 佩戴复测与 0.6.37 掌印深度调整](0.6.37.md)

[查看 0.6.36 聚气深度微调与游戏机误抓修复](0.6.36.md)

[查看 0.6.35 双手聚气轮廓与海边游戏机的注视捏合](0.6.35.md)

[查看 0.6.34 云上日月、实时建筑投影与瑜伽房照片穿越](0.6.34.md)

[查看 0.6.33 黄昏雷雪、近岸礼花与双手实测](0.6.33.md)

[查看 0.6.32 海岸渐隐、自动夜景、礼花与飞车实测](0.6.32.md)

[查看 0.6.29 视线瞄准与跟手掌印](0.6.29.md)

[查看 0.6.28 交互、光照与损毁回放](0.6.28.md)

# 猫岛原生 MR 0.6.26 真机记录

2026-12-17，PICO Space Pro B3110，Android 版本号 39，PICO Spatial SDK 6.3.4。此次更改只针对头显原生空间入口。原版 WebXR 资源和独立入口保留。

## 启动与权限

原版链接在这台设备上请求 WebXR 沉浸会话时返回 `The requested session requires user activation.`。保留原版玩法素材，用 PICO Spatial SDK 驱动原生场景。启动图标对应 `CatIslandLaunch`，直接打开 Mixed Stage。进入猫岛无需再点网页、捏合或选模式。城市中心默认在正前方 1.35 米，高度 0.52 米。

PICO 要求使用者单独授权手部追踪。首次弹出系统授权时选择允许。如果错过了，在猫岛上方看向「注视两秒 · 开启双手」两秒，等系统授权窗口。再次拒绝后如系统不再询问，请在系统应用权限中检查猫岛的手部追踪。拒绝授权不阻塞入场。详见 [PICO 手部追踪说明](https://developer.picoxr.com/document/spatial-sdk/hand-tracking/) 和 [手柄追踪说明](https://developer.picoxr.com/document/spatial-sdk/controller-tracking/)。

## 操作和覆盖范围

| 操作 | 原生实现 | 证据和限制 |
| --- | --- | --- |
| 双手缩放、平移和旋转 | 双手同时捏住，拉开或合拢、同向移动、前后错开。只松开一只时锁定大小。 | 在真机用脚本输入验证缩放、转向和单抓转双捏自动撤回。 |
| 选择建筑和抓抛 | 头部前向射线选择最近的一栋。单手靠近约 17 厘米时捏住，建筑周围约 5.5 厘米优先选楼。跟手转动，人物挣扎，建筑落渣，松手按速度抛出。 | 70 个高亮层中只有选中的一层开启。楼、人、车、轨道、空中车厢、船分别完成举起、投掷和落地。尚未使用连续眼球坐标。 |
| 如来神掌 | 每只手独立摊开，在约 8.5 厘米范围内稳定 3 秒。金色掌印聚气，完成后向下压约 5.5 厘米。两掌在 0.55 秒内释放触发全岛效果。 | 检查移动取消、单掌局部损毁、双掌全城损毁、蘑菇云、灰烬冒烟及复原。回放记录的 75 个损毁对象包括建筑、入口、轨道和转动设施。 |
| 水面和声音 | 依据原版海岸三角面生成水域采样图。手指触水、船行、抛物入水会激起水波。加入风纹、聚气、挥掌、冲击、街景、马达和警笛音效。 | 检查触水反馈节点和打包音频。未在佩戴状态下试听空间位置和音量。 |
| 头顶菜单与飞车 | 看向或指向按钮后捏合，支持折叠、按下反馈、回正、场景、声音、事件、天气和昼夜切换。飞车以双手高差转向，捏合加速。 | 已测菜单防连点和飞车启停。飞车、城市警务及天气表现仍为简化版。 |
| 海边冥想屋 | 进入卧室后从墙上选照片，十景各有原版动作和撤销，三处印记记录在本机。 | 用射线和捏合回放从墙上进入海边。其他场景通过直接调用原生动作测试加载和返回。 |
| 其余场景 | 十栋楼内部、借光室、育苗间、铜作间、幻想乐园、墨岭四景呼吸、星核合成和糖果消除。 | 通过资源加载和切换回放。建筑内部为可查看模型，工坊编辑、乐园和两款棋盘游戏仅覆盖部分操作，未完整迁移原版全部规则和存档。 |

## 验证结果

- Android Debug 构建、APK v2 签名校验、`scripts/xr/check-native-apk.py`、原项目 131 项 Node 测试与 TypeScript 编译通过。
- APK 大小 86,043,119 字节。本地文件和头显 `base.apk` 的 SHA-256 均为 `d8aa243b67829edb261028d37055efa582f7c56a1ef90bc946c4cc195c54d101`。
- [头显回放日志](0.6.26-device-replay.log) 记录的是在真机运行的合成输入，绕过手骨追踪层。启动前不放置测试标记时不会播放。回放结束后重新冷启动，系统记录 `name=CatIslandMR`、`visible=true`、`type=stage`、`life=foreground`、`stageStyle=1`，应用记录 `Native stage ready`。没有从浏览器进入。
- 头显返回 `HAND_TRACKING granted=false` 和手柄 `DEVICE_NOT_SUPPORTED`。本轮没有真实裸手或手柄样本。冷启动后一次五秒采样显示 `active mode=city hz=55 hmd=true hands=0 height=0.52`。此处仅统计应用的帧回调，不能推断双眼实际呈现帧率。尚未完成佩戴下的视觉、音效和半小时稳定性检查。
- 保留 151 个场景对象、57 条来自原版的动画轨迹，其中 56 条闭环，客轮往返。宿主按时间插值，动态交互会接管被抓物的轨迹。原版城市完整 AI 和实时寻路尚未等价迁移。大场景首次打开需要同步加载，仍可能停顿。

## 复测

在项目目录运行。首次构建先按原项目说明准备 JDK 17、Android SDK、Node 依赖并通过 `scripts/xr/build.py` 恢复固定版本资源。原生 GLB、轨迹和声音已经随源码保存。修改原始场景后才需重新运行 `export-native-city.py`、`export-native-places.py`、`export-native-interiors.py` 和 `native-sounds.py`。导出脚本依赖 Playwright、Chrome、esbuild、numpy 和 soundfile。

```powershell
npm.cmd test
npm.cmd run build
./android/gradlew.bat -p android :vr:assembleDebug --max-workers=2
python scripts/xr/check-native-apk.py
adb install -r android/vr/build/outputs/apk/debug/vr-debug.apk
adb shell am start -W -n site.nieao.meditation/org.stillplayer.vr.CatIslandLaunch
```

以下两项标记仅供 Debug 版一次性回放。回放会临时接管场景，结束后再进行正常启动。查看当前进程的输出，避免误读旧版本日志。

```powershell
adb shell run-as site.nieao.meditation touch files/mr-probe files/mr-places-probe
adb shell am start -S -W -n site.nieao.meditation/org.stillplayer.vr.CatIslandLaunch
$proc = adb shell pidof site.nieao.meditation
adb logcat -d --pid=$proc -s IslandMR:I AndroidRuntime:E
```
