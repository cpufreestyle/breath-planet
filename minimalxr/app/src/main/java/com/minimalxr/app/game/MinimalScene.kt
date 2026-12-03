package com.minimalxr.app.game

import com.pico.spatial.core.ecs.CollisionComponent
import com.pico.spatial.core.ecs.Entity
import com.pico.spatial.core.ecs.ModelComponent
import com.pico.spatial.core.ecs.TransformComponent
import com.pico.spatial.core.ecs.resource.MeshResource
import com.pico.spatial.core.ecs.resource.PhysicsMaterialResource
import com.pico.spatial.core.ecs.resource.ShapeResource
import com.pico.spatial.core.ecs.resource.UnlitMaterial
import com.pico.spatial.core.math.Color4
import com.pico.spatial.core.math.Vector3

/** 未命中 = 冷灰蓝；命中 = 亮青。 */
private val IDLE_COLOR = Color4(0.35f, 0.40f, 0.50f, 1.0f)
private val HIT_COLOR = Color4(0.25f, 0.95f, 0.85f, 1.0f)

/**
 * 最小 XR 场景：前方 3 个方块，带碰撞体，可被射线命中并变色。
 * 全部用 `MeshResource.createBox` 程序生成，不下载素材。
 */
class MinimalScene {
    val root: Entity = Entity().apply { setName("MinimalRoot") }

    // SpatialView 的坐标空间以视图几何中心为原点，量级与视图尺寸同阶
    // （官方样例用 0.3 / 0.38 这类数值），不是世界米制。放到 -1.2m 会被裁剪掉。
    private val positions = listOf(
        Vector3(-0.22f, 0.02f, 0.0f),
        Vector3(0.0f, 0.02f, 0.0f),
        Vector3(0.22f, 0.02f, 0.0f),
    )

    // 与官方样例一致：mesh 自带尺寸，scale 用默认值 1（不去动 scaleVector）
    // 单位立方体（边长 1）× scale 0.12 ≈ 视图量级上的小方块
    private val meshes = positions.map { MeshResource.createBox(Vector3(1f), 0.0f) }
    private val cubeScale = 0.12f

    val cubes: List<Entity> = positions.mapIndexed { i, p ->
        Entity().apply {
            setName("Cube_$i")
            components.set(
                TransformComponent().apply {
                    position = p
                    scaleVector = Vector3(cubeScale, cubeScale, cubeScale)
                }
            )
            components.set(
                ModelComponent(meshes[i], UnlitMaterial.create().apply { setBaseColor(IDLE_COLOR) })
            )
            components.set(
                CollisionComponent(
                    listOf(ShapeResource.createStaticMesh(meshes[i])),
                    PhysicsMaterialResource(),
                )
            )
        }
    }

    private val hitSet = mutableSetOf<Int>()

    fun assemble() {
        cubes.forEach { root.addChild(it) }
    }

    fun cubeIndexOf(entity: Entity): Int = cubes.indexOfFirst { it == entity }

    fun markHit(index: Int) {
        if (!hitSet.add(index)) return
        setColor(index, HIT_COLOR)
    }

    /** 无射线输入时的兜底：命中下一个未命中的方块。 */
    fun markNext() {
        val idx = cubes.indices.firstOrNull { !hitSet.contains(it) } ?: 0
        markHit(idx)
    }

    private fun setColor(index: Int, color: Color4) {
        val cube = cubes.getOrNull(index) ?: return
        val model = cube.components.get<ModelComponent>() ?: return
        (model.materials.firstOrNull() as? UnlitMaterial)?.setBaseColor(color)
    }

    fun destroy() {
        root.destroy(true)
    }
}
