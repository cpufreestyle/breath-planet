package com.spatialfab.app.game

import android.content.Context
import android.os.Bundle
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import com.pico.spatial.ui.platform.containers.OpenStageResult
import com.pico.spatial.ui.platform.containers.StageStyle
import com.pico.spatial.ui.platform.containers.openStage
import com.spatialfab.app.STAGE_BREATH_ID
import com.spatialfab.app.STAGE_IMMERSION_DEFAULT
import com.spatialfab.app.STAGE_IMMERSION_MAX
import com.spatialfab.app.STAGE_IMMERSION_MIN
import kotlinx.coroutines.withTimeoutOrNull

/**
 * 显式打开 Stage 容器。
 *
 * DSL 里的 `Stage(...)` 只是登记（logcat 只出现 `registerStage: breath_room`），
 * 容器要等系统把应用切进 FullSpace 才真正创建；模拟器上没有那个系统手势，
 * 3D 那一棵树就永远不 compose。`Context.openStage` 是 SDK 公开的自助入口。
 *
 * 混合度用 `pico.spatial.stage.*` 这组 bundle key 传，和 DSL 声明的区间保持一致。
 */
object SpatialStage {

    /** 上一次请求的结果，HUD 直接显示，现场排障不用连 logcat。 */
    var lastResult by mutableStateOf<String?>(null)
        private set

    /** Stage 里的 SpatialView 是否真的建起来了（[com.spatialfab.app.content.BreathSpace] 回调时置位）。 */
    var alive by mutableStateOf(false)
        private set

    fun markAlive() {
        alive = true
    }

    fun markDead() {
        alive = false
    }

    suspend fun open(context: Context) {
        lastResult = "requesting"
        EventLog.stageOpen("request name=$STAGE_BREATH_ID")
        val bundle = Bundle().apply {
            putInt("pico.spatial.stage.immersion", STAGE_IMMERSION_DEFAULT)
            putInt("pico.spatial.stage.immersion_min", STAGE_IMMERSION_MIN)
            putInt("pico.spatial.stage.immersion_max", STAGE_IMMERSION_MAX)
        }
        // 系统不回调时协程会一直挂着，加个超时把「没结果」也变成可见证据
        val result = withTimeoutOrNull(8000L) {
            context.openStage(STAGE_BREATH_ID, StageStyle.Full, bundle, null)
        }
        lastResult = when (result) {
            null -> "timeout"
            is OpenStageResult.Allowed -> "allowed"
            is OpenStageResult.NotAllowed -> "not_allowed"
            is OpenStageResult.Error -> "error(${result.code}) ${result.reason}"
        }
        EventLog.stageOpen(lastResult ?: "unknown")
    }
}
