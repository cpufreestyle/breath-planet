# 真机测试包 v0.3.0 · 房间落地锚定

这一版让房间从「贴在脸前的盒子」变成「放在你家真实地板上的一间别人的房间」。

上一版（v0.2.0）让墙变半透明，真房间能透进来。这一版补上最后一块：
房间本身要落在你家的地板上，而不是悬在视野前面。

## 改动

- **新增地面锚定**（`game/RoomAnchor.kt`）
  - 用 `PlaneTrackingManager` 订阅语义平面锚点
  - 取朝上、语义为 FLOOR 的最大平面，把房间落到它的中心高度
  - 房间朝向你家真实地板，遗物与四只分类箱跟着一起落位（它们是房间的子节点）
- **manifest 补权限** `com.picovr.permission.SPATIAL_DATA`（官方 SpatialMesh 示例同款）
- **优雅降级**：空间感知仅真机可用，模拟器/无权限时房间留在原点，不崩不卡

## 真机现场调（不用重打包）

```bash
adb logcat -v brief | grep BREATH_ANCHOR
# 期望看到：ANCHOR_FLOOR x=.. y=.. z=.. yaw=.. size=..
# 若见 ANCHOR_FAILED → 查权限

adb shell am broadcast -a com.spatialfab.app.ANCHOR                 # 打印扫描状态
adb shell am broadcast -a com.spatialfab.app.ANCHOR --ez rescan true # 重启平面扫描
adb shell am broadcast -a com.spatialfab.app.ANCHOR --ez reset true  # 放回原点，做 A/B 对照
```

墙透明度仍然可以实时调（v0.2.0 就有）：

```bash
adb shell am broadcast -a com.spatialfab.app.SHELL --ef alpha 0.2
adb shell am broadcast -a com.spatialfab.app.SHELL --ez restore true
```

## 取证清单（logcat | grep BREATH_）

| 日志 | 含义 |
|---|---|
| `ANCHOR_STATE action=subscribe state=STARTED planes=N` | 平面扫描已启动，N = 识别到的平面数 |
| `ANCHOR_FLOOR x= y= z= yaw= size=` | 锁定真实地板（成功） |
| `ANCHOR_APPLIED x= y= z=` | 房间已落位 |
| `ANCHOR_FAILED reason=` | 空间感知启动失败 → 查 manifest 权限 |
| `SHELL_APPLIED nodes=44 materials=36 hidden=8 alpha=0.28` | 壳体透光已应用（44 壳体节点全命中） |
| `ITEM_LISTED count=32` | 遗物未被误伤（应为 32） |

## 模拟器实证

- `ANCHOR_STATE action=subscribe state=STARTED planes=0` —— 扫描正常启动、优雅降级、无崩溃
- `SHELL_APPLIED nodes=44 ...` / `ITEM_LISTED count=32` —— 既有功能未被影响
- 单测 22 个全绿（新增 7 个地板判定用例）

## 注意

平面锚定**只能在真机上验证**（官方样例注明空间感知仅真机可用）。
模拟器上只能证明逻辑不崩，画面效果必须真机看。
