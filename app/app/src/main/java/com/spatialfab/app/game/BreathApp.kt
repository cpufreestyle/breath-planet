package com.spatialfab.app.game

import android.os.SystemClock
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue

/**
 * 跨容器共享的整理状态（HUD 在 planar 窗口，3D 场景在 Stage，两棵 Compose 树共用这份单例）。
 *
 * [scene] 由 [com.spatialfab.app.content.BreathSpace] 在建场景后 bind，
 * 拿起/落箱的场景侧动作（搬运、落箱动画）从这里直接驱动。
 */
object BreathApp {
    var state by mutableStateOf(SortState())
        private set

    /**
     * 每件遗物的去向：下标 → [SortBox.ordinal]。
     *
     * 故意放在进程级单例而不是 [SortState]：手账体积窗是独立 Activity，
     * 只读这份真相源即可列出「他的衬衫 → 留下」，不需要另一个容器里的场景对象。
     * 纯函数状态机保持原样，9 个单测不受影响。
     */
    private var placementMap by mutableStateOf<Map<Int, Int>>(emptyMap())
    val placements: Map<Int, Int> get() = placementMap

    /** Stage 里的空间音频；planar 容器下为 null，音效退回 [audio]。 */
    var spatial by mutableStateOf<SpatialAudioBus?>(null)
        private set

    val audio = AudioBus()

    var scene: SortScene? = null
        private set

    /**
     * 歧义遗物的情境反应（HUD 状态行临时替换）。读取时按截止时钟惰性失效，
     * 不在读取侧写状态；没有它，整理过程只有数字在跳。
     */
    private var reactionText by mutableStateOf("")
    private var reactionDeadlineMs = 0L
    val reaction: String
        get() = if (reactionText.isNotEmpty() && SystemClock.elapsedRealtime() <= reactionDeadlineMs) {
            reactionText
        } else {
            ""
        }

    private fun showReaction(line: String, seconds: Long = 6L) {
        reactionText = line
        reactionDeadlineMs = SystemClock.elapsedRealtime() + seconds * 1000
    }

    /** 本局已经听过记忆的遗物：每件只在第一次拿起时响一次。 */
    private val memoriesHeard = mutableSetOf<Int>()

    private fun resetRoundFeel() {
        memoriesHeard.clear()
        reactionText = ""
        reactionDeadlineMs = 0L
    }

    /** 呼吸节拍。只在回合进行时推进，不写入 [SortState]。 */
    private val breath = BreathMetronome()

    /** 进门 / 告别。整理中保持 [RitualBeat.None]，不要求跟拍。 */
    var ritual by mutableStateOf(RitualBeat.None)
        private set
    var ritualCue by mutableStateOf("")
        private set
    var ritualCycle by mutableStateOf(0)
        private set
    var ritualCycles by mutableStateOf(0)
        private set

    private var ritualElapsed = 0f
    private var ritualCueKey = ""
    private var pendingReplay = false

    /** 场景码跳过仪式，直接落到那一拍。 */
    private var skipRitual = false

    /** Stage 销毁时置 null，避免残留引用持有已销毁的实体。 */
    fun bindScene(target: SortScene?) {
        scene = target
        target?.let { update(state.copy(total = it.relicCount())) }
    }

    /** 场景实际挂上的遗物数可能与清单失配（GLB 节点缺失、水晶失败），以场景为准。 */
    fun syncTotal(count: Int) {
        if (state.total != count) update(state.copy(total = count))
    }

    fun bindSpatial(bus: SpatialAudioBus) {
        bus.muted = state.muted
        spatial = bus
    }

    fun unbindSpatial() {
        spatial?.release()
        spatial = null
    }

    private fun update(next: SortState, logFrom: Phase? = null) {
        val before = state
        state = next
        audio.muted = next.muted
        spatial?.muted = next.muted
        logTransition(if (logFrom != null) before.copy(phase = logFrom) else before, next)
    }

    fun tick(dt: Float) {
        when (ritual) {
            RitualBeat.Intro -> advanceRitual(dt, BreathRitual.INTRO_CYCLES, "intro")
            RitualBeat.Outro -> advanceRitual(dt, BreathRitual.OUTRO_CYCLES, "outro")
            RitualBeat.None -> {
                update(state.tickSort(dt))
                driveBreath(dt)
            }
        }
    }

    /** 进门呼吸、整理、告别都还没走完。自动一轮用它等待。 */
    fun roundInProgress(): Boolean = ritual != RitualBeat.None || state.isSorting

    fun start() {
        // 房间 GLB 还没挂上时遗物数为 0：先不进回合，避免 0/0 空转（模拟器上解析要几十秒）
        if ((scene?.relicCount() ?: 0) == 0) return
        if (skipRitual) {
            beginSorting()
        } else {
            beginIntro()
        }
    }

    private fun beginIntro() {
        pendingReplay = state.phase == Phase.Ended
        val total = scene?.relicCount() ?: state.total
        update(SortState(phase = Phase.Idle, total = total, muted = state.muted))
        placementMap = emptyMap()
        resetRoundFeel()
        scene?.reset()
        breath.reset()
        ritual = RitualBeat.Intro
        ritualElapsed = 0f
        ritualCueKey = ""
        spatial?.startPad()
        spatial?.setPadSpeed(1f)
        if (spatial?.playRoundStart() != true) audio.playRoundStart()
        showRitual(BreathRitual.frame(0f, BreathRitual.INTRO_CYCLES), "intro")
    }

    private fun finishIntro() {
        val replay = pendingReplay
        pendingReplay = false
        clearRitual()
        update(state.startSort(), logFrom = if (replay) Phase.Ended else null)
        placementMap = emptyMap()
        resetRoundFeel()
        scene?.reset()
        breath.reset()
        spatial?.startPad()
        spatial?.setPadSpeed(1f)
    }

    /** 场景码：立刻进入整理，并播一轮开始。 */
    private fun beginSorting() {
        pendingReplay = false
        clearRitual()
        update(state.startSort())
        placementMap = emptyMap()
        resetRoundFeel()
        scene?.reset()
        breath.reset()
        spatial?.startPad()
        spatial?.setPadSpeed(1f)
        if (spatial?.playRoundStart() != true) audio.playRoundStart()
    }

    fun toggleMute() {
        update(state.toggleMute())
    }

    /** 拿起一件遗物。场景侧的搬运在 [SortScene.onCarried] 里跟随射线/锚点。 */
    fun pick(index: Int, source: String): Boolean {
        val next = state.pick(index)
        if (next.carried == state.carried && next.phase == state.phase) return false
        update(next)
        val entity = scene?.relicEntity(index)
        if (spatial?.playPick(entity) != true) audio.playPick()
        // 第一次拿起：先在原处播空间记忆，并同步显示字幕（歧义件优先使用其独立台词）
        val firstHear = memoriesHeard.add(index)
        if (firstHear) {
            val line = ambiguousRelic(index)?.pickupLine ?: memorySubtitle(index)
            if (!line.isNullOrEmpty()) showReaction(line, seconds = 7L)
            val playedSpatial = spatial?.playMemory(index, entity) ?: false
            if (!playedSpatial) audio.playMemory()
        }
        EventLog.itemPicked(index = index, name = scene?.relicName(index) ?: "?", source = source)
        return true
    }

    /** 自动模式用：拿起第一件还没装箱的遗物。 */
    fun pickFirstUnsorted(source: String): Boolean {
        for (i in 0 until state.total) {
            if (!state.sortedSet.contains(i) && state.carried == null) return pick(i, source)
        }
        return false
    }

    /** 把手里的遗物放进某个分类箱。 */
    fun sortInto(box: Int, source: String): Boolean {
        val item = state.carried ?: return false
        val next = state.sortInto(box)
        if (next.lastSorted == state.lastSorted) return false
        update(next)
        placementMap = placementMap + (item to box)
        // 歧义遗物放进箱子：给一句反应；到三幕转折件数时再覆盖以主线推进句
        ambiguousRelic(item)?.let { relic ->
            showReaction(if (box == SortBox.KEEP.ordinal) relic.keepLine else relic.letGoLine)
        }
        storyMilestone(next.sortedCount, next.total)?.let { milestone ->
            showReaction(milestone, seconds = 8L)
        }
        scene?.setMood(moodLevel(dispositionScore(placementMap)))
        if (spatial?.playSort(box) != true) audio.playSort()
        EventLog.itemSorted(
            index = item,
            name = scene?.relicName(item) ?: "?",
            box = SortBox.values()[box].label,
            sorted = next.sortedCount,
            total = next.total,
            source = source,
        )
        scene?.dropInto(item, box)
        scene?.updateBoxProgress(next.boxCounts)
        // 空间随进度变暗：让 32 次装箱每一次都有环境反馈，而不是只在结尾突变
        scene?.applyProgress(next.sortedCount, next.total)
        // 底噪同步退场：屋子越空越安静，声音和光走同一个节奏
        spatial?.setRoomToneLevel(next.sortedCount, next.total)
        return true
    }

    /**
     * 场景码：跳到进门 / 过半 / 灯灭。
     * 批量放下时先静音，避免一帧里连响十几声；整理规则仍走原来的拿起和装箱。
     * 演示要立刻落到那一拍，所以跳过进门和告别。
     */
    fun applySceneCode(code: Int): Boolean {
        val total = scene?.relicCount() ?: state.total
        val target = SceneCodes.sortedCount(code, total) ?: return false
        if ((scene?.relicCount() ?: 0) == 0) return false
        val wasMuted = state.muted
        if (!wasMuted) toggleMute()
        skipRitual = true
        try {
            start()
            var placed = 0
            while (placed < target && state.isSorting) {
                if (!pickFirstUnsorted("scene_code")) break
                if (!sortInto(placed % SortBox.values().size, "scene_code")) break
                placed++
            }
        } finally {
            skipRitual = false
        }
        if (!wasMuted && state.muted) toggleMute()
        EventLog.sceneCode(code, SceneCodes.label(code), state.sortedCount, state.total)
        return state.sortedCount == target || (target == total && state.isFinished)
    }

    /** HUD / 测试入口的一次「确认」：空手=拿下一件，手里有=放进轮换的箱子。 */
    fun confirm(source: String) {
        if (ritual != RitualBeat.None) return
        when (state.phase) {
            Phase.Idle, Phase.Ended -> start()
            Phase.Sorting ->
                if (state.carried == null) {
                    if (!pickFirstUnsorted(source)) {
                        EventLog.inputAnomaly("confirm in Sorting found no unsorted relic")
                    }
                } else {
                    sortInto(state.sortedCount % SortBox.values().size, source)
                }
        }
    }

    private fun advanceRitual(dt: Float, cycles: Int, beat: String) {
        ritualElapsed += dt.coerceAtLeast(0f)
        val frame = BreathRitual.frame(ritualElapsed, cycles)
        if (frame.done) {
            showRitual(frame, beat)
            if (beat == "outro") finishOutro() else finishIntro()
            return
        }
        showRitual(frame, beat)
        if (beat == "intro" || beat == "outro") {
            scene?.applyBreath(
                envLift = BreathMetronome.envLift(0, frame.envelope),
                alphaLift = BreathMetronome.alphaLift(0, frame.envelope),
                envelope = frame.envelope,
            )
        }
    }

    private fun showRitual(frame: RitualFrame, beat: String) {
        val key = "$beat:${frame.cycle}:${frame.cue}:${frame.done}"
        ritualCue = frame.cue
        ritualCycle = frame.cycle
        ritualCycles = frame.cycles
        if (key == ritualCueKey) return
        ritualCueKey = key
        val cue = when {
            frame.done -> "done"
            frame.cue == "吸气" -> "inhale"
            frame.cue == "呼气" -> "exhale"
            else -> frame.cue
        }
        EventLog.breathRitual(beat, cue, frame.cycle, frame.cycles)
    }

    private fun clearRitual() {
        ritual = RitualBeat.None
        ritualCue = ""
        ritualCycle = 0
        ritualCycles = 0
        ritualElapsed = 0f
        ritualCueKey = ""
    }

    private fun finishOutro() {
        clearRitual()
        closeRoundAudio()
    }

    private fun closeRoundAudio() {
        breath.reset()
        scene?.releaseBreath()
        spatial?.stopPad()
        if (spatial?.playRoundEnd() != true) audio.playRoundEnd()
    }

    /**
     * 回合中的呼吸。件数来自已经算完的状态，这里只驱动光、墙和 breath_pad 速率。
     * 不在整理中就回到基准，自动一轮的确认节奏不受影响。
     */
    private fun driveBreath(dt: Float) {
        if (state.phase != Phase.Sorting) {
            if (breath.active) {
                breath.reset()
                scene?.releaseBreath()
            }
            return
        }
        if (breath.noteSorted(state.sortedCount)) {
            val speed = breath.playbackSpeed()
            spatial?.setPadSpeed(speed)
            EventLog.breathMetro(breath.sorted, breath.periodSec(), speed)
        }
        val lift = breath.advance(dt)
        scene?.applyBreath(
            envLift = BreathMetronome.envLift(breath.sorted, lift),
            alphaLift = BreathMetronome.alphaLift(breath.sorted, lift),
            envelope = lift,
        )
    }

    private fun logTransition(before: SortState, after: SortState) {
        if (before.phase == after.phase) return
        when {
            after.phase == Phase.Sorting && before.phase == Phase.Idle ->
                EventLog.sortStart(after.total)
            after.phase == Phase.Sorting && before.phase == Phase.Ended ->
                EventLog.sortReplay(after.total)
            after.phase == Phase.Ended -> {
                EventLog.sortEnd(
                    sorted = after.sortedCount,
                    total = after.total,
                    elapsedSec = after.elapsed.toInt(),
                )
                scene?.startEnding()
                if (skipRitual) {
                    closeRoundAudio()
                } else {
                    ritual = RitualBeat.Outro
                    ritualElapsed = 0f
                    ritualCueKey = ""
                    spatial?.setPadSpeed(1f)
                    showRitual(BreathRitual.frame(0f, BreathRitual.OUTRO_CYCLES), "outro")
                }
            }
            else -> {}
        }
    }
}
