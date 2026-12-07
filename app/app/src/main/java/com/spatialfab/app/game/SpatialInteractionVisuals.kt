package com.spatialfab.app.game

import com.pico.spatial.core.ecs.Entity
import com.pico.spatial.core.ecs.ModelComponent
import com.pico.spatial.core.ecs.TransformComponent
import com.pico.spatial.core.ecs.resource.BlendingMode
import com.pico.spatial.core.ecs.resource.MaterialCullingMode
import com.pico.spatial.core.ecs.resource.MeshResource
import com.pico.spatial.core.ecs.resource.UnlitMaterial
import com.pico.spatial.core.math.Color4
import com.pico.spatial.core.math.Vector3

private fun glowMaterial(alpha: Float): UnlitMaterial =
    UnlitMaterial.create(BlendingMode.TRANSPARENT).apply {
        setBaseColor(Color4(0.56f, 0.84f, 1f, alpha))
        setOpacity(alpha)
        setDepthTest(true)
        setDepthWrite(false)
        setCullingMode(MaterialCullingMode.NONE)
    }

/**
 * 可见指向光线：一串细小冰蓝球 + 命中点小球。
 * 实体在首次显示时一次性建好、之后只改 TransformComponent 与 enabled；
 * 都是 root 的子节点，Dispose 由 root.destroy(true) 统一回收。
 */
class PointerVisuals(private val root: Entity) {
    private val dots = arrayOfNulls<Entity>(DOT_COUNT)
    private var endpoint: Entity? = null

    private fun ensure() {
        if (dots[0] != null) return
        val mesh = MeshResource.createSphere(1f)
        val dotMat = glowMaterial(0.5f)
        for (i in dots.indices) {
            dots[i] = Entity().apply {
                setName("RayDot_$i")
                components.set(TransformComponent())
                components.set(ModelComponent(mesh, dotMat))
                enabled = false
                root.addChild(this)
            }
        }
        endpoint = Entity().apply {
            setName("RayEndpoint")
            components.set(TransformComponent())
            components.set(ModelComponent(mesh, glowMaterial(0.9f)))
            enabled = false
            root.addChild(this)
        }
    }

    /** 沿射线铺点；[hitDistance] 为命中距离，null 时只画到空闲长度。 */
    fun show(ray: AimRay, hitDistance: Float?) {
        ensure()
        val length = (hitDistance ?: IDLE_LENGTH).coerceIn(MIN_LENGTH, MAX_LENGTH)
        val step = length / (DOT_COUNT + 1)
        for (i in dots.indices) {
            val d = step * (i + 1)
            val scale = DOT_SIZE * (1f - 0.4f * i / DOT_COUNT)
            dots[i]?.apply {
                enabled = true
                components.get<TransformComponent>()?.apply {
                    position = Vector3(
                        ray.position.x + ray.direction.x * d,
                        ray.position.y + ray.direction.y * d,
                        ray.position.z + ray.direction.z * d,
                    )
                    scaleVector = Vector3(scale, scale, scale)
                }
            }
        }
        endpoint?.apply {
            enabled = hitDistance != null
            if (hitDistance != null) {
                components.get<TransformComponent>()?.apply {
                    position = Vector3(
                        ray.position.x + ray.direction.x * length,
                        ray.position.y + ray.direction.y * length,
                        ray.position.z + ray.direction.z * length,
                    )
                    scaleVector = Vector3(ENDPOINT_SIZE, ENDPOINT_SIZE, ENDPOINT_SIZE)
                }
            }
        }
    }

    fun hide() {
        dots.forEach { it?.enabled = false }
        endpoint?.enabled = false
    }

    companion object {
        private const val DOT_COUNT = 12
        private const val DOT_SIZE = 0.006f
        private const val ENDPOINT_SIZE = 0.014f
        private const val IDLE_LENGTH = 2.2f
        private const val MIN_LENGTH = 0.25f
        private const val MAX_LENGTH = 3.2f
    }
}

/**
 * hover / 指向高亮壳：套在目标外的一层低透明冰蓝球壳。
 * POINTING 一层淡壳，SELECTED 更亮一档；各一个实体，只切换 enabled 与变换。
 */
class HoverHighlight(private val root: Entity) {
    private var pointingShell: Entity? = null
    private var selectedShell: Entity? = null

    private fun ensure(): Pair<Entity, Entity> {
        val p = pointingShell
        val s = selectedShell
        if (p != null && s != null) return p to s
        val mesh = MeshResource.createSphere(1f)
        fun shell(name: String, alpha: Float) = Entity().apply {
            setName(name)
            components.set(TransformComponent())
            components.set(ModelComponent(mesh, glowMaterial(alpha)))
            enabled = false
            root.addChild(this)
        }
        pointingShell = shell("HoverShellPointing", 0.16f)
        selectedShell = shell("HoverShellSelected", 0.32f)
        return pointingShell!! to selectedShell!!
    }

    fun show(center: Vector3, radius: Float, state: TargetVisualState) {
        val (pointing, selected) = ensure()
        val active = when (state) {
            TargetVisualState.POINTING -> pointing
            TargetVisualState.SELECTED -> selected
            else -> {
                hide()
                return
            }
        }
        (if (active === pointing) selected else pointing).enabled = false
        active.apply {
            enabled = true
            components.get<TransformComponent>()?.apply {
                position = center
                scaleVector = Vector3(radius, radius, radius)
            }
        }
    }

    fun hide() {
        pointingShell?.enabled = false
        selectedShell?.enabled = false
    }
}
