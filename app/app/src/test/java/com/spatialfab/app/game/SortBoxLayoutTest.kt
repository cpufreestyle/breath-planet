package com.spatialfab.app.game

import com.pico.spatial.core.math.Vector3
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Test

class SortBoxLayoutTest {
    private val boxes = SortBox.entries.indices.map(SortBoxLayout::bounds)
    private val itemExtent = Vector3(0.04f, 0.04f, 0.04f)

    @Test fun boxesHaveClearanceFromFloorAndEachOther() {
        boxes.forEach { box -> assertEquals(0.002f, box.min.y, 0.0001f) }
        boxes.zipWithNext().forEach { (left, right) ->
            assertFalse(left.overlaps(right))
            assertEquals(0.18f, right.min.x - left.max.x, 0.0001f)
        }
    }

    @Test fun heldItemCannotPassThroughBoxOrRestOnItsTop() {
        val collision = FurnitureCollision(boxes)
        val center = SortBoxLayout.center(0)
        val result = collision.move(center + Vector3(0f, 0f, 0.5f), center - Vector3(0f, 0f, 0.5f), -itemExtent, itemExtent)
        assertEquals(boxes.first().name, result.contact?.name)
        assertEquals(boxes.first().max.z + itemExtent.z + 0.002f, result.position.z, 0.0001f)
        assertNull(collision.placement(center + Vector3(0f, 0.35f, 0f), -itemExtent, itemExtent))
    }
}
