package com.spatialfab.app.game

import android.util.Log

/**
 * 真机排查用的统一事件日志。
 *
 * 现场只靠这 5 个事件定位问题，比一句「点了没反应」有用得多：
 *
 *   BREATH_XR_READY   空间平台就绪 / 是否 FullSpace / SpatialView 是否交出回调
 *   BREATH_ROUND_START 回合开始（倒计时起点）
 *   BREATH_STAR_HIT   一次成功命中（含下标与累计数）
 *   BREATH_ROUND_END  回合结束（含原因：超时 or 点满）
 *   BREATH_REPLAY     一次重开（含重开后是否归零）
 *
 * 现场抓法:
 *   adb logcat -v threadtime | grep BREATH_
 */
object EventLog {

    private const val TAG = "BREATH_"

    /** 空间平台是否可用，以及 3D 场景是否真的挂上了。 */
    fun xrReady(
        isSpatial: Boolean,
        entities: Int,
        hasScene: Boolean,
        pointerLabel: String,
        pointerHasPose: Boolean,
        rawSample: String = "n/a",
    ) {
        Log.i(
            TAG,
            "XR_READY spatial=$isSpatial entities=$entities sceneAttached=$hasScene " +
                "input=$pointerLabel poseAvailable=$pointerHasPose raw=[$rawSample]",
        )
    }

    fun roundStart(seconds: Int) {
        Log.i(TAG, "ROUND_START at=${System.currentTimeMillis()} seconds=$seconds")
    }

    fun starHit(index: Int, lit: Int, source: String) {
        Log.i(TAG, "STAR_HIT index=$index lit=$lit/$litTotal source=$source")
    }

    fun roundEnd(lit: Int, reason: String) {
        Log.i(TAG, "ROUND_END lit=$lit reason=$reason")
    }

    fun replay(litBefore: Int, litAfter: Int, secondsAfter: Int) {
        Log.i(
            TAG,
            "REPLAY litBefore=$litBefore litAfter=$litAfter secondsLeft=$secondsAfter " +
                "clean=${litAfter == 0 && secondsAfter == 60}",
        )
    }

    /** 输入链路异常：例如射线可用但始终没命中任何东西。 */
    fun inputAnomaly(detail: String) {
        Log.w(TAG, "INPUT_ANOMALY $detail")
    }

    /** 空间音频挂载结果：ready / 加载通道 / 点声源数量。 */
    fun spatialAudio(ready: Boolean, sources: Int, via: String?) {
        Log.i(TAG, "SPATIAL_AUDIO ready=$ready sources=$sources via=$via")
    }

    /** 空间音频实际播放：名称 / 是否在播 / 时长。 */
    fun spatialPlay(name: String, playing: Boolean, durationMs: Long) {
        Log.i(TAG, "SPATIAL_PLAY name=$name playing=$playing durationMs=$durationMs")
    }

    private val litTotal: Int get() = BreathGameState.TOTAL_STARS
}
