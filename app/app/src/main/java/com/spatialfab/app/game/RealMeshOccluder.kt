package com.spatialfab.app.game

import android.os.SystemClock
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import com.pico.spatial.core.ecs.Entity
import com.pico.spatial.core.ecs.ModelComponent
import com.pico.spatial.core.ecs.TransformComponent
import com.pico.spatial.core.ecs.resource.BlendingMode
import com.pico.spatial.core.ecs.resource.MaterialCullingMode
import com.pico.spatial.core.ecs.resource.MeshResource
import com.pico.spatial.core.ecs.resource.UnlitMaterial
import com.pico.spatial.core.math.Color4
import com.pico.spatial.sense.base.AnchorUpdate
import com.pico.spatial.sense.mesh.MeshAnchor
import com.pico.spatial.sense.mesh.MeshTrackingManager
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.launch

/**
 * 真实家具遮挡。
 *
 * 头显扫到的空间网格挂成看不见的深度壳：沙发、桌子会挡住后面的虚拟房间，
 * 射线不撞这些壳，拿遗物的手感不变。模拟器没有网格，启动失败就保持原样。
 */
class RealMeshOccluder(private val root: Entity) {
    var count by mutableStateOf(0)
        private set

    private val shells = HashMap<String, Entity>()
    private val loadedAt = HashMap<String, Long>()
    private var scope: CoroutineScope? = null
    private var subscription: com.pico.spatial.core.lifecycle.Cancellable? = null

    fun start() {
        stop()
        scope = CoroutineScope(Dispatchers.Main.immediate + SupervisorJob())
        try {
            MeshTrackingManager.start()
        } catch (t: Throwable) {
            EventLog.realMesh("start_failed", 0, t.javaClass.simpleName)
            return
        }
        subscription = MeshTrackingManager.subscribeAnchorUpdate { update: AnchorUpdate<MeshAnchor> ->
            val scope = this.scope ?: return@subscribeAnchorUpdate
            scope.launch { apply(update) }
        }
        EventLog.realMesh("started", 0, "")
    }

    fun stop() {
        try {
            subscription?.cancel()
        } catch (_: Throwable) {
        }
        subscription = null
        try {
            MeshTrackingManager.stop()
        } catch (_: Throwable) {
        }
        scope?.cancel()
        scope = null
        shells.values.forEach { runCatching { it.destroy(true) } }
        shells.clear()
        loadedAt.clear()
        count = 0
    }

    private fun apply(update: AnchorUpdate<MeshAnchor>) {
        val id = update.anchor.anchorUUID.toString()
        when (update.event) {
            AnchorUpdate.Event.REMOVED -> {
                shells.remove(id)?.let { runCatching { it.destroy(true) } }
                loadedAt.remove(id)
                count = shells.size
                EventLog.realMesh("removed", count, id.take(8))
            }
            AnchorUpdate.Event.ADDED, AnchorUpdate.Event.UPDATED -> {
                val now = SystemClock.elapsedRealtime()
                val last = loadedAt[id] ?: 0L
                if (update.event == AnchorUpdate.Event.UPDATED && now - last < RELOAD_MS) return
                val mesh = try {
                    MeshResource.loadFromMeshAnchor(update.anchor.anchorUUID)
                } catch (t: Throwable) {
                    EventLog.realMesh("load_failed", count, t.javaClass.simpleName)
                    return
                }
                val entity = shells[id] ?: Entity().also { created ->
                    created.setName("RealMesh")
                    created.components.set(TransformComponent())
                    created.components.set(ModelComponent(mesh, occlusionMaterial()))
                    root.addChild(created)
                    shells[id] = created
                }
                entity.components.get<ModelComponent>()?.mesh = mesh
                entity.components.get<TransformComponent>()?.let { tc ->
                    val transform = update.anchor.transform
                    tc.position = transform.position
                    tc.setEulerAngles(transform.rotation)
                }
                loadedAt[id] = now
                count = shells.size
                EventLog.realMesh("occluder", count, "verts=${update.anchor.vertices.size}")
            }
            else -> {}
        }
    }

    private fun occlusionMaterial(): UnlitMaterial =
        UnlitMaterial.create(BlendingMode.TRANSPARENT).apply {
            setBaseColor(Color4(0f, 0f, 0f, 0f))
            setOpacity(0f)
            setDepthTest(true)
            setDepthWrite(true)
            setCullingMode(MaterialCullingMode.NONE)
        }

    companion object {
        private const val RELOAD_MS = 1500L
    }
}
