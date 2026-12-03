package com.minimalxr.app.platform

import android.app.Application
import com.pico.spatial.ui.foundation.dsl.launch
import com.minimalxr.app.content.mainApp

class SpatialApplication : Application() {
    override fun onCreate() {
        super.onCreate()
        launch(::mainApp)
    }
}
