package com.spatialfab.app.game

import com.pico.spatial.core.math.Vector3
import com.pico.spatial.sense.base.SemanticLabelType
import com.pico.spatial.sense.plane.PlaneOrientation
import kotlin.math.sqrt

/**
 * 把四只分类箱放到真实表面上。
 *
 * 优先：玩家前方的桌子。没有桌子时，用真实地板的高度，水平位置仍留在身前。
 * 没有可用平面就返回 null，箱子留在设计位置，模拟器不受影响。
 */
data class PlaneSample(
    val semantics: SemanticLabelType,
    val orientation: PlaneOrientation,
    val x: Float,
    val y: Float,
    val z: Float,
    val area: Float,
)

data class BoxSeat(
    /** "table" 或 "floor"。 */
    val surface: String,
    val positions: List<Vector3>,
)

object MrPlacement {
    /** 箱子半高，让箱底贴在真实表面上。 */
    const val BOX_HALF = 0.22f

    private const val TABLE_REACH = 2.5f
    private const val MIN_TABLE_AREA = 0.15f

    fun seatBoxes(planes: List<PlaneSample>, homes: List<Vector3>): BoxSeat? {
        val table = planes
            .asSequence()
            .filter { it.semantics == SemanticLabelType.TABLE }
            .filter { it.orientation == PlaneOrientation.HORIZONTAL_UPWARD }
            .filter { it.area >= MIN_TABLE_AREA && it.z <= -0.2f && horizontal(it.x, it.z) <= TABLE_REACH }
            .maxByOrNull { it.area }
        if (table != null && homes.isNotEmpty()) {
            val cx = homes.map { it.x }.average().toFloat()
            val cz = homes.map { it.z }.average().toFloat()
            return BoxSeat(
                surface = "table",
                positions = homes.map { home ->
                    Vector3(
                        table.x + (home.x - cx),
                        table.y + BOX_HALF,
                        table.z + (home.z - cz),
                    )
                },
            )
        }
        val floor = planes
            .filter { RoomAnchor.isUsableFloor(it.semantics, it.orientation) }
            .maxByOrNull { it.area }
            ?: return null
        return BoxSeat(
            surface = "floor",
            positions = homes.map { home -> Vector3(home.x, floor.y + BOX_HALF, home.z) },
        )
    }

    private fun horizontal(x: Float, z: Float): Float = sqrt(x * x + z * z)
}
