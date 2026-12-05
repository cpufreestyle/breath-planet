package com.spatialfab.app.game

import com.pico.spatial.core.math.Vector3

internal object SortBoxLayout {
    const val SIZE = 0.44f
    private const val FLOOR_CLEARANCE = 0.002f
    val halfExtent = Vector3(SIZE / 2f, SIZE / 2f, SIZE / 2f)

    fun center(index: Int) = Vector3((index - 1.5f) * 0.62f, halfExtent.y + FLOOR_CLEARANCE, -0.95f)

    fun bounds(index: Int): FurnitureVolume {
        val center = center(index)
        return FurnitureVolume("${SortBox.entries[index].label}箱", center - halfExtent, center + halfExtent)
    }
}
