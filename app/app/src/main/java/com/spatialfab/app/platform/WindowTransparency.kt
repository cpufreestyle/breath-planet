package com.spatialfab.app.platform

import android.app.Activity
import android.graphics.Color
import android.graphics.drawable.ColorDrawable
import android.util.Log
import android.view.View
import android.view.Window

/**
 * 窗口透明化：模拟器上空白窗口/内容层会被合成为白面（官方 Settings 对照无白块，
 * 白块只出现在本应用），透明主题与关 DSL 材质都不够，需要把原生材质显式关掉并
 * 把 window / decorView / content 三层背景全部置透明。
 *
 * [com.pico.spatial.ui.platform.MaterialKt.toggleMaterialBackground] 在 JVM 层 public
 * 但 Kotlin internal（与 SortScene 取 getGlobalPosition 同款），只能反射调用。
 */
object WindowTransparency {
    /**
     * @param tag 日志前缀，用于区分是哪个窗口（STAGE / 模拟器 UI 窗）
     */
    fun apply(activity: Activity, tag: String) {
        val toggleOk = runCatching {
            val kt = Class.forName("com.pico.spatial.ui.platform.MaterialKt")
            kt.getMethod("toggleMaterialBackground", Window::class.java, Boolean::class.javaPrimitiveType)
                .invoke(null, activity.window, false)
        }.isSuccess
        if (!toggleOk) Log.w("BREATH_", "$tag toggleMaterialBackground failed")
        activity.window.setBackgroundDrawable(ColorDrawable(Color.TRANSPARENT))
        activity.window.decorView.setBackgroundColor(Color.TRANSPARENT)
        activity.findViewById<View>(android.R.id.content).setBackgroundColor(Color.TRANSPARENT)
        Log.i("BREATH_", "$tag prepared toggleOk=$toggleOk")
    }
}
