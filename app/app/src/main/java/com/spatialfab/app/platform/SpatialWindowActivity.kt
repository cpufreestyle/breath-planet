package com.spatialfab.app.platform

import android.os.Bundle
import com.pico.spatial.ui.platform.stub.SpatialStubActivity

/**
 * 透明承载 Activity：供无材质背景的 WindowContainer（模拟器 UI 窗口等）使用。
 *
 * DSL 的 enableMaterialBackground=false 时 SDK 不会替我们关原生材质
 * （setupWindowContainer 只在 true 时调 toggleMaterialBackground），所以这里在
 * super.onCreate 后做完整窗口透明化（[WindowTransparency]）：关原生材质 +
 * 三层背景透明，窗口只剩 Compose 内容本身。
 */
class SpatialWindowActivity : SpatialStubActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        WindowTransparency.apply(this, "WINDOW_TRANSPARENT")
    }
}
