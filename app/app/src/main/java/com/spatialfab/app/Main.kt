package com.spatialfab.app

import androidx.compose.ui.unit.dp
import com.pico.spatial.ui.design.PicoTheme
import com.pico.spatial.ui.foundation.dsl.DefaultWindowContainer
import com.pico.spatial.ui.foundation.dsl.Form
import com.pico.spatial.ui.foundation.dsl.Immersion
import com.pico.spatial.ui.foundation.dsl.SpatialAppScope
import com.pico.spatial.ui.foundation.dsl.Stage
import com.pico.spatial.ui.foundation.dsl.WindowContainer
import com.pico.spatial.ui.foundation.dsl.WindowContainerSize
import com.pico.spatial.ui.foundation.dsl.WorldScale
import com.pico.spatial.ui.platform.resize.ContainerResizeType
import com.spatialfab.app.content.BreathSpace
import com.spatialfab.app.content.HomePage
import com.spatialfab.app.content.MinimalSpatialTest
import com.spatialfab.app.content.RelicAlbum

/**
 * 临时开关：设为 true 时 Stage 里只跑「官方文档示例级别」的最小 SpatialView 复现，
 * 用于判定 3D 冻帧是模拟器/驱动问题还是本项目代码问题（2026-12-04 已实测：
 * ECS 每帧更新但屏幕 0 像素变化，SPR 持续 skip blit，确认是模拟器侧问题）。
 * 正常交付保持 false。
 */
private const val USE_MINIMAL_TEST = false

/** Stage id，跨容器通信和现场排查都用它；与 manifest 的 pico.spatial.stage.id 一致。 */
const val STAGE_BREATH_ID = "BreathPlanetStage"

/** 遗物手账体积窗 id；与 HUD 按钮 / ALBUM 广播共用。 */
const val ALBUM_WINDOW_ID = "breath_album"

/** 透视↔沉浸混合度：100 全虚拟、0 全透视。默认 35，真实房间占大部分，系统手势仍可拉满。 */
const val STAGE_IMMERSION_DEFAULT = 35
const val STAGE_IMMERSION_MIN = 0
const val STAGE_IMMERSION_MAX = 100

/**
 * 三态容器（对应官方评分「这是一款真正的空间应用，多窗口是基本要求」）：
 *  - planar `DefaultWindowContainer` 放 HUD。模拟器上它还是帧管线起搏器——
 *    SPR 冻结会停掉 Stage 的帧回调，planar 窗口活着两棵树的 update 就能继续。
 *  - `WindowContainer(form = Form.Volumetric)` 放遗物手账：可摆在桌角的 3D 玻璃箱，
 *    只读进程级 [com.spatialfab.app.game.BreathApp] 单例，Stage 冻帧时它照常刷新。
 *  - `Stage`（Full Space）放 3D 装箱场景。planar 容器是 Shared Space，
 *    `@RequiredFullSpace` 的手柄/手势追踪拿不到位姿，只有 Stage 下射线可用。
 *
 * 三棵树共享同一份状态；时钟只在 Stage 里推进（BreathApp.tick），
 * 手账容器只读不 tick，避免多窗口各自跑一份导致「世界时间翻倍」。
 *
 * 注意不能用 `DefaultStage` 代替 `Stage`：DefaultStage 是"默认容器"注册，
 * 与 DefaultWindowContainer 互斥（启动即 IllegalStateException）。
 */
fun mainApp(scope: SpatialAppScope) =
    with(scope) {
        DefaultWindowContainer {
            PicoTheme { HomePage() }
        }

        WindowContainer(
            id = ALBUM_WINDOW_ID,
            form = Form.Volumetric,
            defaultSize = WindowContainerSize(width = 1100.dp, height = 1300.dp, depth = 260.dp),
            resizeType = ContainerResizeType.ContentSize,
            worldScale = WorldScale.Dynamic,
            enableMaterialBackground = false,
        ) {
            PicoTheme { RelicAlbum() }
        }

        Stage(
            id = STAGE_BREATH_ID,
            immersion = Immersion(
                default = STAGE_IMMERSION_DEFAULT,
                min = STAGE_IMMERSION_MIN,
                max = STAGE_IMMERSION_MAX,
            ),
        ) {
            PicoTheme {
                if (USE_MINIMAL_TEST) MinimalSpatialTest() else BreathSpace()
            }
        }
    }
