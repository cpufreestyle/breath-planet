package com.spatialfab.app.platform

import android.app.Application
import com.pico.spatial.ui.foundation.dsl.launch
import com.spatialfab.app.game.RemoteCommands
import com.spatialfab.app.mainApp

class SpatialApplication : Application() {
    override fun onCreate() {
        super.onCreate()
        RemoteCommands.register(this)
        // Stage 回收在 LaunchActivity.onCreate 的 super 之前做：launch 已完成 SDK 初始化、
        // 新 Stage 尚未创建，固定「先关旧再建新」；放这里会与 Stage 创建抢时序。
        launch(::mainApp)
    }
}
