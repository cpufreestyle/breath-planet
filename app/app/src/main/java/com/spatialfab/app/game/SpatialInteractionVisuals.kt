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

import kotlin.math.sin

private fun glowMaterial(alpha: Float, rgb: Triple<Float, Float, Float> = Triple(0.56f, 0.84f, 1f)): UnlitMaterial =
    UnlitMaterial.create(BlendingMode.TRANSPARENT).apply {
        setBaseColor(Color4(rgb.first, rgb.second, rgb.third, alpha))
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
            components.set(ModelComponent(mesh, glowMaterial(0.92f, Triple(0.75f, 0.92f, 1f))))
            enabled = false
            root.addChild(this)
        }
    }

    /** 沿射线铺点；[hitDistance] 为命中距离，null 时只画到空闲长度。 */
    fun show(ray: AimRay, hitDistance: Float?, timeSec: Float = 0f) {
        ensure()
        val length = (hitDistance ?: IDLE_LENGTH).coerceIn(MIN_LENGTH, MAX_LENGTH)
        val step = length / (DOT_COUNT + 1)
        for (i in dots.indices) {
            val d = step * (i + 1)
            val ripple = 1f + 0.16f * sin((timeSec * 4.5f - i * 0.45f).toDouble()).toFloat()
            val scale = DOT_SIZE * (1f - 0.35f * i / DOT_COUNT) * ripple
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
                val endPulse = ENDPOINT_SIZE * (1f + 0.12f * sin((timeSec * 6f).toDouble()).toFloat())
                components.get<TransformComponent>()?.apply {
                    position = Vector3(
                        ray.position.x + ray.direction.x * length,
                        ray.position.y + ray.direction.y * length,
                        ray.position.z + ray.direction.z * length,
                    )
                    scaleVector = Vector3(endPulse, endPulse, endPulse)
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
        private const val ENDPOINT_SIZE = 0.017f
        private const val IDLE_LENGTH = 2.2f
        private const val MIN_LENGTH = 0.25f
        private const val MAX_LENGTH = 3.2f
    }
}

/**
 * hover / 指向高亮光晕：
 * POINTING 为克制冰蓝微脉动；SELECTED（手持记忆）转为暖琥珀金轻晕，视觉上区分瞄准与怀旧持物。
 */
class HoverHighlight(private val root: Entity) {
    private var pointingShell: Entity? = null
    private var selectedShell: Entity? = null

    private fun ensure(): Pair<Entity, Entity> {
        val p = pointingShell
        val s = selectedShell
        if (p != null && s != null) return p to s
        val mesh = MeshResource.createSphere(1f)
        fun shell(name: String, alpha: Float, rgb: Triple<Float, Float, Float>) = Entity().apply {
            setName(name)
            components.set(TransformComponent())
            components.set(ModelComponent(mesh, glowMaterial(alpha, rgb)))
            enabled = false
            root.addChild(this)
        }
        pointingShell = shell("HoverShellPointing", 0.14f, Triple(0.56f, 0.84f, 1f))
        selectedShell = shell("HoverShellSelected", 0.20f, Triple(1f, 0.78f, 0.40f))
        return pointingShell!! to selectedShell!!
    }

    fun show(center: Vector3, radius: Float, state: TargetVisualState, timeSec: Float = 0f) {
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
        val pulse = radius * (1f + 0.06f * sin((timeSec * 3.8f).toDouble()).toFloat())
        active.apply {
            enabled = true
            components.get<TransformComponent>()?.apply {
                position = center
                scaleVector = Vector3(pulse, pulse, pulse)
            }
        }
    }

    fun hide() {
        pointingShell?.enabled = false
        selectedShell?.enabled = false
    }
}
