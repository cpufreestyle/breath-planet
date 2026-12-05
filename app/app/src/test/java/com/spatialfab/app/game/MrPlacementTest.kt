package com.spatialfab.app.game

import com.pico.spatial.core.math.Vector3
import com.pico.spatial.sense.base.SemanticLabelType
import com.pico.spatial.sense.plane.PlaneOrientation
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class MrPlacementTest {

    private val homes = listOf(
        Vector3(-0.62f, 0.24f, -1.45f),
        Vector3(0.62f, 0.24f, -1.45f),
    )

    @Test
    fun table_in_front_wins_and_boxes_sit_on_it() {
        val seat = MrPlacement.seatBoxes(
            listOf(
                floor(y = 0f, area = 8f),
                table(x = 0.2f, y = 0.74f, z = -1.1f, area = 0.6f),
            ),
            homes,
        )
        assertEquals("table", seat?.surface)
        assertEquals(0.2f - 0.62f, seat!!.positions[0].x, 1e-3f)
        assertEquals(0.74f + MrPlacement.BOX_HALF, seat.positions[0].y, 1e-3f)
        assertEquals(-1.1f, seat.positions[0].z, 1e-3f)
        assertEquals(0.2f + 0.62f, seat.positions[1].x, 1e-3f)
    }

    @Test
    fun table_behind_the_player_is_ignored() {
        val seat = MrPlacement.seatBoxes(
            listOf(
                floor(y = -0.1f, area = 4f),
                table(x = 0f, y = 0.7f, z = 1.2f, area = 1f),
            ),
            homes,
        )
        assertEquals("floor", seat?.surface)
        assertEquals(-0.1f + MrPlacement.BOX_HALF, seat!!.positions[0].y, 1e-3f)
        assertEquals(-1.45f, seat.positions[0].z, 1e-3f)
    }

    @Test
    fun walls_do_not_move_the_boxes() {
        assertNull(
            MrPlacement.seatBoxes(
                listOf(
                    PlaneSample(
                        SemanticLabelType.WALL,
                        PlaneOrientation.VERTICAL,
                        0f, 1f, -1f, 3f,
                    ),
                ),
                homes,
            ),
        )
    }

    private fun floor(y: Float, area: Float) = PlaneSample(
        SemanticLabelType.FLOOR,
        PlaneOrientation.HORIZONTAL_UPWARD,
        0f, y, 0f, area,
    )

    private fun table(x: Float, y: Float, z: Float, area: Float) = PlaneSample(
        SemanticLabelType.TABLE,
        PlaneOrientation.HORIZONTAL_UPWARD,
        x, y, z, area,
    )
}
