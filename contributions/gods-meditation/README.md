# 上帝的冥想 0.6.11

这是面向 PICO 的独立体验。用户在上帝视角进入建筑、选择房间，坐下后从 MR 透视逐渐进入带有环境声的沉浸场景。默认从完整猫岛进入，沿海面木栈桥可以到达幻想乐园。两个岛共用空间定位，过桥时才加载乐园原作。

进入房间后可在床脚看见卧室全景，点击床面入座，起身返回房内。卧室用 Blender 建模，灰泥、胡桃木、床品与窗帘的纹理按参考照片生成。离线模型含 53,382 个三角面，大小为 789,636 字节，首次进房时才读取。墙面、帘布和窗榻的间接窗光随 Blender 模型烘焙到顶点颜色中，沿用四张材质贴图。可编辑源文件位于 art/blender/Seated-bedroom.blend。

进房时发起卧室资源读取，模型解码在卧室专用 Worker 中完成。纹理、几何与 MR 深度材质分帧准备后才提交完整卧室，退出时释放资源。开发时可在创世页面 URL 添加 debugShaders 查询参数查看着色器编译日志。

## 本地构建

本目录保留独立 Android 工程和已经打包的离线资源。安装 JDK 17 及 Android SDK，设置 JAVA_HOME 与 ANDROID_HOME，从 android 目录执行下列命令。Windows 使用 gradlew.bat。

~~~sh
./gradlew :vr:assembleDebug :vr:lintDebug
adb install -r vr/build/outputs/apk/debug/vr-debug.apk
~~~

从头显应用列表打开「上帝的冥想」，点「进入 MR」后将猫岛固定在桌面或地板上。浮动菜单可以启动原作大事件、渡海去幻想乐园或进入借光室。坐下后默认显示前方 180° 景观，空间里的大按钮可渐变切换至 360°。外部生成接口由体验者自行配置。

猫岛载入时会提示面向平面，随后用捏合或扳机确认位置。渡海才加载完整乐园，等待期间可取消。入座和换景时会显示简短操作提示。若已锁定的锚点持续丢失，系统会回到确认放置。系统遮挡期间暂停当前手势，静音也会关闭空间切换提示音。

## 猫岛 XR 交互更新

在普通猫岛自然摊开单手，在半径约 8.5 厘米的范围停留三秒，光子和聚气声向手掌汇集。蓄满后下按约 5.5 厘米即可释放。左右手可独立蓄力，双掌接近同时落地时合击。重置可恢复建筑和地面。手柄玩家从顶部进入「如来神掌」。

单手在近处捏合可抓取建筑、居民、空中物体及轨道。双手捏合可缩放。港湾水面会响应指尖划动，船只航行时会从船尾产生尾波。

[开发报告、游戏画面与已知限制](https://nieao.site/show/s/cat-island-xr-7H6xMgK4oyk.html)

## 维护入口

- scripts/creation 包含房间、场景、环境音与交互逻辑。
- android/vr/src/main/assets 保存游客可直接游玩的原作及离线场景。三维岛模型与完整原作各有入口。
- src 与 tests 保存音景逻辑与回归用例。开发工具依赖锁定在 package-lock.json。
- 乐园浮动菜单接入原版设施与特色互动，包含城堡攻防、列车乘坐、车顶与园内僵尸、导览、日夜和烟花演出。猫岛保留城市模拟、大事件与室内入口，暂时隐藏作品网页和项目展示。

## 素材和许可

随包海岸、鱼、棕榈、星空及录音的署名、许可和改编说明见 [自然环境清单](android/vr/src/main/assets/xr/creation/nature/CREDITS.md) 和 [音景清单](android/vr/src/main/assets/xr/creation/sound/LICENSE.md)。部分表面材质使用 [Poly Haven CC0 素材](https://polyhaven.com/license)。Three.js、meshoptimizer 和 Gradle 的许可见 [THIRD_PARTY](THIRD_PARTY)。PICO SDK 在构建时通过 Android 工程配置的 Maven 仓库获取。
