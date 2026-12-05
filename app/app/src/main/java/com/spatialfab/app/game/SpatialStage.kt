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
 * Stage 打开兜底。
 *
 * 正常路径：manifest 声明的 Stage 由 `DefaultStage` 在应用启动时创建，
 * 不需要显式打开。这里只处理「Stage 没起来」的异常场景
 * （模拟器上偶发容器未自动创建），通过 `Context.openStage` 自助拉起。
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
            context.openStage(STAGE_BREATH_ID, StageStyle.Mixed, bundle, null)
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
