package com.spatialfab.app.game

import com.pico.spatial.core.math.Vector3
import kotlin.math.abs

internal data class FurnitureVolume(val name: String, val min: Vector3, val max: Vector3, val supportsPlacement: Boolean = false) {
    fun contains(point: Vector3, margin: Float = 0f): Boolean =
        point.x > min.x - margin && point.x < max.x + margin &&
            point.y > min.y - margin && point.y < max.y + margin &&
            point.z > min.z - margin && point.z < max.z + margin
}

internal data class FurnitureContact(val name: String)
internal data class FurnitureMotion(val position: Vector3, val contact: FurnitureContact?)

internal class FurnitureCollision(private val volumes: List<FurnitureVolume>) {
    private data class Hit(val time: Float, val axis: Int, val face: Float, val name: String)

    fun move(start: Vector3, end: Vector3, lower: Vector3, upper: Vector3): FurnitureMotion {
        val initialOverlap = overlap(start, lower, upper)
        var position = if (initialOverlap == null) start else separate(start, lower, upper)
        var goal = end
        var contact = initialOverlap?.let { FurnitureContact(it.name) }
        repeat(3) {
            val delta = goal - position
            val hit = volumes.asSequence().mapNotNull { volume ->
                sweep(position, delta, volume.min - upper, volume.max - lower, volume.name)
            }.minByOrNull { it.time } ?: return FurnitureMotion(goal, contact)

            val boundary = hit.face - if (delta.axis(hit.axis) > 0f) SKIN else -SKIN
            position = (position + delta * hit.time).withAxis(hit.axis, boundary)
            if (contact == null) contact = FurnitureContact(hit.name)
            goal = goal.withAxis(hit.axis, boundary)
        }
        return FurnitureMotion(position, contact)
    }

    fun touch(previous: Vector3?, point: Vector3, radius: Float): FurnitureContact? {
        volumes.firstOrNull { it.contains(point, radius) }?.let { return FurnitureContact(it.name) }
        val extent = Vector3(radius, radius, radius)
        if (previous == null || volumes.any { it.contains(previous, radius) }) return null
        return volumes.asSequence().mapNotNull { volume ->
            sweep(previous, point - previous, volume.min - extent, volume.max + extent, volume.name)
        }.minByOrNull { it.time }?.let { FurnitureContact(it.name) }
    }

    fun inside(point: Vector3): Boolean = volumes.any { it.contains(point) }

    fun placement(pivot: Vector3, lower: Vector3, upper: Vector3): Vector3? = volumes.asSequence()
        .filter { it.supportsPlacement }
        .filter { pivot.x + lower.x >= it.min.x && pivot.x + upper.x <= it.max.x &&
            pivot.z + lower.z >= it.min.z && pivot.z + upper.z <= it.max.z }
        .map { pivot.withAxis(1, it.max.y - lower.y + SKIN) }
        .filter { pivot.y - it.y in -SKIN..0.30f }
        .filter { candidate -> overlap(candidate, lower, upper) == null && volumes.none { volume ->
            sweep(pivot, candidate - pivot, volume.min - upper, volume.max - lower, volume.name) != null
        } }
        .maxByOrNull { it.y }

    private fun overlap(pivot: Vector3, lower: Vector3, upper: Vector3) = volumes.firstOrNull { volume ->
        pivot.x > volume.min.x - upper.x && pivot.x < volume.max.x - lower.x &&
            pivot.y > volume.min.y - upper.y && pivot.y < volume.max.y - lower.y &&
            pivot.z > volume.min.z - upper.z && pivot.z < volume.max.z - lower.z
    }

    private fun separate(start: Vector3, lower: Vector3, upper: Vector3): Vector3 = (0..2).flatMap { axis ->
        listOf(-1, 1).map { direction ->
            var position = start
            var blocking = overlap(position, lower, upper)
            while (blocking != null) {
                val boundary = if (direction < 0) blocking.min.axis(axis) - upper.axis(axis) - SKIN
                    else blocking.max.axis(axis) - lower.axis(axis) + SKIN
                position = position.withAxis(axis, boundary)
                blocking = overlap(position, lower, upper)
            }
            position to abs(position.axis(axis) - start.axis(axis))
        }
    }.minBy { it.second }.first

    private fun sweep(start: Vector3, delta: Vector3, min: Vector3, max: Vector3, name: String): Hit? {
        var entry = Float.NEGATIVE_INFINITY
        var exit = Float.POSITIVE_INFINITY
        var hitAxis = -1
        var face = 0f
        for (axis in 0..2) {
            val origin = start.axis(axis)
            val speed = delta.axis(axis)
            val low = min.axis(axis)
            val high = max.axis(axis)
            if (abs(speed) < 0.000001f) {
                if (origin <= low || origin >= high) return null
                continue
            }
            val near = if (speed > 0f) low else high
            val far = if (speed > 0f) high else low
            val entryOnAxis = (near - origin) / speed
            if (entryOnAxis > entry) {
                entry = entryOnAxis
                hitAxis = axis
                face = near
            }
            exit = minOf(exit, (far - origin) / speed)
            if (entry >= exit) return null
        }
        return if (hitAxis >= 0 && entry in 0f..1f) Hit(entry, hitAxis, face, name) else null
    }

    private fun Vector3.axis(axis: Int) = when (axis) { 0 -> x; 1 -> y; else -> z }
    private fun Vector3.withAxis(axis: Int, value: Float) = when (axis) {
        0 -> Vector3(value, y, z)
        1 -> Vector3(x, value, z)
        else -> Vector3(x, y, value)
    }

    private companion object {
        const val SKIN = 0.002f
    }
}
