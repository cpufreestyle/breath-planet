package com.spatialfab.app.game

import android.util.Log
import com.pico.spatial.core.ecs.Entity
import com.pico.spatial.core.ecs.HoverEffectComponent
import com.pico.spatial.core.ecs.ModelComponent
import com.pico.spatial.core.ecs.TransformComponent
import com.pico.spatial.core.ecs.resource.BlendingMode
import com.pico.spatial.core.ecs.resource.MeshResource
import com.pico.spatial.core.ecs.resource.UnlitMaterial
import com.pico.spatial.core.math.Color4
import com.pico.spatial.core.math.Vector3
import kotlin.math.cos

internal class FocusHalo(private val root: Entity) {
    private var target: Entity? = null
    private var visibleSince = 0L
    private var nextQuery = 0L
    private var visual: Entity? = null
    private lateinit var gold: UnlitMaterial
    private lateinit var ember: UnlitMaterial
    private var radius = 0f
    private var center = Vector3.ZERO

    fun update(scene: SortScene, ray: AimRay?, now: Long) {
        if (ray == null || !BreathApp.state.isSorting) {
            clear()
            return
        }
        if (now >= nextQuery) {
            nextQuery = now + 45L
            val next = RayDispatch.focusTarget(scene, ray)
            if (next != target) {
                clear()
                if (next != null) {
                    val bounds = next.getVisualBounds(root)
                    if (!bounds.isEmpty()) {
                        center = Vector3(bounds.center.x, bounds.min.y + 0.014f, bounds.center.z)
                        radius = bounds.boundingSphereRadius + 0.018f
                        val halo = visual ?: createVisual().also { visual = it }
                        next.components.remove(HoverEffectComponent::class.java)
                        target = next
                        visibleSince = now
                        halo.enabled = true
                        Log.i("BREATH_", "FOCUS_HALO target=${next.getName()}")
                    }
                }
            }
        }
        val halo = visual ?: return
        if (target == null) return
        val elapsed = (now - visibleSince) / 1000f
        val fade = (elapsed / 0.17f).coerceIn(0f, 1f)
        val breath = (1f - cos(elapsed * 2f)) * 0.5f
        val size = radius * (1f + 0.055f * breath)
        halo.components.get<TransformComponent>()?.apply {
            position = center
            scaleVector = Vector3(size, size, size)
        }
        gold.setOpacity(fade * (0.64f + 0.16f * breath))
        ember.setOpacity(fade * (0.22f + 0.12f * breath))
    }

    fun clear() {
        target?.let { it.components.set(HoverEffectComponent()) }
        target = null
        visual?.enabled = false
    }

    private fun createVisual(): Entity {
        fun material(color: Color4) = UnlitMaterial.create().apply {
            setBaseColor(color)
            setBlendingMode(BlendingMode.TRANSPARENT)
            setDepthWrite(false)
            setApplyToneMapping(false)
            setOpacity(0f)
        }
        gold = material(Color4(1f, 0.60f, 0.22f, 1f))
        ember = material(Color4(1f, 0.37f, 0.13f, 1f))
        return Entity().apply {
            setName("BreathFocusHalo")
            addChild(Entity().apply {
                components.set(ModelComponent(MeshResource.createTorus(1f, 0.976f), gold))
            })
            addChild(Entity().apply {
                components.set(ModelComponent(MeshResource.createTorus(1.10f, 1.086f), ember))
            })
            root.addChild(this)
        }
    }
}
