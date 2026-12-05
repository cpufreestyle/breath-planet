package com.spatialfab.app.game

/**
 * 真机演示用的场景码。不改整理规则，只决定这一拍已经放下几件。
 *
 * 1 进门：刚开始，呼吸 4 秒。
 * 2 过半：放下一半，灯和呼吸都慢下来。
 * 3 灯灭：全部放下，进入收尾。
 */
object SceneCodes {
    const val ENTER = 1
    const val HALFWAY = 2
    const val DARK = 3

    fun sortedCount(code: Int, total: Int): Int? {
        if (total <= 0) return null
        return when (code) {
            ENTER -> 0
            HALFWAY -> total / 2
            DARK -> total
            else -> null
        }
    }

    fun label(code: Int): String = when (code) {
        ENTER -> "进门"
        HALFWAY -> "过半"
        DARK -> "灯灭"
        else -> "?"
    }
}
