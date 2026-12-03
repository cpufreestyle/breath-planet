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
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.pico.spatial.core.ecs.simulation.CollisionCastHitMode
import com.pico.spatial.core.ecs.simulation.CollisionGroup
import com.pico.spatial.core.platform.SpatialBuild
import com.pico.spatial.ui.design.PicoTheme
import com.pico.spatial.ui.design.Text
import com.pico.spatial.ui.foundation.content.SpatialView
import com.minimalxr.app.game.MinimalScene

/**
 * 最小 XR 连通性测试包：看到方块 → 射线点中 → 方块变色。
 *
 * 用途：现场如果主 Demo 黑屏或没输入，用这个包区分
 *   「项目问题」 vs 「部署 / XR 初始化 / 输入配置问题」。
 * 与主 Demo 用同一编辑器版本、同一 Spatial SDK、同一构建配置。
 */
@Composable
fun MinimalScreen(pointer: com.minimalxr.app.game.MinimalPointer) {
    val scene = remember { MinimalScene() }
    var hitsInt by remember { mutableIntStateOf(0) }
    var xrOk by remember { mutableStateOf(false) }

    DisposableEffect(Unit) {
        onDispose { scene.destroy() }
    }

    Box(modifier = Modifier.fillMaxSize().background(Color(0xFF101418))) {
        SpatialView(
            modifier = Modifier.fillMaxSize(),
            initial = { content, _ ->
                scene.assemble()
                content.addEntity(scene.root)
                xrOk = SpatialBuild.isSpatialPlatform()
                Log.i(
                    "MINXR",
                    "XR_READY spatial=$xrOk entities=${scene.cubes.size} " +
                        "sceneAttached=${scene.root.scene != null} input=${pointer.label}",
                )
            },
            update = { _, _ ->
                val svScene = scene.root.scene
                val pose = pointer.currentPose()
                if (pose != null && svScene != null && pointer.consumeConfirm()) {
                    val hits = svScene.rayCast(
                        pose.position,
                        pose.direction,
                        10f,
                        CollisionCastHitMode.NEAREST,
                        CollisionGroup(CollisionGroup.COLLISION_GROUP_DEFAULT),
                        scene.root,
                    )
                    val hit = hits.results.firstOrNull()
                    if (hit == null) {
                        Log.w("MINXR", "INPUT_ANOMALY rayCast fired but hit nothing")
                    } else {
                        val idx = scene.cubeIndexOf(hit.entity)
                        if (idx >= 0) {
                            scene.markHit(idx)
                            hitsInt += 1
                            Log.i("MINXR", "CUBE_HIT index=$idx total=$hitsInt")
                        } else {
                            Log.w("MINXR", "INPUT_ANOMALY rayCast hit non-cube entity")
                        }
                    }
                }
            },
        )

        // 无射线输入时（planar / 模拟器）的兜底入口：点击也能变色，用来验证渲染与状态
        Box(
            modifier = Modifier
                .align(Alignment.BottomCenter)
                .fillMaxWidth()
                .padding(24.dp)
                .height(72.dp)
                .background(Color(0xFF233044), RoundedCornerShape(16.dp))
                .clickable {
                    scene.markNext()
                    hitsInt += 1
                    Log.i("MINXR", "CUBE_HIT source=click total=$hitsInt")
                },
            contentAlignment = Alignment.Center,
        ) {
            Text(
                "点击此处 = 命中一个方块（无射线时的兜底验证）",
                color = Color(0xFF7FD8FF),
                fontSize = 18.sp,
            )
        }

        Column(
            modifier = Modifier
                .align(Alignment.TopCenter)
                .padding(top = 40.dp)
                .background(Color(0xCC18202F), RoundedCornerShape(16.dp))
                .padding(20.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(8.dp),
        ) {
            Text("最小 XR 测试包", color = Color(0xFF7FD8FF), fontSize = 26.sp)
            Text(
                "XR_READY=${if (xrOk) "OK" else "NO"} · 命中 $hitsInt 次" +
                    if (xrOk.not()) " · 非空间平台：3D 不会渲染" else "",
                color = Color.White,
                fontSize = 18.sp,
            )
            Text("射线可用时：准星对准方块扣扳机即变色", color = Color(0xFF9AA6B8), fontSize = 15.sp)
        }
    }
}
