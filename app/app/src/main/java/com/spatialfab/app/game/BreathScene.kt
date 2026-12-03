package com.spatialfab.app.game

import com.pico.spatial.core.ecs.CollisionComponent
import com.pico.spatial.core.ecs.DirectionalLightComponent
import com.pico.spatial.core.ecs.Entity
import com.pico.spatial.core.ecs.ModelComponent
import com.pico.spatial.core.ecs.TransformComponent
import com.pico.spatial.core.ecs.resource.MeshResource
import com.pico.spatial.core.ecs.resource.PhysicallyBasedMaterial
import com.pico.spatial.core.ecs.resource.PhysicsMaterialResource
import com.pico.spatial.core.ecs.resource.ShapeResource
import com.pico.spatial.core.math.Color4
import com.pico.spatial.core.math.Vector3
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.sin
import kotlin.math.sqrt
import kotlin.random.Random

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

// Stage（FullSpace）下用世界米制。模拟器没有透视画面，背景永远是纯黑，
// 所以 3D 内容必须自己铺满视野，远景星群 + 暗行星负责纵深。
// 实测模拟器虚拟 HMD 眼高 1.6m、视线接近水平、垂直视场角约 75°，
// 而 HUD 那块平面窗口挡在画面左上（约 x 140..490、y 230..460），
// 因此球放在眼高下方、6 颗星分列左右两侧，全部避开面板遮挡。
private const val EYE_HEIGHT = 1.6f
private const val ORB_HEIGHT_WORLD = 0.95f
private const val ORB_DISTANCE_WORLD = 2.4f
private val STAR_POSITIONS_WORLD = listOf(
    Vector3(-1.50f, 1.60f, -ORB_DISTANCE_WORLD),
    Vector3(-1.25f, 1.95f, -ORB_DISTANCE_WORLD),
    Vector3(-1.25f, 1.25f, -ORB_DISTANCE_WORLD),
    Vector3(1.50f, 1.60f, -ORB_DISTANCE_WORLD),
    Vector3(1.25f, 1.95f, -ORB_DISTANCE_WORLD),
    Vector3(1.25f, 1.25f, -ORB_DISTANCE_WORLD),
)

private const val STAR_RADIUS = 0.022f
private const val STAR_RADIUS_WORLD = 0.075f

/** 点亮的星星颜色（暖金）与未点亮（冷灰蓝）。 */
val ORB_COLOR = Color4(0.35f, 0.80f, 1.0f, 1.0f)
val STAR_LIT_COLOR = Color4(1.0f, 0.82f, 0.35f, 1.0f)
val STAR_DIM_COLOR = Color4(0.30f, 0.34f, 0.45f, 1.0f)

// Stage 里没有任何场景光源，纯 baseColor 的 PBR 材质会被渲成全黑，
// 所以球和星都必须自带发光色，点亮状态靠 emissive 亮度差区分。
// 未点亮也要给到 0.10 以上：背景是纯黑，再暗就数不出有几颗星。
private val ORB_EMISSIVE = Color4(0.16f, 0.45f, 0.60f, 1.0f)
private val STAR_LIT_EMISSIVE = Color4(0.95f, 0.72f, 0.26f, 1.0f)
private val STAR_DIM_EMISSIVE = Color4(0.10f, 0.13f, 0.20f, 1.0f)

private fun glowMaterial(base: Color4, emissive: Color4, roughness: Float = 0.65f) =
    PhysicallyBasedMaterial.create().apply {
        setBaseColor(base)
        setEmissiveColor(emissive)
        setRoughness(roughness)
        setMetallic(0f)
    }

private const val BACKDROP_COUNT = 90
private const val BACKDROP_SEED = 0xBEE7

/**
 * 建出「一颗呼吸球 + 6 颗星」的 3D 场景。
 *
 * 全部用 `MeshResource.create*` 程序生成，不下载任何素材（任务书 M1 要求）。
 * 星星都带 `CollisionComponent`，让 `scene.rayCast` 能打中。
 */
class BreathScene(private val world: Boolean = false) {
    val root: Entity = Entity().apply { setName("BreathRoot") }

    private val starPositions = if (world) STAR_POSITIONS_WORLD else STAR_POSITIONS
    private val starRadius = if (world) STAR_RADIUS_WORLD else STAR_RADIUS

    /**
     * 呼吸球本体，半径随 breathPhase 变化。
     *
     * 单位球 mesh（半径 1）配 scale 缩放，避免每帧重建 mesh。
     * 这里必须显式挂 ModelComponent，否则场景里只有星星没有球。
     */
    val orb: Entity = Entity().apply {
        setName("BreathOrb")
        components.set(TransformComponent())
        components.set(
            ModelComponent(
                MeshResource.createSphere(1f),
                glowMaterial(ORB_COLOR, ORB_EMISSIVE),
            )
        )
    }

    /** 6 颗星，下标即任务里的 0..5。 */
    val stars: List<Entity> = starPositions.mapIndexed { i, p ->
        Entity().apply {
            setName("Star_$i")
            components.set(TransformComponent().apply { position = p })
            val mesh = MeshResource.createSphere(starRadius)
            components.set(
                ModelComponent(
                    mesh,
                    glowMaterial(STAR_DIM_COLOR, STAR_DIM_EMISSIVE),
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
        backdrop().forEach { root.addChild(it) }
        // 平行光方向就是根的朝向，给球体一点明暗过渡，不然只剩一团平光看不出错位
        root.components.set(DirectionalLightComponent(Color4(1f, 1f, 1f, 1f), 1.5f))
    }

    /**
     * 远景星群 + 一颗暗行星，只在 Stage 下生成。
     *
     * 模拟器给不出透视画面，舞台背景永远是纯黑；不自己铺出纵深，玩家看到的就是
     * 「黑底上浮了一块 HUD」。坐标按世界米制撒在 4~9m 的前向半球上。
     */
    private fun backdrop(): List<Entity> {
        if (!world) return emptyList()
        val rng = Random(BACKDROP_SEED)
        val unitSphere = MeshResource.createSphere(1f)
        val field = (0 until BACKDROP_COUNT).map { i ->
            val cosT = rng.nextFloat() * 2f - 1f
            val sinT = sqrt(1f - cosT * cosT)
            val azimuth = rng.nextFloat() * 6.2832f
            val depth = 4f + rng.nextFloat() * 5f
            val size = 0.03f + rng.nextFloat() * 0.06f
            val tint = when (i % 5) {
                0 -> Color4(0.85f, 0.90f, 1f, 1f)
                1 -> Color4(1f, 0.92f, 0.78f, 1f)
                2 -> Color4(0.78f, 1f, 0.96f, 1f)
                3 -> Color4(0.95f, 0.80f, 1f, 1f)
                else -> Color4(1f, 1f, 1f, 1f)
            }
            Entity().apply {
                setName("Backdrop_$i")
                components.set(
                    TransformComponent().apply {
                        position = Vector3(
                            sinT * cos(azimuth) * depth,
                            sinT * sin(azimuth) * depth * 0.7f + EYE_HEIGHT,
                            -abs(cosT) * depth,
                        )
                        scaleVector = Vector3(size, size, size)
                    }
                )
                components.set(ModelComponent(unitSphere, glowMaterial(tint, tint, roughness = 1f)))
            }
        }
        val planet = Entity().apply {
            setName("BackdropPlanet")
            components.set(
                TransformComponent().apply {
                    position = Vector3(1.9f, 1.5f, -6.5f)
                    scaleVector = Vector3(1.5f, 1.5f, 1.5f)
                }
            )
            components.set(
                ModelComponent(
                    unitSphere,
                    glowMaterial(Color4(0.24f, 0.16f, 0.38f, 1f), Color4(0.10f, 0.06f, 0.18f, 1f)),
                )
            )
        }
        return field + planet
    }

    /** 按呼吸相位更新球体半径；球永远在玩家正前方。 */
    fun updateBreath(phase: Float) {
        val r = breathRadius(phase)
        // Stage 下 breathRadius 就是米制半径（0.18~0.30m，约一只沙滩球）；
        // planar 视图量级只有 ±0.3，需要再乘 0.20 才不撑满画面。
        val scale = if (world) r else r * 0.20f
        val position =
            if (world) Vector3(0f, ORB_HEIGHT_WORLD, -ORB_DISTANCE_WORLD) else Vector3(0f, 0.20f, 0.10f)
        orb.components.get<TransformComponent>()?.let {
            it.scaleVector = Vector3(scale, scale, scale)
            it.position = position
        }
    }

    /** 点亮/熄灭某一颗星的材质色。 */
    fun setStarLit(index: Int, lit: Boolean) {
        val star = stars.getOrNull(index) ?: return
        val model = star.components.get<ModelComponent>() ?: return
        val mat = model.materials.firstOrNull() as? PhysicallyBasedMaterial ?: return
        mat.setBaseColor(if (lit) STAR_LIT_COLOR else STAR_DIM_COLOR)
        mat.setEmissiveColor(if (lit) STAR_LIT_EMISSIVE else STAR_DIM_EMISSIVE)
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
