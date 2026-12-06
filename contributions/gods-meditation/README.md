# 上帝的冥想 0.6.8

这是面向 PICO 的独立体验。用户在上帝视角进入建筑、选择房间，坐下后从 MR 透视逐渐进入带有环境声的沉浸场景。默认从完整猫岛进入，沿海面木栈桥可以到达幻想乐园。两个岛共用空间定位，过桥时才加载乐园原作。

## 本地构建

本目录保留独立 Android 工程和已经打包的离线资源。安装 JDK 17 及 Android SDK，设置 JAVA_HOME 与 ANDROID_HOME，从 android 目录执行下列命令。Windows 使用 gradlew.bat。

~~~sh
./gradlew :vr:assembleDebug :vr:lintDebug
adb install -r vr/build/outputs/apk/debug/vr-debug.apk
~~~

从头显应用列表打开「上帝的冥想」，点「进入 MR」后将猫岛固定在桌面或地板上。浮动菜单可以启动原作大事件、渡海去幻想乐园或进入借光室。坐下后默认显示前方 180° 景观，空间里的大按钮可渐变切换至 360°。外部生成接口由体验者自行配置。

## 猫岛手势玩法

放好猫岛后打开「神掌游乐」。看向居民或物件，捏住移动后松手放下。选「如来神掌」后，张掌轻轻向下拍会压塌所指大楼，在街面留下一处五指凹坑。「弹簧大楼」和「失重巡游」会自行回位。「片场挑战」把四种动作与撤销串成五镜。运行时提供系统视线或目捏输入时会采用该射线；缺少对应输入时可用手柄。手部追踪需要在 PICO 权限提示中同意，动作只影响当次游玩。

## 天庭值班

在「神掌游乐」打开「天庭值班」，可点选逆风送信、失重听证或钟楼还债。开案后可加判、宽赦或撤回。风案用捏合左右拖动判决，秤案和钟案用捏合上下拖动，钟案也接受向下拍掌。浮动按钮支持伸指近触及手柄选择。

纸鹤仆人阿簿可代办开案、查案和宽赦，默认离线。进入仆人席可退出沉浸写口谕，返回后确认发送。自选 DeepSeek 服务需自行输入 API 密钥，仅在当前页面使用。

## 维护入口

- scripts/creation 包含房间、场景、环境音与交互逻辑。
- android/vr/src/main/assets 保存游客可直接游玩的原作及离线场景。三维岛模型与完整原作各有入口。
- src 与 tests 保存音景逻辑与回归用例。开发工具依赖锁定在 package-lock.json。
- 乐园浮动菜单接入原版设施与特色互动，包含城堡攻防、列车乘坐、车顶与园内僵尸、导览、日夜和烟花演出。猫岛保留城市模拟、大事件与室内入口，暂时隐藏作品网页和项目展示。

## 素材和许可

随包海岸、鱼、棕榈、星空及录音的署名、许可和改编说明见 [自然环境清单](android/vr/src/main/assets/xr/creation/nature/CREDITS.md) 和 [音景清单](android/vr/src/main/assets/xr/creation/sound/LICENSE.md)。部分表面材质使用 [Poly Haven CC0 素材](https://polyhaven.com/license)。Three.js、meshoptimizer 和 Gradle 的许可见 [THIRD_PARTY](THIRD_PARTY)。PICO SDK 在构建时通过 Android 工程配置的 Maven 仓库获取。
