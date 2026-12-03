## 背景

`HandTrackingProvider` / `ControllerTrackingProvider` 带 `@RequiredFullSpace`，在 planar 容器下永远拿不到位姿，所以 3D 场景里的星星只能靠 HUD 按钮点亮，MR 交互等于没接上。

## 改动

- **容器拆分**：`DefaultWindowContainer` 只放 HUD，新增 `Stage(id = "breath_room", immersion = Immersion(default = 70, min = 0, max = 100))` 放 3D 舞台；默认留 30% 透视让呼吸星球浮在真实房间里，用户可用系统手势在 0–100 之间来回滑。
- **跨容器共享状态**：回合状态抽到 `BreathApp` 单例（`mutableStateOf`），两棵 Compose 树读写同一份，HUD 按钮与 3D 射线点亮同一条结算路径。原有纯函数状态机 `BreathGameState`、HUD 布局与事件日志未改动。
- **指针源改用 SDK 瞄准**：`RayPointerSource` 不再用指尖坐标自己推算方向，直接读 `rightAim.aimPose`（position/rotation 经 `convertPositionFrom`/`convertRotationFrom` 转到参考实体空间）+ `rightPinch.pinchValue >= 0.6` 的上升沿作为确认；手柄走 `ControllerTrackingProvider` 位姿 + `triggerPressed` 上升沿。命中用 `scene.rayCast(pos, dir, 5f, CollisionCastHitMode.NEAREST, CollisionGroup(...), rootEntity)`。
- **世界米制布局**：`BreathScene(world = true)` 提供 1.1 m 处 ±0.52、纵向 −0.08..0.28 的六星布局（坐姿不扭头可见锥体内）与 0.18~0.30 m 的球半径；planar 旧路径保留，两套坐标按 `world` 开关切换。
- **空间音频（`SpatialAudioBus`）**：素材由 `scripts/gen_audio_assets.py` 纯 Python 合成（4 个 wav，约 950 KB，零外部素材、零付费生成），走 `AudioResource.load(..., LoadType.FROM_ASSETS)` + `Entity.playAudio`。6 颗星与呼吸球各挂 `ObjectAudioComponent`（全向 / 距离平方衰减）做点声源，根实体挂 `AmbientAudioComponent` 播循环呼吸底噪垫；结算时停垫并播长提示音。任何一步失败只让 `ready=false`，`BreathApp` 据此退回原来的平面 `AudioBus`，游戏不会因此没声音。
- **透视混合度的边界**：SDK 里能运行时读/改 `immersion` 的入口只有 `SpatialContainerManager`，而它是 `internal`，应用侧调不到（已实测编译报错），所以改为声明式定区间；HUD 上那行「透视 30%」是配置值而不是实时值。
- **Windows 工具链**：`scripts/build-win.ps1`、`scripts/emulator-win.ps1` 入库；脚本固定调用模拟器自带 adb（两份 adb 抢 5037 会让设备一直 offline），清理 `hardware-qemu.ini.lock`（是目录，`rm -f` 删不掉会让 emulator 无日志退出），并用随包 Lavapipe ICD 强制 `VK_DRIVER_FILES` 走 `-gpu host`（开机约 50 s，`swiftshader_indirect` 要 260 s 且 guest 没有 Vulkan）。

## 验证状态（如实说明）

- 编译通过，APK 已构建并安装，`assets/audio/*.wav` 已确认打进包。
- **运行时未验证**：x86_64 模拟器里 `com.pico.spatial.runtime` 持续崩溃重启，SpaceOS 不给空间应用建容器，`am start` 返回 `result code=100`，因此 `poseAvailable`、射线命中、空间音频、Test Server 注入（`interaction_mode=eye_hand`）都还没跑通。
- 崩溃根因不在应用侧：本机 NVIDIA 驱动没有可用的硬件 Vulkan（`nvoglv64.dll` 缺失、`HKLM\SOFTWARE\Khronos\Vulkan\Drivers` 为空），SPR 报 `Failed to find required compute queue families` 并在 `MaterialJIT.cpp(398)` 断言 abort。换 Lavapipe / SwiftShader 软件 ICD 能让宿主机 `vkCreateInstance` 成功、guest 拿到 Vulkan 1.2，但 SPR 仍然起不来。计划在真机上补这一轮验收。

## Test plan

- [ ] 真机进入 Stage 后 logcat 出现 `SPACE_TICK poseAvailable=true spatialAudio=true`
- [ ] 右手食指瞄准星星 + pinch → `BREATH_STAR_HIT source=ray`
- [ ] 手柄 trigger → `source=controller`
- [ ] 点亮不同星星时声音方位随头部转动变化（`BREATH_SPATIAL_AUDIO ready=true`）
- [ ] 开始后循环底噪垫可闻；结算时停垫并播结算音；静音开关同时压住垫与提示音
- [ ] 系统手势把透视从 0 滑到 100，真实房间与全虚拟都能正常显示
- [ ] 6 星全亮点亮结算；60 s 超时同样结算且不扣分
- [ ] HUD「开始」重开后计时/星星/进度归零
