package com.spatialfab.app.game

/**
 * 遗物的"分量"：没有正确答案的那几件。
 *
 * 普通遗物拿起、装箱都无声无息——它们是"东西"。歧义遗物在第一次被拿起时
 * 会有一段记忆声音（见 SpatialAudioBus.playMemory），拿起 / 放入时 HUD 给一句
 * 反应，且它们的去向汇总成房间的"情绪"（[moodLevel]）：捐得多屋子亮一点、
 * 留得住远灯，丢得多屋子暗得更快。玩家不是分拣员，是在替人做难的决定。
 *
 * 下标即 [RELIC_NAMES] 的下标（29 件房间遗物 + 3 件独立 V2Fun 遗物）。
 */
data class AmbiguousRelic(
    val index: Int,
    /** 第一次拿起时 HUD 的一行反应。 */
    val pickupLine: String,
    /** 放进「留下」时的一行反应。 */
    val keepLine: String,
    /** 放进捐赠/回收/丢弃时的一行反应。 */
    val letGoLine: String,
)

val AMBIGUOUS_RELICS: List<AmbiguousRelic> = listOf(
    AmbiguousRelic(
        12,
        "相框的玻璃有点凉。",
        "放回了能天天看见他的地方。",
        "玻璃扣下，像合上一只眼睛。",
    ),
    AmbiguousRelic(
        18,
        "枕头上还留着头的形状。",
        "留下了。有些东西没法替别人决定。",
        "抖平的那一下，屋子暗了一分。",
    ),
    AmbiguousRelic(
        19,
        "相册翻到一半，夹着一张电影票。",
        "留下了。翻过去的那几页还会再翻回来。",
        "相册合上了，票根留在了外面。",
    ),
    AmbiguousRelic(
        20,
        "奖章背面的年份磨得快看不清了。",
        "留下了。那一年他被所有人看见过。",
        "放下了。看见过，就够了吧。",
    ),
    AmbiguousRelic(
        26,
        "车票根上的日期已经褪了。",
        "留下了。去过的远方也是他的。",
        "放下了。路已经走完了。",
    ),
    AmbiguousRelic(
        27,
        "一缕头发，用红线扎着。",
        "留下了。这是最轻、也最重的一件。",
        "放下了。红线解开的时候手停了一下。",
    ),
    AmbiguousRelic(
        28,
        "信没有封口，邮票已经贴好了。",
        "留下了。也许有一天会替他寄出去。",
        "放下了。有些话，收信的人已经听不到了。",
    ),
)

private val ambiguousByIndex: Map<Int, AmbiguousRelic> = AMBIGUOUS_RELICS.associateBy { it.index }

fun ambiguousRelic(index: Int): AmbiguousRelic? = ambiguousByIndex[index]

/**
 * 歧义遗物去向的情绪权重，下标即 [SortBox.ordinal]：
 * 留下中性，捐赠最暖，回收半暖，丢弃最冷。
 */
val BOX_DISPOSITION_WEIGHTS: FloatArray = floatArrayOf(0f, 1f, 0.5f, -1f)

/** 全部歧义遗物去向的加权和；范围 ±[AMBIGUOUS_RELICS.size]。 */
fun dispositionScore(placements: Map<Int, Int>): Float {
    var sum = 0f
    placements.forEach { (index, box) ->
        val relic = ambiguousByIndex[index] ?: return@forEach
        val weight = BOX_DISPOSITION_WEIGHTS.getOrElse(box) { 0f }
        sum += weight
    }
    return sum
}

/** 满 3 件同向的歧义决定去极值；线性过渡。范围 -1..1。 */
fun moodLevel(score: Float): Float = when {
    score >= 3f -> 1f
    score <= -3f -> -1f
    else -> score / 3f
}

/** 结尾评语：按留下/捐赠/丢弃的主导分布给一句，回收与并列不定义基调。 */
fun endingRemark(boxCounts: List<Int>): String {
    val keep = boxCounts.getOrElse(0) { 0 }
    val donate = boxCounts.getOrElse(1) { 0 }
    val discard = boxCounts.getOrElse(3) { 0 }
    val candidates = listOf(
        keep to "大多留了下来。屋子会替你记住他。",
        donate to "大多送了出去。它们会去别人家，开始新的日子。",
        discard to "大多丢下了。清空，是先学会放手。",
    )
    val best = candidates.maxByOrNull { it.first } ?: return "这间屋子已经清空。"
    if (best.first == 0) return "这间屋子已经清空。"
    // 并列没有基调：不替玩家总结
    if (candidates.count { it.first == best.first } > 1) return "这间屋子已经清空。"
    return best.second
}

/** 记忆音频素材名：每件遗物第一次被拿起时在它的位置播放。 */
fun memoryClipName(index: Int): String = "memory_" + "%02d".format(index)

/** 32 件遗物的一句话旁白字幕（与 gen_memory_vo.py / memory_XX.wav 逐条对应）。 */
val RELIC_MEMORY_LINES: List<String> = listOf(
    "这件衬衫，领口都洗薄了。她总说，让我换件新的。",
    "制服穿了三十年，袖口磨出了毛边。退休那天，我把它叠得整整齐齐。",
    "这只箱子跟过我出远门。锁扣坏了一个，一直说要修，一直没修。",
    "她的针线盒。扣子掉了都是她缝。那个结，我学了很多年，总学不会。",
    "厂里发的杯子。纪念什么来着……那一年，产量超了百分之二十。",
    "小时候的书，边角都卷了。字，倒是都还在。",
    "镜腿松了，用线缠了两圈。看报，离不开它。",
    "喝茶的杯子，有一道裂纹。倒热水前，要先温一温。",
    "药盒，周一到周日，一格一格。到后来，她自己都数不清了。",
    "戏匣子。每天傍晚六点，雷打不动。",
    "字条：记得买酱油。就这一天，没忘。",
    "她织的椅套。颜色是她挑的，说耐脏。",
    "这张是结婚那年照的。她笑得太好看了。",
    "我的茶杯。茶垢厚，她老念叨，说这像什么样子。",
    "皮鞋，打了油能照见人。后来……走得少了。",
    "铁盒子，装票据的。这些年，都攒在这儿了。",
    "钳子。家里什么东西松了，都靠它。",
    "棉被是她弹的棉花。冬天盖着不重，还暖和。",
    "她的枕头。她走后睡不着的时候，我就靠着坐一会儿。",
    "相册。这一页，是孩子们回来的时候照的。",
    "奖章。那年评先进，她比我还高兴。",
    "早年停电用的灯。现在不停电了，留它做个伴儿。",
    "她的布鞋，纳的底，走路没声。",
    "搪瓷碗，掉了两块瓷。用了四十年，没舍得换。",
    "孩子们的奖状，贴在这儿，抬头就能看见。",
    "挂钟，走慢两分钟。拨了一辈子，也没拨准过。",
    "那几年的车票。来回的路，都走熟了。",
    "她年轻时剪下的一缕头发。红绳，是她自己系的。",
    "这封信，写了三遍。想说的话，最后也没寄出去。",
    "衣柜里那只木匣的钥匙。锁了一辈子，里头装的，是女儿小时候的布老虎。",
    "表停在十点四十七分。那天之后，我也没再给它上过弦。",
    "顶针，戴久了都发黑了。一家人的衣裳，就是这么一针一针缝出来的。",
)

fun memorySubtitle(index: Int): String? = RELIC_MEMORY_LINES.getOrNull(index)

/** 按装箱进度触发的三幕叙事转折，把 32 条碎片拎成一条完整故事。 */
fun storyMilestone(sortedCount: Int, total: Int): String? {
    if (total < 12) return null
    return when (sortedCount) {
        10 -> "屋里的东西总像留着两份，可真正用过的痕迹，却只剩一个人。"
        22 -> "周秀兰先走以后，他没有收掉她的任何东西——直到自己也离开。"
        total - 1 -> "还剩最后一件。替他把这间守了半辈子的屋子清空，然后熄灯吧。"
        else -> null
    }
}
