package com.minimalxr.app.content

import android.util.Log
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.pico.spatial.core.ecs.TransformComponent
import com.pico.spatial.core.ecs.simulation.CollisionCastHitMode
import com.pico.spatial.core.ecs.simulation.CollisionGroup
import com.pico.spatial.core.math.Vector3
import com.pico.spatial.core.platform.SpatialBuild
import com.pico.spatial.ui.design.Text
import com.pico.spatial.ui.foundation.content.SpatialView
import com.minimalxr.app.game.MinimalPointer
import com.minimalxr.app.game.MinimalScene

private const val HUD_ID = "minimal_hud"

/**
 * 最小 XR 连通性测试包：看到方块 → 射线点中 → 方块变色。
 *
 * 用途：现场如果主 Demo 黑屏或没输入，用这个包区分
 *   「项目问题」 vs 「部署 / XR 初始化 / 输入配置问题」。
 * 与主 Demo 用同一容器形态（Full Space Stage）、同一 Spatial SDK、同一构建配置。
 */
@Composable
fun MinimalScreen(pointer: MinimalPointer) {
    val scene = remember { MinimalScene() }
    var hitsInt by remember { mutableIntStateOf(0) }
    var xrOk by remember { mutableStateOf(false) }
    var lastRaw by remember { mutableStateOf("none") }

    DisposableEffect(Unit) {
        onDispose { scene.destroy() }
    }

    Box(modifier = Modifier.fillMaxSize().background(Color(0xFF101418))) {
        SpatialView(
            modifier = Modifier.fillMaxSize(),
            attachments = {
                AttachmentPanel(HUD_ID, size = IntSize(1200, 900)) {
                    MinimalHud(
                        xrOk = xrOk,
                        hits = hitsInt,
                        raw = lastRaw,
                        onTap = {
                            scene.markNext()
                            hitsInt += 1
                            Log.i("MINXR", "CUBE_HIT source=click total=$hitsInt")
                        },
                    )
                }
            },
            initial = { content, attachments ->
                scene.assemble()
                content.addEntity(scene.root)
                xrOk = SpatialBuild.isSpatialPlatform()

                // Stage（Full Space）里 2D Compose 不会自动出现在场景中，
                // 必须把 AttachmentPanel 实体挂进 3D 场景。
                attachments.entity(HUD_ID)?.apply {
                    components.get<TransformComponent>()?.apply {
                        position = Vector3(0f, 0.22f, 0.10f)
                    }
                    content.addEntity(this)
                }

                Log.i(
                    "MINXR",
                    "XR_READY spatial=$xrOk cubes=${scene.cubes.size} " +
                        "sceneAttached=${scene.root.scene != null} input=${pointer.label} " +
                        "raw=[${pointer.lastRawSample}]",
                )
            },
            update = { _, _ ->
                if (pointer.lastRawSample != lastRaw) lastRaw = pointer.lastRawSample

                val svScene = scene.root.scene
                // 转换在这里做：scene.root 一定是活的
                val pose = pointer.convertPose(scene.root)
                if (pose != null && svScene != null && pointer.consumeConfirm()) {
                    val results = svScene.rayCast(
                        pose.position,
                        pose.direction,
                        10f,
                        CollisionCastHitMode.NEAREST,
                        CollisionGroup(CollisionGroup.COLLISION_GROUP_DEFAULT),
                        scene.root,
                    )
                    val hit = results.results.firstOrNull()
                    if (hit == null) {
                        Log.w("MINXR", "INPUT_ANOMALY rayCast fired but hit nothing")
                    } else {
                        val idx = scene.cubeIndexOf(hit.entity)
                        if (idx >= 0) {
                            scene.markHit(idx)
                            hitsInt += 1
                            Log.i("MINXR", "CUBE_HIT index=$idx total=$hitsInt source=ray")
                        } else {
                            Log.w("MINXR", "INPUT_ANOMALY rayCast hit non-cube entity")
                        }
                    }
                }
            },
        )
    }
}

@Composable
private fun MinimalHud(xrOk: Boolean, hits: Int, raw: String, onTap: () -> Unit) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .background(Color(0xE618202F), RoundedCornerShape(20.dp))
            .padding(20.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        Text("最小 XR 测试包", color = Color(0xFF7FD8FF), fontSize = 30.sp)
        Text(
            "XR_READY=${if (xrOk) "OK" else "NO"} · 命中 $hits 次",
            color = Color.White,
            fontSize = 20.sp,
        )
        Text("原始输入: $raw", color = Color(0xFF9AA6B8), fontSize = 16.sp)
        Text("射线可用时：准星对准方块扣扳机即变色", color = Color(0xFF9AA6B8), fontSize = 15.sp)
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(64.dp)
                .background(Color(0xFF233044), RoundedCornerShape(14.dp))
                .clickable { onTap() },
            contentAlignment = Alignment.Center,
        ) {
            Text(
                "点击此处 = 命中一个方块（无射线时的兜底验证）",
                color = Color(0xFF7FD8FF),
                fontSize = 16.sp,
            )
        }
    }
}
