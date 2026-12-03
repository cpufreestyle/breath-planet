package com.spatialfab.app.game

import com.pico.spatial.core.ecs.CollisionComponent
import com.pico.spatial.core.ecs.Entity
import com.pico.spatial.core.ecs.ModelComponent
import com.pico.spatial.core.ecs.TransformComponent
import com.pico.spatial.core.ecs.resource.MeshResource
import com.pico.spatial.core.ecs.resource.PhysicallyBasedMaterial
import com.pico.spatial.core.ecs.resource.PhysicsMaterialResource
import com.pico.spatial.core.ecs.resource.ShapeResource
import com.pico.spatial.core.math.Color4
import com.pico.spatial.core.math.Vector3

/** 星星三个站位：左、中、右（任务书要求）。 */
// SpatialView 的坐标空间以视图几何中心为原点，量级与视图尺寸同阶，
// 不是世界米制（官方样例用 0.3 / 0.38 这类数值）。
// 布局目标（坐姿、不扭头）：6 颗星全部落在视窗中部横向 ±0.30、
// 纵向 -0.10..+0.22 的范围内，且都在球体外侧，不遮挡 HUD 文字。
private val STAR_POSITIONS = listOf(
    Vector3(-0.22f, 0.30f, 0.02f),
    Vector3(-0.28f, 0.20f, 0.02f),
    Vector3(-0.22f, 0.10f, 0.02f),
    Vector3(0.22f, 0.30f, 0.02f),
    Vector3(0.28f, 0.20f, 0.02f),
    Vector3(0.22f, 0.10f, 0.02f),
)

private const val STAR_RADIUS = 0.022f

/** 点亮的星星颜色（暖金）与未点亮（冷灰蓝）。 */
val ORB_COLOR = Color4(0.35f, 0.80f, 1.0f, 1.0f)
val STAR_LIT_COLOR = Color4(1.0f, 0.82f, 0.35f, 1.0f)
val STAR_DIM_COLOR = Color4(0.30f, 0.34f, 0.45f, 1.0f)

/**
 * 建出「一颗呼吸球 + 6 颗星」的 3D 场景。
 *
 * 全部用 `MeshResource.create*` 程序生成，不下载任何素材（任务书 M1 要求）。
 * 星星都带 `CollisionComponent`，让 `scene.rayCast` 能打中。
 */
class BreathScene {
    val root: Entity = Entity().apply { setName("BreathRoot") }

    /**
     * 呼吸球本体，半径随 breathPhase 变化。
     *
     * 单位球 mesh（半径 1）配 scale 缩放，避免每帧重建 mesh。
     * 这里必须显式挂 ModelComponent，否则场景里只有星星没有球。
     */
    val orb: Entity = Entity().apply {
        setName("BreathOrb")
        components.set(
            ModelComponent(
                MeshResource.createSphere(1f),
                PhysicallyBasedMaterial.create().apply { setBaseColor(ORB_COLOR) },
            )
        )
    }

    /** 6 颗星，下标即任务里的 0..5。 */
    val stars: List<Entity> = STAR_POSITIONS.mapIndexed { i, p ->
        Entity().apply {
            setName("Star_$i")
            components.set(TransformComponent().apply { position = p })
            val mesh = MeshResource.createSphere(STAR_RADIUS)
            components.set(
                ModelComponent(
                    mesh,
                    PhysicallyBasedMaterial.create().apply { setBaseColor(STAR_DIM_COLOR) },
                )
            )
            components.set(
                CollisionComponent(
                    listOf(ShapeResource.createStaticMesh(mesh)),
                    PhysicsMaterialResource(),
                )
            )
        }
    }

    /**
     * 组装好所有 Entity，随后由调用方在 `SpatialView` 的 lambda 里执行
     * `content.addEntity(scene.root)`，这样 content 的具体类型交给 SDK 推断。
     */
    fun assemble() {
        stars.forEach { root.addChild(it) }
        root.addChild(orb)
    }

    /** 按呼吸相位更新球体半径；球永远在玩家正前方。 */
    fun updateBreath(phase: Float) {
        val r = breathRadius(phase)
        // 单位球 mesh × scale；视图量级 0.055~0.085，约等于视窗高度的 5%~9%，
        // 坐姿下不需要扭头就能看全，也不至于压住 HUD 文字。
        val viewScale = r * 0.20f
        orb.components.get<TransformComponent>()?.let {
            it.scaleVector = Vector3(viewScale, viewScale, viewScale)
            it.position = Vector3(0f, 0.20f, 0.10f)
        }
    }

    /** 点亮/熄灭某一颗星的材质色。 */
    fun setStarLit(index: Int, lit: Boolean) {
        val star = stars.getOrNull(index) ?: return
        val model = star.components.get<ModelComponent>() ?: return
        val mat = model.materials.firstOrNull() as? PhysicallyBasedMaterial ?: return
        mat.setBaseColor(if (lit) STAR_LIT_COLOR else STAR_DIM_COLOR)
    }

    /** 射线命中结果对应的星星下标，未命中任何星星返回 -1。 */
    fun starIndexOf(entity: Entity): Int = stars.indexOfFirst { it == entity }

    fun refreshStars(lightedSet: Set<Int>) {
        stars.indices.forEach { setStarLit(it, lightedSet.contains(it)) }
    }

    fun destroy() {
        root.destroy(true)
    }
}
