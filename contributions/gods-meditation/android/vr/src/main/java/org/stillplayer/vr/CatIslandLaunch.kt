package org.stillplayer.vr

import android.app.Activity
import android.content.Intent
import android.os.Bundle

class CatIslandLaunch : Activity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        try {
            SpatialWorldServer.openIsland(this)
        } catch (_: android.content.ActivityNotFoundException) {
            startActivity(Intent(this, SpatialLaunch::class.java))
        } finally {
            finish()
        }
    }
}
