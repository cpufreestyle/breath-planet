package com.spatialfab.app

import com.pico.spatial.ui.design.PicoTheme
import com.pico.spatial.ui.foundation.dsl.DefaultWindowContainer
import com.pico.spatial.ui.foundation.dsl.Immersion
import com.pico.spatial.ui.foundation.dsl.SpatialAppScope
import com.pico.spatial.ui.foundation.dsl.Stage
import com.spatialfab.app.content.BreathSpace
import com.spatialfab.app.content.HomePage

/** Stage id，跨容器通信和现场排查都用它。 */
const val STAGE_BREATH_ID = "breath_room"

/** 透视↔沉浸混合度：100 全虚拟、0 全透视。默认留 30% 透视，星球浮在真实房间里。 */
const val STAGE_IMMERSION_DEFAULT = 70
const val STAGE_IMMERSION_MIN = 0
const val STAGE_IMMERSION_MAX = 100

/**
 * 两个容器：
 *  - planar `DefaultWindowContainer` 放 HUD，是用户可以拖动、缩放的窗口面板；
 *  - `Stage` 放 3D 舞台，只有 Stage（FullSpace）下 `HandTrackingProvider` /
 *    `ControllerTrackingProvider` 才会给出位姿，planar 容器里它们恒为 null。
 *
 * `Immersion(default, min, max)` 只在 Stage 建立时生效：运行时改混合度要走
 * `SpatialContainerManager`，而它在 SDK 里是 internal，应用侧拿不到。
 * 所以这里给的是一个能被系统手势来回滑的区间，默认 70 让真实房间透出来。
 */
fun mainApp(scope: SpatialAppScope) =
    with(scope) {
        DefaultWindowContainer {
            PicoTheme {
                HomePage()
            }
        }

        Stage(
            id = STAGE_BREATH_ID,
            immersion = Immersion(
                default = STAGE_IMMERSION_DEFAULT,
                min = STAGE_IMMERSION_MIN,
                max = STAGE_IMMERSION_MAX,
            ),
        ) {
            PicoTheme { BreathSpace() }
        }
    }
