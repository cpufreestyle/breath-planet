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
private val STAR_POSITIONS = listOf(
    Vector3(-0.62f, 0.16f, -1.30f),
    Vector3(-0.21f, 0.16f, -1.46f),
    Vector3(0.21f, 0.16f, -1.46f),
    Vector3(0.62f, 0.16f, -1.30f),
    Vector3(0.0f, 0.60f, -1.55f),
    Vector3(0.0f, -0.28f, -1.55f),
)

private const val STAR_RADIUS = 0.11f

/** 点亮的星星颜色（暖金）与未点亮（冷灰蓝）。 */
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

    /** 呼吸球本体，半径随 breathPhase 变化。 */
    val orb: Entity = Entity().apply { setName("BreathOrb") }

    /** 6 颗星，下标即任务里的 0..5。 */
    val stars: List<Entity> = STAR_POSITIONS.mapIndexed { i, p ->
        Entity().apply {
            setName("Star_$i")
            components.set(
                TransformComponent().apply {
                    position = p
                    scaleBy(STAR_RADIUS)
                }
            )
            val mesh = MeshResource.createSphere(1f)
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
        orb.components.get<TransformComponent>()?.let {
            it.scaleVector = Vector3(r, r, r)
            it.position = Vector3(0f, 0.16f, -1.30f)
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
