package org.stillplayer.vr

import android.app.Activity
import android.os.Bundle

class CatIslandLaunch : Activity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        try {
            if (intent.getStringExtra("mode") == "mr") SpatialWorldServer.openIsland(this)
            else SpatialWorldServer.openCityTour(this)
        } catch (_: android.content.ActivityNotFoundException) {
            World.CITY.open(application)
        } finally {
            finish()
        }
    }
}
