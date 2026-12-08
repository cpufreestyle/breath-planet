package com.spatialfab.app.game

import com.pico.spatial.core.ecs.Entity
import com.pico.spatial.core.ecs.ModelComponent
import com.pico.spatial.core.ecs.resource.BlendingMode
import com.pico.spatial.core.ecs.resource.Material
import com.pico.spatial.core.ecs.resource.MaterialCullingMode
import com.pico.spatial.core.ecs.resource.PhysicallyBasedMaterial
import com.pico.spatial.core.ecs.resource.UnlitMaterial

/**
 * 房间壳体透光——把《清空 · MR》的虚拟房间从「不透明盒子」变成「嵌在真房间里的房间」。
 *
 * ## 为什么必须改
 *
 * room.glb 的 147 个材质里只有窗玻璃是半透明（`Material_25`，BLEND 0.051），
 * 墙板 / 天花板 / 门窗框全是 OPAQUE。真机上真实房间只能从三扇小窗看进来，其余全被挡——
 * 那和纯 VR 没有区别，"为什么必须是 MR"这个问题会被评委当场问住。
 *
 * ## 改法
 *
 * 壳体节点的材质改成 `BlendingMode.TRANSPARENT` + 可调 opacity，真房间就从墙后透进来。
 * 零厚度的窗外景片与墙上的平面挂画直接隐藏（墙透明后它们若还在，就是"悬在真实房间里的画"；
 * 而这扇旧窗户本该通向的是你家真房间，不该挂一张假的室外布景）。
 * 虚拟地板先留着。藏掉之后，没有真实地面的地方会露出一块白面。地毯、窗玻璃和墙上的小摆件保持不透明。
 *
 * 节点分组由 `scripts/glb_shell_groups.py` 从 room.glb 推导，见 [RoomShellNodes]。
 */
class RoomShell {

    /** 墙 / 天花板不透明度：0 = 完全透明（墙消失），1 = 完全不透明。 */
    @Volatile
    var alpha: Float = DEFAULT_ALPHA
        private set

    /** 开局/广播设定的基准不透明度，进度消散与结尾淡出都以它为起点。 */
    @Volatile
    private var anchorAlpha: Float = DEFAULT_ALPHA

    /** 结尾淡出期间锁定透明度，避免呼吸节拍把已淡出的墙抬回来。 */
    @Volatile
    private var endingFading: Boolean = false

    private val transparentMaterials = ArrayList<Material>()
    private val hiddenEntities = ArrayList<Entity>()

    /**
     * 扫一遍房间树并处理壳体节点。
     *
     * @param root 房间模型根实体（通常是 [SortScene] 里挂 GLB 的那个 holder）
     * @param alpha 壳体不透明度 0..1
     * @return 被处理的节点数（GLB 结构变了会变少，日志里能看出来）
     */
    fun apply(root: Entity, alpha: Float): Int {
        this.anchorAlpha = clamp(alpha)
        this.alpha = progressAlpha(this.anchorAlpha, 0f)
        this.endingFading = false
        transparentMaterials.clear()
        hiddenEntities.clear()

        var touched = 0
        walk(root) { entity ->
            val name = entity.getName()
            when {
                name in RoomShellNodes.TRANSPARENT -> {
                    val materials = entity.components.get<ModelComponent>()?.materials
                    if (materials != null) {
                        for (m in materials) {
                            applyTransparent(m)
                            transparentMaterials.add(m)
                        }
                        touched++
                    }
                }
                name in RoomShellNodes.HIDE -> {
                    entity.enabled = false
                    hiddenEntities.add(entity)
                    touched++
                }
            }
        }
        EventLog.shellApplied(
            nodes = touched,
            materials = transparentMaterials.size,
            hidden = hiddenEntities.size,
            alpha = this.alpha,
        )
        return touched
    }

    /**
     * 只改透明度，不重新扫描——真机上用广播实时调，一秒见效，不用重打包。
     * 写下来的是呼吸起伏的基准，节拍每帧在它上下浮动，不会把基准冲掉。
     */
    fun setAlpha(value: Float) {
        anchorAlpha = clamp(value)
        alpha = anchorAlpha
        endingFading = false
        for (m in transparentMaterials) applyTransparent(m)
        EventLog.shellAlpha(alpha)
    }

    /**
     * 随装箱进度渐进消散：越往后旧墙越淡，真实客厅一点点显影出来。
     * 不刷日志，保持平滑。
     */
    fun applyProgress(progress: Float) {
        endingFading = false
        alpha = progressAlpha(anchorAlpha, progress)
        for (m in transparentMaterials) setOpacity(m, alpha)
    }

    /** 结尾平滑消散到 0（factor: 1 → 0），让旧屋真正退场。 */
    fun fadeOut(factor: Float) {
        endingFading = true
        val target = clamp(progressAlpha(anchorAlpha, 1f) * factor.coerceIn(0f, 1f))
        alpha = target
        for (m in transparentMaterials) setOpacity(m, target)
    }

    /**
     * 呼吸节拍用：在 [alpha] 基准上加一个小偏移，不改基准、不打日志。
     * 呼气落点传 0，墙回到当前基准透明度。
     */
    fun pulseAroundBase(delta: Float) {
        if (endingFading || transparentMaterials.isEmpty()) return
        val v = clamp(alpha + delta)
        for (m in transparentMaterials) setOpacity(m, v)
    }

    /** 恢复不透明（真机上做 A/B 对照用）。 */
    fun restore() {
        anchorAlpha = 1f
        alpha = 1f
        endingFading = false
        for (m in transparentMaterials) {
            setOpacity(m, 1f)
            setBlending(m, BlendingMode.OPAQUE)
            setDepthWrite(m, true)
        }
        for (e in hiddenEntities) e.enabled = true
        EventLog.shellAlpha(alpha)
    }

    private fun applyTransparent(m: Material) {
        setOpacity(m, alpha)
        setBlending(m, BlendingMode.TRANSPARENT)
        // 墙是从屋里往外看的实体盒子，双面渲染才不会只在某些角度"消失"
        setCulling(m, MaterialCullingMode.NONE)
        // 半透明表面不写深度，墙后的真房间才能正确透出来
        setDepthWrite(m, false)
    }

    private fun setOpacity(m: Material, v: Float) {
        when (m) {
            is PhysicallyBasedMaterial -> m.setOpacity(v)
            is UnlitMaterial -> m.setOpacity(v)
        }
    }

    private fun setBlending(m: Material, mode: BlendingMode) {
        when (m) {
            is PhysicallyBasedMaterial -> m.setBlendingMode(mode)
            is UnlitMaterial -> m.setBlendingMode(mode)
        }
    }

    private fun setCulling(m: Material, mode: MaterialCullingMode) {
        when (m) {
            is PhysicallyBasedMaterial -> m.setCullingMode(mode)
            is UnlitMaterial -> m.setCullingMode(mode)
        }
    }

    private fun setDepthWrite(m: Material, on: Boolean) {
        when (m) {
            is PhysicallyBasedMaterial -> m.setDepthWrite(on)
            is UnlitMaterial -> m.setDepthWrite(on)
        }
    }

    private fun walk(entity: Entity, action: (Entity) -> Unit) {
        action(entity)
        for (child in entity.getChildren()) walk(child, action)
    }

    companion object {
        /**
         * 默认透明度。
         *
         * 0.28 的取法：墙要"看得出是墙"（有花纹、有踢脚线、有门框），但要能一眼看穿到
         * 你家的真房间。0.2~0.35 是可用区间，真机上用广播实时微调，见 [RemoteCommands]。
         */
        const val DEFAULT_ALPHA = 0.28f

        /** 装箱末尾（未进结尾淡出前）的残影不透明度，仍隐约可见轮廓。 */
        const val END_ALPHA = 0.06f

        /**
         * 随整理进度计算壳体不透明度：开局略实（保留旧屋包围感），随装箱平滑淡向 [END_ALPHA]。
         */
        fun progressAlpha(baseAlpha: Float, progress: Float): Float {
            val b = clamp(baseAlpha)
            if (b <= 0.001f) return 0f
            val start = (b * 1.35f).coerceAtMost(0.45f).coerceAtLeast(b)
            val end = minOf(b, END_ALPHA)
            val p = progress.coerceIn(0f, 1f)
            return clamp(start + (end - start) * p)
        }

        /** 透明度钳制到 0..1。 */
        fun clamp(v: Float): Float = v.coerceIn(0f, 1f)
    }
}
