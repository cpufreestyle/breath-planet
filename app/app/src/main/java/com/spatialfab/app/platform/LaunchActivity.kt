package com.spatialfab.app.platform

import android.os.Bundle
import android.util.Log
import com.pico.spatial.ui.platform.stub.SpatialLaunchActivity
import com.spatialfab.app.STAGE_BREATH_ID
import com.spatialfab.app.isPicoEmulator

/**
 * 应用主入口（manifest LAUNCHER）：承载 Full Space Stage。
 *
 * 模拟器一次性 Activity 重建：force-stop 后系统会复用遗留 Stage，复用时会带一块
 * 合成白底（重启模拟器才消失）。首次 onCreate 先走 super（Android 强制），随后
 * 关掉遗留 Stage，用当前 intent 重启自己并 return——首实例 finish，第二次
 * onCreate 因闸门已置位，正常创建唯一的新 Stage，不会双 BreathSpace，旧画面也
 * 不残留。真机不执行此分支，保持系统原路径。SpatialContainerManager 是 Kotlin
 * internal（JVM 层 public，与 SortScene 取 getGlobalPosition 同款），反射调用；
 * force-stop 后进程重置，下次冷启动仍会重建一次。
 *
 * super.onCreate 后再做窗口透明化（[WindowTransparency]）：模拟器上 Stage 内容层的
 * 空白区域会被合成为白面，透明主题 / 关 DSL 材质都不够，必须显式关原生材质并把
 * window / decorView / content 三层背景置透明。
 */
class LaunchActivity : SpatialLaunchActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        if (isPicoEmulator() && !recycled) {
            recycled = true
            runCatching {
                val mgr = Class.forName("com.pico.spatial.core.container.SpatialContainerManager")
                mgr.getMethod("closeStage", String::class.java).invoke(null, STAGE_BREATH_ID)
                Log.i("BREATH_", "STAGE_RECYCLE closed legacy stage=$STAGE_BREATH_ID, restarting")
            }.onFailure {
                Log.w("BREATH_", "STAGE_RECYCLE close failed: $it")
            }
            // 沿用当前 intent/extras 重启自己：首实例 finish，第二实例走正常路径建新 Stage。
            // 分支必须在 super.onCreate 之后（Android 强制调用，提前 return 会 SuperNotCalledException）
            startActivity(intent)
            finish()
            return
        }
        WindowTransparency.apply(this, "STAGE_TRANSPARENT")
    }

    private companion object {
        /** 进程级闸门：只重建一次；force-stop 后进程重置，冷启动再重建一次。 */
        var recycled = false
    }
}
