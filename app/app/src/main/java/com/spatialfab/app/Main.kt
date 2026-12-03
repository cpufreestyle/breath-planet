package com.spatialfab.app

import com.pico.spatial.ui.design.PicoTheme
import com.pico.spatial.ui.foundation.dsl.DefaultWindowContainer
import com.pico.spatial.ui.foundation.dsl.Immersion
import com.pico.spatial.ui.foundation.dsl.SpatialAppScope
import com.pico.spatial.ui.foundation.dsl.Stage
import com.spatialfab.app.content.BreathSpace
import com.spatialfab.app.content.HomePage

/** Stage id，跨容器通信和现场排查都用它；与 manifest 的 pico.spatial.stage.id 一致。 */
const val STAGE_BREATH_ID = "BreathPlanetStage"

/** 透视↔沉浸混合度：100 全虚拟、0 全透视。默认留 30% 透视，房间浮在真实环境里。 */
const val STAGE_IMMERSION_DEFAULT = 70
const val STAGE_IMMERSION_MIN = 0
const val STAGE_IMMERSION_MAX = 100

/**
 * 双容器：
 *  - planar `DefaultWindowContainer` 放 HUD。模拟器上它还是帧管线起搏器——
 *    SPR 冻结会停掉 Stage 的帧回调，planar 窗口活着两棵树的 update 就能继续。
 *  - `Stage`（Full Space）放 3D 场景。真机结论：planar 容器是 Shared Space，
 *    `@RequiredFullSpace` 的手柄/手势追踪拿不到位姿，只有 Stage 下射线可用。
 *
 * 注意不能用 `DefaultStage` 代替 `Stage`：DefaultStage 是"默认容器"注册，
 * 与 DefaultWindowContainer 互斥（启动即 IllegalStateException）。
 *
 * HUD 有两份（planar + 场景内 AttachmentPanel）：模拟器靠 planar（AttachmentPanel
 * 随 SPR 冻结），真机若 planar 窗口在 Full Space 不显示则靠场景内那份。
 * 两份都走 [com.spatialfab.app.game.BreathApp] 单例，操作同源不冲突。
 */
fun mainApp(scope: SpatialAppScope) =
    with(scope) {
        DefaultWindowContainer {
            PicoTheme { HomePage() }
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
