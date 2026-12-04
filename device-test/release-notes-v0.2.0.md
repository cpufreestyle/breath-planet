房间壳体透光改造：墙 / 天花板 / 门窗框改半透明，真房间从墙后透进来。

这一版让作品从「一个不透明盒子」变成「嵌在你家真实房间里的一间别人的房间」——是 MR 而不是 VR 的立身之本。

改动：
- 壳体材质改 BlendingMode.TRANSPARENT + 可调 opacity（默认 0.28）
- 窗外景片与墙上平面挂画隐藏（墙透明后它们会悬空；这扇旧窗户本该通向的是你家真房间）
- 地板 / 地毯 / 窗玻璃 / 墙上的小摆件保持不透明（房间要有实体感，遗物要有立足处）

真机上可实时调透明度，不用重打包：

    adb shell am broadcast -a com.spatialfab.app.SHELL --ef alpha 0.2
    adb shell am broadcast -a com.spatialfab.app.SHELL --ez restore true

取证：adb logcat | grep BREATH_ 应见

    SHELL_APPLIED nodes=44 materials=36 hidden=8 alpha=0.28

模拟器实证：44 个壳体节点全命中，ITEM_LISTED count=32 确认遗物未被误伤。

⚠️ 模拟器上 3D 画面冻结在首帧，墙透光效果只能在真机上确认。
