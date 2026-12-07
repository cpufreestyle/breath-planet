package com.spatialfab.app

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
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
import com.pico.spatial.ui.platform.resize.CaptionBarType
import com.pico.spatial.ui.platform.resize.ContainerResizeType
import com.pico.spatial.ui.platform.resize.VolumeBasePanelType
import com.spatialfab.app.content.BreathSpace
import com.spatialfab.app.content.EmulatorUiWindow
import com.spatialfab.app.content.HomePage
import com.spatialfab.app.content.MinimalSpatialTest
import com.spatialfab.app.content.RelicAlbum
import com.spatialfab.app.platform.SpatialWindowActivity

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

/** 模拟器专用 UI 窗口 id：Emulator 6.3.0 不渲染 AttachmentPanel，UI 走独立 planar 窗口。 */
const val EMULATOR_UI_WINDOW_ID = "breath_emulator_ui"

/**
 * PICO 模拟器检测：Main 注册窗口与 BreathSpace 共用这个函数，避免两处判定不一致。
 * 实测 ro.product.device=pico_spaceos_emulator_x86_64、model=swan_x86_64，
 * 三个字段任一含 emulator / x86_64 即视为模拟器（真机是 arm64，不会误中）。
 */
internal fun isPicoEmulator(): Boolean {
    val fields = listOf(android.os.Build.DEVICE, android.os.Build.MODEL, android.os.Build.FINGERPRINT)
    return fields.any {
        it.contains("emulator", ignoreCase = true) || it.contains("x86_64", ignoreCase = true)
    }
}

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
            resizeType = ContainerResizeType.Automatic,
            worldScale = WorldScale.Dynamic,
            enableMaterialBackground = false,
            defaultCaptionBarType = CaptionBarType.Default,
            defaultVolumeBasePanelType = VolumeBasePanelType.Default,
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
                // 模拟器上 Stage 内容层空白会被合成白面：Compose 根显式透明，
                // 与 LaunchActivity 的窗口透明化共同兜底
                androidx.compose.foundation.layout.Box(
                    Modifier
                        .fillMaxSize()
                        .background(Color.Transparent),
                ) {
                    if (USE_MINIMAL_TEST) MinimalSpatialTest() else BreathSpace()
                }
            }
        }

        // Emulator 6.3.0 专用：AttachmentPanel 不渲染、Stage 内覆盖层被 FullSpace 忽略，
        // UI 走这个独立 planar 窗口（BreathSpace 起来后打开）。真机不注册。
        // 模拟器上窗口空白区域会被合成为白面（透明主题 / 关原生材质均无效），
        // 所以用内容尺寸（ContentSize）：窗口收到实际面板大小，没有空白可铺白；
        // 透明承载 Activity 保留，但不再依赖它做全屏透明覆盖。
        if (isPicoEmulator()) {
            WindowContainer(
                id = EMULATOR_UI_WINDOW_ID,
                defaultSize = WindowContainerSize(width = 650.dp, height = 420.dp),
                resizeType = ContainerResizeType.ContentSize,
                enableMaterialBackground = false,
                targetActivity = SpatialWindowActivity::class.java,
            ) {
                PicoTheme { EmulatorUiWindow() }
            }
        }
    }
