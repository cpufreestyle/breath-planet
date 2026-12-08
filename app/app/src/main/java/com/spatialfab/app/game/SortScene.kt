package com.spatialfab.app.game

import android.os.SystemClock
import android.util.Log
import com.pico.spatial.core.ecs.CollisionComponent
import com.pico.spatial.core.ecs.DirectionalLightComponent
import com.pico.spatial.core.ecs.Entity
import com.pico.spatial.core.ecs.EnvironmentLightingSettingsComponent
import com.pico.spatial.core.ecs.ModelComponent
import com.pico.spatial.core.ecs.ModelFormat
import com.pico.spatial.core.ecs.PointLightComponent
import com.pico.spatial.core.ecs.TransformComponent
import com.pico.spatial.core.ecs.resource.BlendingMode
import com.pico.spatial.core.ecs.resource.MaterialCullingMode
import com.pico.spatial.core.ecs.resource.MeshResource
import com.pico.spatial.core.ecs.resource.PhysicallyBasedMaterial
import com.pico.spatial.core.ecs.resource.PhysicsMaterialResource
import com.pico.spatial.core.ecs.resource.ShapeResource
import com.pico.spatial.core.ecs.simulation.CollisionCastHitMode
import com.pico.spatial.core.ecs.simulation.CollisionCastResult
import com.pico.spatial.core.ecs.simulation.CollisionGroup
import com.pico.spatial.core.math.Color4
import com.pico.spatial.core.math.Vector3
import kotlin.math.min
import kotlin.math.sin

const val ROOM_MODEL_PATH = "models/room.glb"
val ROOM_POSITION = Vector3(0f, 0f, 0f)
const val ROOM_SCALE = 1f

/** V2Fun 生成的 9 件遗物，替换 room.glb 里同名 item:* 的程序化低模（几何与贴图已减面并预对齐）。 */
val V2FUN_REPLACE_PATHS: Map<String, String> = mapOf(
    "radio" to "models/v2fun/radio.glb",
    "shoes-his" to "models/v2fun/shoes-his.glb",
    "wall-clock" to "models/v2fun/wall-clock.glb",
    "glasses-read" to "models/v2fun/glasses-read.glb",
    "mug-award" to "models/v2fun/mug-award.glb",
    "lamp-oil" to "models/v2fun/lamp-oil.glb",
    "suitcase" to "models/v2fun/suitcase.glb",
    "medal" to "models/v2fun/medal.glb",
    "shirt-his" to "models/v2fun/shirt-his.glb",
)

/** V2Fun 生成的另外 3 件独立遗物，替代原本的水晶占位，补齐 32 件可拾取清单。 */
val EXTRA_RELIC_PATHS = listOf(
    "models/v2fun/key-brass.glb",
    "models/v2fun/watch-his.glb",
    "models/v2fun/thimble.glb",
)

/**
 * 分类箱：敞口木箱蹲在桌前，射线瞄桌子上的遗物时不会挡在中间。
 * 箱心高度 0.24，箱底贴地；布条只用来分辨去向。
 */
private const val CRATE_BOTTOM = -0.22f
private val BOX_CENTERS =
    listOf(Vector3(-0.93f, 0.24f, -1.45f), Vector3(-0.31f, 0.24f, -1.45f), Vector3(0.31f, 0.24f, -1.45f), Vector3(0.93f, 0.24f, -1.45f))
private val WOOD = Color4(0.45f, 0.30f, 0.16f, 1f)
private val WOOD_DARK = Color4(0.30f, 0.19f, 0.10f, 1f)
private val PAPER = Color4(0.72f, 0.66f, 0.52f, 1f)
/** 朝向玩家的那面布条：旧黄、洗蓝、旧绿、灰纸。 */
private val BOX_CLOTH =
    listOf(Color4(0.58f, 0.42f, 0.18f, 1f), Color4(0.32f, 0.42f, 0.55f, 1f), Color4(0.38f, 0.46f, 0.30f, 1f), Color4(0.50f, 0.47f, 0.42f, 1f))

/**
 * 遗物清单：room.glb 里的 item:* 节点（世界坐标与《清空》网页版一致）。
 *
 * `move` 不为 null 的三件原本关在衣柜里（木盒嵌套），搬到玩家面前的地毯上；
 * wooden-box / cloth-tiger 是柜内嵌套的重网格（各 50 万面），留作静物不进清单。
 * 半径是拾取碰撞球（比可见网格略大，小件也能瞄中）。
 */
private data class RelicDef(
    val name: String,
    val display: String,
    val radius: Float,
    val move: Vector3? = null,
)

private val RELIC_DEFS = listOf(
    RelicDef("shirt-his", "他的衬衫", 0.16f),
    RelicDef("uniform-small", "他的制服", 0.14f),
    RelicDef("suitcase", "手提箱", 0.20f),
    RelicDef("sewing-kit", "针线盒", 0.10f),
    RelicDef("mug-award", "奖杯马克杯", 0.06f),
    RelicDef("book-tang", "旧课本", 0.06f),
    RelicDef("glasses-read", "老花镜", 0.06f),
    RelicDef("glass-water", "玻璃杯", 0.06f),
    RelicDef("pillbox", "药盒", 0.06f),
    RelicDef("radio", "半导体收音机", 0.13f),
    RelicDef("note-today", "今日便签", 0.06f),
    RelicDef("chair-cover", "椅套", 0.15f),
    RelicDef("photo-desk", "桌上的相框", 0.06f),
    RelicDef("cup-tea", "茶杯", 0.06f),
    RelicDef("shoes-his", "他的鞋", 0.09f),
    RelicDef("tin-box", "铁皮盒", 0.10f),
    RelicDef("pliers", "老虎钳", 0.06f),
    RelicDef("quilt", "折叠棉被", 0.14f),
    RelicDef("pillow-her", "她的枕头", 0.11f),
    RelicDef("album", "相册", 0.10f),
    RelicDef("medal", "奖章", 0.06f),
    RelicDef("lamp-oil", "煤油灯", 0.07f),
    RelicDef("shoes-hers", "她的鞋", 0.09f),
    RelicDef("bowl", "搪瓷碗", 0.06f),
    RelicDef("certificate", "墙上的奖状", 0.14f),
    RelicDef("wall-clock", "挂钟", 0.13f),
    RelicDef("tickets", "车票根", 0.06f, move = Vector3(-0.95f, 0.02f, -0.80f)),
    RelicDef("hair-lock", "一缕头发", 0.06f, move = Vector3(-0.70f, 0.04f, -0.85f)),
    RelicDef("note-unfinished", "未寄出的信", 0.06f, move = Vector3(-0.45f, 0.08f, -0.78f)),
)

private val EXTRA_RELIC_DEFS = listOf(
    Triple("黄铜钥匙", Vector3(-0.15f, 0.015f, -0.82f), 0.09f),
    Triple("停住的手表", Vector3(0.15f, 0.015f, -0.88f), 0.11f),
    Triple("顶针", Vector3(0.45f, 0.015f, -0.80f), 0.08f),
)

/**
 * 遗物名录（29 件房间遗物 + 3 件独立 V2Fun 遗物 = 32），顺序即 [SortState.sortedSet] 的下标。
 * 提到顶层是为了让「遗物手账」体积窗在没有 Stage / scene 时也能列出全部遗物——
 * 每个 WindowContainer 是独立 Activity，不能假设另一个容器的场景对象存在。
 */
val RELIC_NAMES: List<String> =
    (RELIC_DEFS.map { it.display } + EXTRA_RELIC_DEFS.map { it.first }).also {
        check(it.size == SortState.TOTAL_RELICS) { "遗物名录与 TOTAL_RELICS 不一致" }
    }

private class Relic(
    val entity: Entity,
    val home: Vector3,
    val originalScale: Vector3,
    val carryScale: Float,
    /** 根级代理碰撞球：rayCast 不检测 GLB 子树实体上的碰撞组件，拾取判定走代理。 */
    val proxy: Entity,
    /**
     * 独立 GLB 遗物（水晶）挂在自身根上的拾取碰撞；房间遗物为 null。
     * 拿起时要把它从实体上移除，防止手持物挡住对箱子的射线，reset 时恢复。
     */
    val modelCollision: CollisionComponent? = null,
)

/** 落箱动画：从手里的位置飘进箱子，落地后隐藏。 */
private class DropAnim(
    val entity: Entity,
    val from: Vector3,
    val to: Vector3,
    var t: Float = 0f,
)

/**
 * 《清空 · MR》舞台：房间 GLB + 32 件可拾取遗物 + 4 个分类箱。
 *
 * 射线只会命中挂了 CollisionComponent 的实体（遗物碰撞球、分类箱），
 * 家具和墙没有碰撞，天然不挡瞄准。
 * 玩家站在房间原点（桌面墙在 -Z 正前方），走动砍掉，全部遗物在一臂射线内。
 */
class SortScene {
    val root: Entity = Entity().apply { setName("SortRoot") }

    private val relics = arrayOfNulls<Relic>(RELIC_DEFS.size + EXTRA_RELIC_DEFS.size)
    private val colliderToRelic = HashMap<Entity, Int>()
    private val boxEntities = mutableListOf<Entity>()
    private val boxCenters = BOX_CENTERS.toMutableList()
    private val boxToIndex = HashMap<Entity, Int>()
    private val boxMotes = Array(SortBox.values().size) { arrayOfNulls<Entity>(8) }
    private var breathShade: Entity? = null
    private var breathHalo: Entity? = null
    private var breathFlame: Entity? = null
    private val meshOccluder = RealMeshOccluder(root)

    /** 已经挂上的真实家具遮挡块数。模拟器上保持 0。 */
    val meshCount: Int get() = meshOccluder.count

    private var carried: Relic? = null
    private var carriedIndex = -1
    private var dropAnim: DropAnim? = null

    // 结尾「关灯」：环境亮度降到 0.35，两盏点光与太阳光按时间轴关掉
    private var env: EnvironmentLightingSettingsComponent? = null
    private var sun: Entity? = null
    private var lampNear: Entity? = null
    private var lampFar: Entity? = null
    private var endingT = -1f

    // 环境光太强会把低饱和贴图冲成灰白；1.4 让木色/墙纸色回来
    private val envScaleHome = 1.4f

    // 外部触发器设置的灯光倍率，reset 与结尾动画都保持它
    private var lightBoost = 1f

    // 装箱进度 0..1。呼吸节拍在这条基线上起伏，不另写一套亮度。
    private var progressRatio = 0f

    /**
     * 房间情绪 -1..1（歧义遗物的去向决定，见 [moodLevel]）。
     * 正：捐得多，环境光更亮、远灯留得更久；负：丢得多，屋子暗得更快。
     */
    private var mood = 0f

    /** 由 [BreathApp] 在每次装箱后更新；重玩在 [reset] 里归零。 */
    fun setMood(level: Float) {
        mood = level.coerceIn(-1f, 1f)
    }

    fun relicCount(): Int = relics.count { it != null }

    fun relicName(index: Int): String =
        when {
            index < RELIC_DEFS.size -> RELIC_DEFS[index].display
            index - RELIC_DEFS.size < EXTRA_RELIC_DEFS.size -> EXTRA_RELIC_DEFS[index - RELIC_DEFS.size].first
            else -> "?"
        }

    fun relicEntity(index: Int): Entity? = relics.getOrNull(index)?.entity

    fun relicIndexAt(entity: Entity): Int = colliderToRelic[entity] ?: -1

    fun boxIndexAt(entity: Entity): Int = boxToIndex[entity] ?: -1

    /** 虚拟头显用：每件遗物/箱子的方位角（yaw/pitch 度，从眼睛 0,1.6,0 出发），供广播 SCAN 打印。 */
    fun aimScan(): List<String> {
        val eye = Vector3(0f, VirtualAim.EYE_HEIGHT, 0f)
        fun line(tag: String, index: Int, name: String, target: Vector3): String {
            val dx = (target.x - eye.x).toDouble()
            val dy = (target.y - eye.y).toDouble()
            val dz = (target.z - eye.z).toDouble()
            val yaw = Math.toDegrees(Math.atan2(dx, -dz))
            val pitch = Math.toDegrees(Math.atan2(dy, Math.sqrt(dx * dx + dz * dz)))
            return "AIM_SCAN $tag=$index name=$name yaw=${"%.1f".format(yaw)} pitch=${"%.1f".format(pitch)}"
        }
        val out = mutableListOf<String>()
        relics.forEachIndexed { i, relic ->
            if (relic != null) {
                // item:* 嵌在 GLB 家具子树里，tc.position 只是父链局部坐标；SDK 的
                // globalPosition 是渲染器/碰撞真正用的世界坐标，反射取 internal 方法
                val world = relic.entity.let { globalPosition(it) } ?: relic.home
                out.add(line("relic", i, relicName(i), world))
            }
        }
        boxEntities.forEachIndexed { i, _ -> out.add(line("box", i, SortBox.values()[i].label, boxCenters[i])) }
        return out
    }

    private fun globalPosition(entity: Entity): Vector3? = try {
        val m = Entity::class.java.getMethod("getGlobalPosition\$spatialsdk_core_core")
        m.invoke(entity) as? Vector3
    } catch (t: Throwable) {
        null
    }

    fun boxEntity(index: Int): Entity? = boxEntities.getOrNull(index)

    /** 箱子的世界中心（真实平面落位后跟着 [boxCenters] 走）。 */
    fun boxWorldCenter(index: Int): Vector3? = boxCenters.getOrNull(index)

    fun relicWorldPosition(index: Int): Vector3? =
        relics.getOrNull(index)?.let { globalPosition(it.entity) ?: it.home }

    fun relicRadius(index: Int): Float =
        if (index in RELIC_DEFS.indices) RELIC_DEFS[index].radius
        else EXTRA_RELIC_DEFS.getOrNull(index - RELIC_DEFS.size)?.third ?: 0.1f

    /**
     * 共享射线查询：每帧 hover 与 confirm 拾取走同一条 rayCast 链路，
     * 只命中挂了碰撞的实体（遗物代理球 / 分类箱），家具与墙不挡瞄准。
     * 异常不在这里吞：调用方按各自语义处理（confirm 记日志并消费，hover 当无命中）。
     */
    fun hitTest(ray: AimRay, maxDistance: Float = 5f): CollisionCastResult? {
        val svScene = root.scene ?: return null
        return svScene.rayCast(
            ray.position,
            ray.direction,
            maxDistance,
            CollisionCastHitMode.NEAREST,
            CollisionGroup(CollisionGroup.COLLISION_GROUP_DEFAULT),
            root,
        ).results.firstOrNull()
    }

    fun boxTagPosition(index: Int): Vector3 {
        val center = boxCenters.getOrNull(index) ?: BOX_CENTERS[0]
        return Vector3(center.x, center.y + boxTagLift(center.y), center.z)
    }

    /**
     * 后台线程解 GLB（22.4MB 的房间约 4 秒，绝不能放在渲染线程上）。
     * 返回 null 表示失败，调用方在 update 回调里用 [attachRoom] 挂进场景。
     */
    fun loadModel(context: android.content.Context, assetPath: String): Entity? =
        try {
            val startedAt = SystemClock.elapsedRealtime()
            val model = context.assets.open(assetPath).use { Entity.load(it, ModelFormat.GLTF) }
            EventLog.modelLoaded(assetPath, SystemClock.elapsedRealtime() - startedAt)
            model
        } catch (t: Throwable) {
            EventLog.modelFailed(assetPath, t.toString())
            null
        }

    /**
     * 房间壳体透光器：把墙 / 天花板改成半透明，让真房间从墙后透进来。
     *
     * 见 [RoomShell]。透明度可在真机上用广播实时调（`com.spatialfab.app.SHELL`），
     * 不用重打包——真机窗口只有 7 天，现场调比重编译值钱。
     */
    val shell = RoomShell()

    /**
     * 地面锚定器：把房间落到玩家的真实地板上。
     *
     * 见 [RoomAnchor]。模拟器上拿不到平面，会安静降级（房间留在原点），
     * 不影响已有的壳体透光与玩法链路。
     */
    val anchor = RoomAnchor()

    /** 房间 GLB 挂载的 holder —— 锚定命中后要移动它。 */
    private var roomHolder: Entity? = null

    /**
     * 把房间挂上舞台并建好灯光；遗物在房间子树里就地找出来挂碰撞。
     *
     * @param shellAlpha 墙 / 天花板透明度 0..1（1 = 不透明）
     */
    fun attachRoom(
        model: Entity,
        shellAlpha: Float = RoomShell.DEFAULT_ALPHA,
        v2funReplacements: Map<String, Entity> = emptyMap(),
    ) {
        val holder = Entity().apply {
            setName("Model_room")
            components.set(
                TransformComponent().apply {
                    position = ROOM_POSITION
                    scaleVector = Vector3(ROOM_SCALE, ROOM_SCALE, ROOM_SCALE)
                }
            )
        }
        holder.addChild(model)
        root.addChild(holder)
        roomHolder = holder

        env = EnvironmentLightingSettingsComponent(envScaleHome).also { root.components.set(it) }
        sun = Entity().apply {
            setName("SunLight")
            components.set(DirectionalLightComponent(Color4(1f, 1f, 1f, 1f), 1.5f))
        }.also { root.addChild(it) }
        // 房间 GLB 是带贴图的 PBR，不吃光就整屋漆黑；空间运行时按物理光度走，点光要给到几百
        listOf(
            Vector3(0f, 2.8f, -0.8f) to 350f,
            Vector3(0f, 1.8f, 0.4f) to 120f,
        ).forEachIndexed { i, (at, intensity) ->
            val lamp = Entity().apply {
                setName("RoomLamp_$i")
                components.set(TransformComponent().apply { position = at })
                components.set(PointLightComponent(Color4(1f, 0.88f, 0.72f, 1f), intensity, 14f))
            }
            root.addChild(lamp)
            if (i == 0) lampFar = lamp else lampNear = lamp
        }

        attachRelics(holder, v2funReplacements)
        spawnBoxes()
        // 壳体透光：墙 / 天花板改半透明，真房间从墙后透进来（"嵌在现实里的房间"）
        shell.apply(holder, shellAlpha)
        val touched = IntArray(1)
        countMaterials(holder, touched)
        EventLog.modelMaterials("room", touched[0])
        // 地面锚定：把整个房间落到玩家真实地板上（真机才有平面，模拟器安静降级）
        startAnchoring()
        // 真实沙发/桌子挡住虚拟房间。不挂碰撞，射线照旧穿过。
        meshOccluder.start()
    }

    /**
     * 启动地面扫描，命中后把房间移到真实地板。
     *
     * 刻意不在 [attachRoom] 里直接调 [RoomAnchor.start]——平面扫描是异步的，
     * 回调可能早于/晚于房间挂载，交给 [onFloorLocked] 做幂等处理。
     */
    private fun startAnchoring() {
        anchor.start(
            boxHomes = BOX_CENTERS,
            onFloor = { placement -> onFloorLocked(placement) },
            onBoxes = { seat -> placeBoxes(seat) },
            onFail = { reason -> EventLog.anchorFailed(reason) },
        )
    }

    /**
     * 拿到真实地板 → 房间落位。
     *
     * 幂等：同一个落位重复回调不会重复移动房间。
     */
    private fun onFloorLocked(placement: RoomAnchor.FloorPlacement) {
        val holder = roomHolder ?: return
        val applied = anchorApplied
        if (applied && lastPlacement == placement) return
        lastPlacement = placement
        anchorApplied = true
        anchoredToFloor = true
        anchor.applyTo(holder, placement, keepOriginalRotation = true)
    }

    /** 四只箱子贴到真实桌面或地板。没扫到平面时保持设计位置。 */
    private fun placeBoxes(seat: BoxSeat) {
        seat.positions.forEachIndexed { i, position ->
            if (i >= boxCenters.size) return@forEachIndexed
            boxCenters[i] = position
            boxEntities.getOrNull(i)?.components?.get<TransformComponent>()?.position = position
        }
    }

    /** 房间是否已经落到真实地板（供广播 / UI 查询）。 */
    var anchoredToFloor: Boolean = false
        private set

    private var anchorApplied = false
    private var lastPlacement: RoomAnchor.FloorPlacement? = null

    /** 手动把房间放回原点（真机上做 A/B 对照用）。 */
    fun resetAnchor() {
        val holder = roomHolder ?: return
        holder.components.get<TransformComponent>()?.let { tc ->
            tc.position = ROOM_POSITION
        }
        anchoredToFloor = false
        anchorApplied = false
        lastPlacement = null
        EventLog.anchorApplied(0f, 0f, 0f, 0f)
    }

    /** 重启平面扫描（真机上房间没落位时手动触发一次）。 */
    fun rescanAnchors() {
        anchorApplied = false
        lastPlacement = null
        startAnchoring()
    }

    /**
     * 外部触发器（LIGHT 广播 / breath_light 启动参数）：太阳、两盏屋灯、环境光整体乘倍数。
     * 模拟器画面冻结在首帧，只有启动参数里带进来的倍率能被看到；广播调灯供真机用。
     */
    fun setLightBoost(boost: Float) {
        if (boost <= 0f) return
        lightBoost = boost
        sun?.components?.set(DirectionalLightComponent(Color4(1f, 1f, 1f, 1f), 1.5f * boost))
        lampFar?.components?.set(PointLightComponent(Color4(1f, 0.88f, 0.72f, 1f), 350f * boost, 14f))
        lampNear?.components?.set(PointLightComponent(Color4(1f, 0.88f, 0.72f, 1f), 120f * boost, 14f))
        env?.scale = envBaseline()
        Log.i("BREATH_", "LIGHT_SET boost=$boost")
    }

    /**
     * 按装箱进度渐进调光：让空间在整理过程中持续变化，而不是只在结尾突变。
     *
     * 背景：32 次装箱如果环境一动不动，玩家只会看到数字在跳，会觉得
     * "这个空间是死的"。这里按比例压低环境光与两盏屋灯——装到一半抬头，
     * 屋子应该明显暗了一截。真正熄灭仍交给 [startEnding] 的收尾三段。
     *
     * 全部系数乘在 [lightBoost] 之上，验收用的整体调亮依然成立。
     */
    fun applyProgress(sorted: Int, total: Int) {
        if (total <= 0) return
        val ratio = (sorted.toFloat() / total).coerceIn(0f, 1f)
        progressRatio = ratio

        // 环境光 1.0 → 0.52。呼吸节拍下一帧会在这条基线上轻轻抬一下。
        env?.scale = envBaseline()

        // 太阳温和衰减，只留一点方向感
        sun?.components?.set(
            DirectionalLightComponent(Color4(1f, 1f, 1f, 1f), 1.5f * lightBoost * (1f - 0.35f * ratio)),
        )

        // 远处灯：前 16 件线性降到熄灭；捐赠多的话留一点余温（mood 托底）
        val farBase = if (ratio < 0.5f) 1f - ratio / 0.5f else 0f
        val farFactor = farBase.coerceAtLeast(if (mood > 0f) mood * 0.12f else 0f)
        lampFar?.apply {
            enabled = farFactor > 0.02f
            components.set(
                PointLightComponent(Color4(1f, 0.88f, 0.72f, 1f), 350f * lightBoost * farFactor, 14f),
            )
        }

        // 近处灯：撑到 75% 才开始衰减，保证中段还看得清手里那件；色温从午后暖白渐移向黄昏琥珀
        val nearFactor = if (ratio < 0.75f) 1f else 1f - (ratio - 0.75f) / 0.25f * 0.65f
        val nearG = 0.88f - 0.18f * ratio
        val nearB = 0.72f - 0.30f * ratio
        lampNear?.apply {
            components.set(
                PointLightComponent(Color4(1f, nearG, nearB, 1f), 120f * lightBoost * nearFactor, 14f),
            )
        }

        // MR 墙体随整理进度渐进消散：装走一件旧物，真实客厅多透进来一分
        shell.applyProgress(ratio)
    }

    /** 进度压暗之后的环境光，呼吸起伏和调光广播都乘在它上面。情绪（mood）直接叠在基线上。 */
    private fun envBaseline(): Float =
        (envScaleHome * lightBoost * (1f - 0.48f * progressRatio + 0.18f * mood)).coerceAtLeast(0.15f)

    /**
     * 呼吸节拍的一帧。只动环境光和墙透明度，不改灯的熄灭进度，也不碰整理状态。
     * 结尾关灯开始后让路，避免和 [tickAnims] 的三段收尾抢同一盏环境光。
     */
    fun applyBreath(envLift: Float, alphaLift: Float, envelope: Float) {
        setLanternScale(envelope)
        if (endingT >= 0f) return
        env?.scale = envBaseline() * (1f + envLift)
        shell.pulseAroundBase(alphaLift)
    }

    /** 回合结束：墙回到基准透明度。结尾动画已经接管环境光时不去改它。 */
    fun releaseBreath() {
        setLanternScale(0f)
        shell.pulseAroundBase(0f)
        if (endingT < 0f) env?.scale = envBaseline()
    }

    /** 纸灯只轻轻胀一下。线绳和木盖不跟着变，避免整盏灯像气球。 */
    private fun setLanternScale(envelope: Float) {
        val swell = 0.94f + envelope.coerceIn(0f, 1f) * 0.12f
        breathShade?.components?.get<TransformComponent>()?.scaleVector =
            Vector3(0.16f * swell, 0.125f * swell, 0.16f * swell)
        breathHalo?.components?.get<TransformComponent>()?.scaleVector =
            Vector3(0.25f * swell, 0.19f * swell, 0.25f * swell)
        val flame = 0.9f + envelope.coerceIn(0f, 1f) * 0.25f
        breathFlame?.components?.get<TransformComponent>()?.scaleVector =
            Vector3(0.045f * flame, 0.055f * flame, 0.045f * flame)
    }

    private fun attachRelics(roomHolder: Entity, v2funReplacements: Map<String, Entity>) {
        RELIC_DEFS.forEachIndexed { i, def ->
            val entity = findNamed(roomHolder, "item:${def.name}")
            if (entity == null) {
                EventLog.itemMissing(def.name)
                return@forEachIndexed
            }
            val tc = entity.components.get<TransformComponent>()
            if (tc == null) {
                EventLog.itemMissing(def.name)
                return@forEachIndexed
            }
            // 用 V2Fun 减面模型替换 room.glb 里的程序化低模子网格（保留原节点锚点与坐标）
            v2funReplacements[def.name]?.let { replacement ->
                for (child in entity.getChildren()) {
                    child.enabled = false
                }
                replacement.setName("V2Fun_${def.name}")
                entity.addChild(replacement)
                EventLog.modelMaterials("v2fun_${def.name}", materialCount(replacement))
            }
            // 柜子里够不着的三件搬到面前地毯上；convertPositionFrom 负责父链换算
            def.move?.let { target ->
                entity.getParent()?.let { parent -> tc.position = parent.convertPositionFrom(target, null) }
            }
            val home = tc.position
            val originalScale = tc.scaleVector
            entity.components.set(
                CollisionComponent(
                    listOf(ShapeResource.createStaticMesh(MeshResource.createSphere(def.radius))),
                    PhysicsMaterialResource(),
                )
            )
            // 拾取碰撞挂在根级代理上：遗物实体在 GLB 家具子树里，rayCast 检测不到它
            val world = globalPosition(entity) ?: home
            val proxy = Entity().apply {
                setName("PickProxy_${def.name}")
                components.set(TransformComponent().apply { position = world })
                components.set(
                    CollisionComponent(
                        listOf(ShapeResource.createStaticMesh(MeshResource.createSphere(def.radius))),
                        PhysicsMaterialResource(),
                    )
                )
            }
            root.addChild(proxy)
            relics[i] = Relic(entity, home, originalScale, carryScaleFor(def.radius * 2f), proxy)
            colliderToRelic[proxy] = i
        }
    }

    /** 独立 V2Fun 遗物（钥匙/手表/顶针）：载入后挂到 root 下指定位置，当作遗物参与玩法。 */
    fun attachExtraRelic(model: Entity, slot: Int) {
        val index = RELIC_DEFS.size + slot
        if (index >= relics.size || relics[index] != null) {
            model.destroy(true)
            return
        }
        val (display, at, radius) = EXTRA_RELIC_DEFS[slot]
        model.setName("ExtraRelic_$slot")
        model.components.get<TransformComponent>()?.apply {
            position = at
            scaleVector = Vector3(1f, 1f, 1f)
        }
        // 初次拾取 model 与 proxy 都能命中；拿起后两者都不可用——proxy 禁用、model 碰撞在 onCarried 里移除
        val modelCollision = CollisionComponent(
            listOf(ShapeResource.createStaticMesh(MeshResource.createSphere(radius))),
            PhysicsMaterialResource(),
        )
        model.components.set(modelCollision)
        root.addChild(model)
        val scale = Vector3(1f, 1f, 1f)
        val proxy = Entity().apply {
            setName("PickProxy_Extra_$slot")
            components.set(TransformComponent().apply { position = at })
            components.set(
                CollisionComponent(
                    listOf(ShapeResource.createStaticMesh(MeshResource.createSphere(radius))),
                    PhysicsMaterialResource(),
                )
            )
        }
        root.addChild(proxy)
        val holdScale = if (radius < 0.1f) 1.6f else 1f
        relics[index] = Relic(model, at, scale, holdScale, proxy, modelCollision)
        colliderToRelic[model] = index
        colliderToRelic[proxy] = index
        EventLog.modelMaterials(display, materialCount(model))
    }

    /** 敞口木箱：底板、四面墙、朝向玩家的一块布。碰撞仍在父实体上。 */
    private fun buildCrate(
        parent: Entity,
        wood: PhysicallyBasedMaterial,
        dark: PhysicallyBasedMaterial,
        cloth: PhysicallyBasedMaterial,
    ) {
        val width = 0.46f
        val depth = 0.36f
        val thick = 0.02f
        val wallH = 0.26f
        val bottomY = CRATE_BOTTOM + thick / 2f
        val wallY = CRATE_BOTTOM + thick + wallH / 2f
        addBoard(parent, Vector3(width, thick, depth), Vector3(0f, bottomY, 0f), dark)
        addBoard(parent, Vector3(width, wallH, thick), Vector3(0f, wallY, depth / 2f - thick / 2f), wood)
        addBoard(parent, Vector3(width, wallH, thick), Vector3(0f, wallY, -depth / 2f + thick / 2f), wood)
        val sideDepth = depth - thick * 2f
        addBoard(parent, Vector3(thick, wallH, sideDepth), Vector3(-width / 2f + thick / 2f, wallY, 0f), wood)
        addBoard(parent, Vector3(thick, wallH, sideDepth), Vector3(width / 2f - thick / 2f, wallY, 0f), wood)
        addBoard(
            parent,
            Vector3(0.20f, 0.055f, 0.008f),
            Vector3(0f, wallY - 0.02f, depth / 2f + 0.004f),
            cloth,
        )
    }

    private fun addBoard(parent: Entity, size: Vector3, at: Vector3, material: PhysicallyBasedMaterial) {
        parent.addChild(Entity().apply {
            components.set(TransformComponent().apply { position = at })
            components.set(ModelComponent(MeshResource.createBox(size, 0.002f), material))
        })
    }

    private fun plainMaterial(color: Color4, roughness: Float): PhysicallyBasedMaterial =
        PhysicallyBasedMaterial.create().apply {
            setBaseColor(color)
            setRoughness(roughness)
            setMetallic(0f)
        }

    /** 装进去的记忆光珠落在箱内，颜色随箱而异并带微弱自发光。 */
    private fun motePosition(center: Vector3, slot: Int): Vector3 =
        Vector3(center.x - 0.12f + (slot % 4) * 0.08f, center.y + CRATE_BOTTOM + 0.08f, center.z - 0.05f + (slot / 4) * 0.09f)

    private fun spawnBoxes() {
        val wood = plainMaterial(WOOD, 0.82f)
        val dark = plainMaterial(WOOD_DARK, 0.88f)
        SortBox.values().forEachIndexed { i, box ->
            val cloth = BOX_CLOTH[i]
            val moteMat = PhysicallyBasedMaterial.create().apply {
                setBaseColor(cloth)
                setEmissiveColor(Color4(cloth.red * 0.55f, cloth.green * 0.55f, cloth.blue * 0.55f, 1f))
                setRoughness(0.55f)
                setMetallic(0f)
            }
            val entity = Entity().apply {
                setName("SortBox_${box.name}")
                components.set(
                    TransformComponent().apply { position = BOX_CENTERS[i] }
                )
                components.set(
                    CollisionComponent(
                        listOf(ShapeResource.createStaticMesh(MeshResource.createSphere(0.28f))),
                        PhysicsMaterialResource(),
                    )
                )
            }
            buildCrate(entity, wood, dark, plainMaterial(cloth, 0.92f))
            root.addChild(entity)
            boxEntities.add(entity)
            boxToIndex[entity] = i
            for (slot in 0 until 8) {
                val mote = Entity().apply {
                    setName("BoxMote_${box.name}_$slot")
                    components.set(TransformComponent().apply {
                        position = motePosition(BOX_CENTERS[i], slot)
                        scaleVector = Vector3(0.026f, 0.018f, 0.026f)
                    })
                    components.set(ModelComponent(MeshResource.createSphere(1f), moteMat))
                    enabled = false
                }
                root.addChild(mote)
                boxMotes[i][slot] = mote
            }
        }
        spawnLantern()
    }

    /** 书桌前的纸灯。静止时就是一盏灯，呼吸时灯罩和火芯轻轻起伏。 */
    private fun spawnLantern() {
        val at = Vector3(0f, 1.82f, -1.72f)
        val cord = plainMaterial(Color4(0.20f, 0.14f, 0.10f, 1f), 0.75f)
        val cap = plainMaterial(WOOD_DARK, 0.82f)
        val paper = PhysicallyBasedMaterial.create().apply {
            setBaseColor(Color4(0.96f, 0.86f, 0.66f, 1f))
            setEmissiveColor(Color4(0.55f, 0.32f, 0.12f, 1f))
            setRoughness(0.78f)
            setMetallic(0f)
            setOpacity(0.88f)
            setBlendingMode(BlendingMode.TRANSPARENT)
            setCullingMode(MaterialCullingMode.NONE)
            setDepthWrite(false)
        }
        val halo = PhysicallyBasedMaterial.create().apply {
            setBaseColor(Color4(1f, 0.78f, 0.48f, 1f))
            setEmissiveColor(Color4(0.62f, 0.34f, 0.10f, 1f))
            setRoughness(1f)
            setMetallic(0f)
            setOpacity(0.14f)
            setBlendingMode(BlendingMode.TRANSPARENT)
            setCullingMode(MaterialCullingMode.NONE)
            setDepthWrite(false)
        }
        val flame = PhysicallyBasedMaterial.create().apply {
            setBaseColor(Color4(1f, 0.82f, 0.45f, 1f))
            setEmissiveColor(Color4(1f, 0.62f, 0.22f, 1f))
            setRoughness(0.4f)
            setMetallic(0f)
        }
        addLanternPart("BreathCord", Vector3(at.x, at.y + 0.48f, at.z), Vector3(0.006f, 0.72f, 0.006f), cord, box = true)
        addLanternPart("BreathCap", Vector3(at.x, at.y + 0.10f, at.z), Vector3(0.08f, 0.022f, 0.08f), cap, box = true)
        breathShade = addLanternPart("BreathShade", at, Vector3(0.16f, 0.125f, 0.16f), paper, box = false)
        breathHalo = addLanternPart("BreathHalo", at, Vector3(0.25f, 0.19f, 0.25f), halo, box = false)
        breathFlame = addLanternPart("BreathFlame", Vector3(at.x, at.y - 0.01f, at.z), Vector3(0.045f, 0.055f, 0.045f), flame, box = false)
    }

    private fun addLanternPart(
        name: String,
        at: Vector3,
        scale: Vector3,
        material: PhysicallyBasedMaterial,
        box: Boolean,
    ): Entity {
        val mesh = if (box) {
            MeshResource.createBox(Vector3(1f, 1f, 1f), 0.02f)
        } else {
            MeshResource.createSphere(1f)
        }
        return Entity().apply {
            setName(name)
            components.set(TransformComponent().apply {
                position = at
                scaleVector = scale
            })
            components.set(ModelComponent(mesh, material))
        }.also { root.addChild(it) }
    }

    fun updateBoxProgress(counts: List<Int>) {
        counts.forEachIndexed { box, count ->
            boxMotes.getOrNull(box)?.forEachIndexed { slot, mote ->
                mote?.enabled = slot < count
            }
            val center = boxCenters.getOrNull(box) ?: return@forEachIndexed
            boxMotes.getOrNull(box)?.forEachIndexed { slot, mote ->
                mote?.components?.get<TransformComponent>()?.position = motePosition(center, slot)
            }
        }
    }

    /** 当前环境光强度（供日志取证：验证渐进调光真的在跟着装箱进度走）。 */
    fun envScaleNow(): Float = env?.scale ?: -1f

    /** 空间音频的收音源：把环境声挂在 root 上由调用方设置。 */
    fun audioRoot(): Entity = root

    // ---- 拿起 / 落箱 ----

    fun onCarried(index: Int) {
        val relic = relics.getOrNull(index) ?: return
        carried = relic
        carriedIndex = index
        // 拿在手里时关掉代理碰撞，射线不会重复命中同一件
        relic.proxy.enabled = false
        // 水晶自身根上还挂着拾取碰撞：直接移除，否则手持水晶挡住对箱子的射线
        if (relic.modelCollision != null) {
            relic.entity.components.remove(CollisionComponent::class.java)
        }
        relic.entity.components.get<TransformComponent>()?.let {
            val s = relic.carryScale
            it.scaleVector = Vector3(relic.originalScale.x * s, relic.originalScale.y * s, relic.originalScale.z * s)
        }
    }

    /** 每帧把手里的遗物拉到射线锚点，并附带轻微的呼吸微浮（端详感）。 */
    fun updateCarry(anchor: Vector3, timeSec: Float = 0f) {
        val relic = carried ?: return
        val bob = 0.008f * sin((timeSec * 2.2f).toDouble()).toFloat()
        val floated = Vector3(anchor.x, anchor.y + bob, anchor.z)
        relic.entity.getParent()?.let { parent ->
            relic.entity.components.get<TransformComponent>()?.position = parent.convertPositionFrom(floated, null)
        }
    }

    fun dropInto(index: Int, box: Int) {
        if (index != carriedIndex) return
        val relic = carried ?: return
        val boxCenter = boxCenters.getOrNull(box) ?: return
        val current = relic.entity.components.get<TransformComponent>()?.position ?: return
        val localTarget = relic.entity.getParent()
            ?.convertPositionFrom(boxCenter, null) ?: boxCenter
        dropAnim = DropAnim(relic.entity, current, localTarget)
    }

    /**
     * 广播线程直接结算落箱：瞬移到箱心并隐藏。
     * 模拟器的 update 帧回调会被运行时停摆，tickAnims 推不进去，
     * 表现为"HUD 装箱了、画面里遗物还在原地"；广播路径用它跳过动画。
     */
    fun settleDropInstant() {
        val anim = dropAnim ?: return
        anim.entity.components.get<TransformComponent>()?.position = anim.to
        anim.entity.enabled = false
        dropAnim = null
        carried = null
        carriedIndex = -1
    }

    /** 落箱与结尾动画推进；dt 秒。 */
    fun tickAnims(dt: Float) {
        dropAnim?.let { anim ->
            anim.t += dt / DROP_SECONDS
            if (anim.t >= 1f) {
                anim.entity.components.get<TransformComponent>()?.position = anim.to
                anim.entity.enabled = false
                dropAnim = null
                carried = null
                carriedIndex = -1
            } else {
                val k = anim.t
                anim.entity.components.get<TransformComponent>()?.position = Vector3(
                    anim.from.x + (anim.to.x - anim.from.x) * k,
                    anim.from.y + (anim.to.y - anim.from.y) * k,
                    anim.from.z + (anim.to.z - anim.from.z) * k,
                )
            }
        }
        if (endingT >= 0f) {
            endingT += dt
            val k = (endingT / ENDING_SECONDS).coerceIn(0f, 1f)
            // 三段丝滑淡出：近灯先收、远灯余温再灭、日光与环境光随虚拟墙面一起溶进现实
            val nearFade = (1f - k / 0.45f).coerceIn(0f, 1f)
            val farFade = (1f - ((k - 0.15f) / 0.55f)).coerceIn(0f, 1f)
            val sunFade = (1f - k).coerceIn(0f, 1f)
            lampNear?.apply {
                enabled = nearFade > 0.02f
                components.set(PointLightComponent(Color4(1f, 0.68f, 0.40f, 1f), 42f * lightBoost * nearFade, 14f))
            }
            lampFar?.apply {
                enabled = farFade > 0.02f && mood > -0.8f
                val farPeak = if (mood > 0f) 42f * mood else 18f
                components.set(PointLightComponent(Color4(1f, 0.78f, 0.56f, 1f), farPeak * lightBoost * farFade, 14f))
            }
            sun?.apply {
                enabled = sunFade > 0.02f
                components.set(DirectionalLightComponent(Color4(1f, 0.94f, 0.86f, 1f), 0.98f * lightBoost * sunFade))
            }
            env?.scale = (0.72f * (1f - 0.82f * k)).coerceAtLeast(0.12f)
            shell.fadeOut(1f - k)
        }
    }

    fun startEnding() {
        endingT = 0f
    }

    /** 再来一轮：遗物回原位、重新可见，灯全部点亮，情绪归零。 */
    fun reset() {
        dropAnim = null
        carried = null
        carriedIndex = -1
        endingT = -1f
        mood = 0f
        // applyProgress 改过灯的强度，重玩必须一并复位，否则第二轮一开局就是暗的
        applyProgress(0, relics.size)
        updateBoxProgress(List(SortBox.values().size) { 0 })
        sun?.enabled = true
        lampNear?.enabled = true
        lampFar?.enabled = true
        relics.forEachIndexed { i, relic ->
            val entity = relic?.entity ?: return@forEachIndexed
            entity.enabled = true
            relic.proxy.enabled = true
            // 拿起时移除的水晶自身碰撞在这里装回，第二轮才能再拾取
            relic.modelCollision?.let { entity.components.set(it) }
            entity.components.get<TransformComponent>()?.let {
                it.position = relic.home
                it.scaleVector = relic.originalScale
            }
        }
    }

    private fun carryScaleFor(maxDim: Float): Float = if (maxDim <= 0f) 1f else min(1f, 0.38f / maxDim)

    private fun findNamed(entity: Entity, name: String): Entity? {
        if (entity.getName() == name) return entity
        for (child in entity.getChildren()) findNamed(child, name)?.let { return it }
        return null
    }

    private fun countMaterials(entity: Entity, into: IntArray) {
        into[0] += entity.components.get<ModelComponent>()?.materials?.size ?: 0
        for (child in entity.getChildren()) countMaterials(child, into)
    }

    private fun materialCount(entity: Entity): Int {
        var n = entity.components.get<ModelComponent>()?.materials?.size ?: 0
        for (child in entity.getChildren()) n += materialCount(child)
        return n
    }

    fun destroy() {
        meshOccluder.stop()
        root.destroy(true)
    }

    companion object {
        private const val DROP_SECONDS = 0.4f
        private const val ENDING_SECONDS = 3.2f
    }
}
