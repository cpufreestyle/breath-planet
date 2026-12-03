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

/**
 * 两个容器：
 *  - planar `DefaultWindowContainer` 放 HUD，是用户可以拖动、缩放的窗口面板；
 *  - `Stage` 放 3D 舞台，只有 Stage（FullSpace）下 `HandTrackingProvider` /
 *    `ControllerTrackingProvider` 才会给出位姿，planar 容器里它们恒为 null。
 *
 * `Immersion(default = 100)` 是透视↔沉浸的混合度：100 全虚拟、0 全透视，
 * 用户可以在系统手势里实时把呼吸星球「叠」进真实房间。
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
            immersion = Immersion(default = 100, min = 0, max = 100),
        ) {
            PicoTheme { BreathSpace() }
        }
    }
