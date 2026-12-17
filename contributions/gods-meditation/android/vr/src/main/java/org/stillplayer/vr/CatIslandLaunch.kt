package org.stillplayer.vr

import android.content.pm.PackageManager
import android.util.Log
import com.pico.spatial.ui.platform.stub.SpatialLaunchActivity

internal const val HAND_PERMISSION = "com.picovr.permission.HAND_TRACKING"
internal const val EYE_PERMISSION = "com.picovr.permission.EYE_TRACKING"

class CatIslandLaunch : SpatialLaunchActivity() {
    var trackingPrompt = false
    override fun onRequestPermissionsResult(requestCode: Int, permissions: Array<out String>, grantResults: IntArray) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        if (requestCode != 101) return
        trackingPrompt = false
        val prefs = getSharedPreferences("island", MODE_PRIVATE).edit()
        permissions.forEachIndexed { i, name ->
            val result = grantResults.getOrNull(i) ?: return@forEachIndexed
            if (name == HAND_PERMISSION || name == EYE_PERMISSION) {
                // Persist decisions only after the system responds. An interrupted
                // request must be offered again on the next cold launch.
                prefs.putBoolean("declined.$name", result != PackageManager.PERMISSION_GRANTED)
                Log.i("IslandMR", "${name.substringAfterLast('.')} granted=${result == PackageManager.PERMISSION_GRANTED}")
            }
        }
        prefs.apply()
    }

    override fun onResume() {
        super.onResume()
        (application as SpatialPlayerApplication).apply {
            islandActivity = this@CatIslandLaunch
            islandActive = true
        }
    }
    override fun onPause() {
        (application as SpatialPlayerApplication).apply {
            islandActive = false
            islandActivity = null
        }
        super.onPause()
    }
}
