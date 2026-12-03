package com.minimalxr.app.content

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.pico.spatial.core.ecs.Entity
import com.pico.spatial.ui.design.PicoTheme
import com.pico.spatial.ui.foundation.dsl.DefaultWindowContainer
import com.pico.spatial.ui.foundation.dsl.SpatialAppScope
import com.minimalxr.app.game.MinimalPointer
import com.minimalxr.app.game.MinimalScene

fun mainApp(scope: SpatialAppScope) =
    with(scope) {
        DefaultWindowContainer {
            PicoTheme {
                MinimalRoot()
            }
        }
    }

@Composable
fun MinimalRoot() {
    val scene = remember { MinimalScene() }
    val pointer = remember { MinimalPointer(Entity()) }
    pointer.bind()
    MinimalScreen(pointer)
}
