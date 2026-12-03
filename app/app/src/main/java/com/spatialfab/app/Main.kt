package com.spatialfab.app

import com.pico.spatial.ui.design.PicoTheme
import com.pico.spatial.ui.foundation.dsl.DefaultStage
import com.pico.spatial.ui.foundation.dsl.SpatialAppScope
import com.spatialfab.app.content.HomePage

/**
 * 应用入口。
 *
 * 用 `DefaultStage` 而不是 `DefaultWindowContainer`：
 * Stage = Full Space，只有在 Full Space 下 HMD / 手 / 控制器追踪才可用
 * （`ControllerTrackingProvider`、`HandTrackingProvider` 都标注 `@RequiredFullSpace`）。
 * WindowContainer = Shared Space，模拟器实测 `poseAvailable=false`，拿不到射线。
 *
 * manifest 里对应的 `pico.spatial.stage.style=1`（Mixed）保留房间视野，
 * 坐姿下能看到真实环境，符合「坐着玩」的定位。
 */
fun mainApp(scope: SpatialAppScope) =
    with(scope) {
        DefaultStage {
            PicoTheme {
                HomePage()
            }
        }
    }
