package com.spatialfab.app.game

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

/**
 * adb broadcast 遥控：Windows 模拟器上 `input tap` 进不了空间浮动窗口（点 HUD 无效），
 * 用广播代替点击。真机手柄射线可用时不需要它。
 *
 * am broadcast -a com.spatialfab.app.STAGE   # 打开 3D 舞台
 * am broadcast -a com.spatialfab.app.START   # 开始一轮（房间挂载完才有遗物）
 * am broadcast -a com.spatialfab.app.STEP    # 交替「拿起 → 装箱」一次
 * am broadcast -a com.spatialfab.app.MUTE    # 切静音
 */
object RemoteCommands {
    const val ACTION_STAGE = "com.spatialfab.app.STAGE"
    const val ACTION_START = "com.spatialfab.app.START"
    const val ACTION_STEP = "com.spatialfab.app.STEP"
    const val ACTION_MUTE = "com.spatialfab.app.MUTE"

    private val mainScope = CoroutineScope(Dispatchers.Main.immediate)

    fun register(context: Context) {
        val receiver = object : BroadcastReceiver() {
            override fun onReceive(ctx: Context, intent: Intent) {
                when (intent.action) {
                    ACTION_STAGE -> if (!SpatialStage.alive) mainScope.launch { SpatialStage.open(ctx) }
                    ACTION_START -> BreathApp.start()
                    ACTION_STEP -> BreathApp.confirm("remote_step")
                    ACTION_MUTE -> BreathApp.toggleMute()
                }
            }
        }
        val filter = IntentFilter().apply {
            addAction(ACTION_STAGE)
            addAction(ACTION_START)
            addAction(ACTION_STEP)
            addAction(ACTION_MUTE)
        }
        context.registerReceiver(receiver, filter, Context.RECEIVER_EXPORTED)
    }
}
