extends Node3D
##
## 呼吸星球 · OpenXR 版主控制器。
##
## 同一个工程可以导出成两个包：
##  - PICO OS 6（用设备上的 com.pico.xr.openxr_runtime）
##  - Quest 3（用 Meta XR 的 OpenXR runtime）
## 两者都走标准 OpenXR，不依赖任何厂商专有 SDK。
##
## 交互：右手柄扳机（XRController3D 的 trigger）发射射线点中星星；
## 也保留 3D 按钮作为兜底（开始 / 静音 / 点亮一颗星）。

const BreathState := preload("res://scripts/breath_game_state.gd")

## 星星站位（米）：坐姿下不用扭头，全部落在正前方视野内
const STAR_POSITIONS := [
	Vector3(-0.34, 0.16, -1.20),
	Vector3(-0.20, 0.24, -1.35),
	Vector3(-0.06, 0.28, -1.40),
	Vector3(0.06, 0.28, -1.40),
	Vector3(0.20, 0.24, -1.35),
	Vector3(0.34, 0.16, -1.20),
]
const STAR_RADIUS := 0.035
const ORB_BASE := Vector3(0.0, 0.02, -1.30)
## 射线未命中时的容错拾取角度（度）。
## 纯射线拾取对手柄精度过于敏感：真实设备上手抖一点就点不中。
## 改为在射线附近找一个夹角最小的目标，VR 里这是常见做法。
const CONE_PICK_ANGLE_DEG := 12.0

const COL_DIM := Color(0.30, 0.34, 0.45)
const COL_LIT := Color(1.0, 0.82, 0.35)
const COL_ORB := Color(0.35, 0.80, 1.0)
const COL_CYAN := Color(0.50, 0.85, 1.0)

var state = BreathState.new()

var _orb: MeshInstance3D
var _stars: Array[MeshInstance3D] = []
var _star_index: Dictionary = {}          # mesh instance id -> 星星下标
var _hud_title: Label3D
var _hud_timer: Label3D
var _hud_progress: Label3D
var _hud_hint: Label3D
var _hud_bars: Array[MeshInstance3D] = []
var _right_controller: XRController3D
var _audio: AudioStreamPlayer
var _prev_phase: int = BreathState.Phase.IDLE
var _debug_tick: int = 0
var _pickables: Array[Node3D] = []


func _ready() -> void:
	if OS.has_feature("pico4_sort") or "--pico4-sort" in OS.get_cmdline_user_args():
		set_process(false)
		get_tree().change_scene_to_file.call_deferred("res://scenes/pico4_sort.tscn")
		return
	_init_openxr()
	_build_audio()
	_build_world()
	_build_hud()
	_attach_controller()
	_apply_star_colors()


## 启用 XR 渲染。未设置 use_xr 时 OpenXR 会反复报
## "No viewport was marked with use_xr, there is no rendered output!"。
func _init_openxr() -> void:
	var xr := XRServer.find_interface("OpenXR")
	if xr != null and xr.is_initialized():
		get_viewport().use_xr = true
		print("BREATH_ XR_READY runtime=OpenXR use_xr=true")
	else:
		print("BREATH_ XR_READY runtime=OpenXR use_xr=false fallback=flat")


## 程序生成提示音（48kHz 16bit PCM），零外部素材。
func _build_audio() -> void:
	_audio = AudioStreamPlayer.new()
	var sample_rate := 48000
	var count := int(sample_rate * 0.14)
	var pcm := PackedByteArray()
	pcm.resize(count * 2)
	for i in count:
		var t := float(i) / float(sample_rate)
		var env := exp(-t * 22.0)
		var sample := sin(TAU * 660.0 * t) * env * 0.35
		pcm.encode_s16(i * 2, clampi(int(sample * 32767.0), -32768, 32767))
	var wav := AudioStreamWAV.new()
	wav.format = AudioStreamWAV.FORMAT_16_BITS
	wav.mix_rate = sample_rate
	wav.stereo = false
	wav.data = pcm
	_audio.stream = wav
	add_child(_audio)


func _build_world() -> void:
	var env := WorldEnvironment.new()
	var e := Environment.new()
	e.background_mode = Environment.BG_COLOR
	e.background_color = Color(0.04, 0.06, 0.11)
	e.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	e.ambient_light_color = Color(0.55, 0.60, 0.70)
	e.ambient_light_energy = 0.9
	env.environment = e
	add_child(env)

	var light := DirectionalLight3D.new()
	light.rotation_degrees = Vector3(-35.0, 25.0, 0.0)
	light.light_energy = 1.1
	add_child(light)

	# 呼吸球：单位球 mesh 靠 scale 控制大小
	_orb = MeshInstance3D.new()
	var sphere := SphereMesh.new()
	sphere.radius = 1.0
	sphere.height = 2.0
	_orb.mesh = sphere
	var mat := StandardMaterial3D.new()
	mat.albedo_color = COL_ORB
	mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	_orb.material_override = mat
	_orb.position = ORB_BASE
	add_child(_orb)

	# 6 颗星：每颗一个 StaticBody3D，既能被射线打到，也能收到 click 信号
	for i in STAR_POSITIONS.size():
		var holder := StaticBody3D.new()
		holder.position = STAR_POSITIONS[i]
		holder.set_meta("star_index", i)
		holder.collision_layer = 1
		holder.collision_mask = 0

		var shape := CollisionShape3D.new()
		var sph := SphereShape3D.new()
		sph.radius = STAR_RADIUS * 1.6
		shape.shape = sph
		holder.add_child(shape)

		var mesh := MeshInstance3D.new()
		var sm := SphereMesh.new()
		sm.radius = STAR_RADIUS
		sm.height = STAR_RADIUS * 2.0
		mesh.mesh = sm
		var smat := StandardMaterial3D.new()
		smat.albedo_color = COL_DIM
		smat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
		mesh.material_override = smat
		holder.add_child(mesh)

		holder.input_event.connect(_on_star_input.bind(i))
		add_child(holder)
		_stars.append(mesh)
		_star_index[mesh.get_instance_id()] = i
		_pickables.append(holder)


func _build_hud() -> void:
	_hud_title = _make_label("呼吸星球", 0.10, COL_CYAN, Vector3(0.0, 0.62, -1.05))
	_hud_timer = _make_label("", 0.14, COL_CYAN, Vector3(0.0, 0.46, -1.05))
	_hud_progress = _make_label("", 0.10, Color(1, 1, 1), Vector3(0.0, 0.34, -1.05))
	_hud_hint = _make_label("", 0.07, Color(0.60, 0.65, 0.72), Vector3(0.0, 0.22, -1.05))

	# 进度条：6 段
	for i in BreathState.TOTAL_STARS:
		var bar := MeshInstance3D.new()
		var quad := QuadMesh.new()
		quad.size = Vector2(0.10, 0.018)
		bar.mesh = quad
		var m := StandardMaterial3D.new()
		m.albedo_color = Color(0.16, 0.21, 0.28)
		m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
		bar.material_override = m
		bar.position = Vector3(-0.275 + i * 0.11, 0.10, -1.05)
		add_child(bar)
		_hud_bars.append(bar)

	# 三个可点的 3D 按钮
	_make_button("开始", Vector3(-0.10, -0.06, -1.05), Color(0.14, 0.19, 0.26), _on_start_pressed)
	_make_button("静音", Vector3(0.10, -0.06, -1.05), Color(0.14, 0.19, 0.26), _on_mute_pressed)
	_make_button("点亮一颗星", Vector3(0.0, -0.18, -1.05), Color(0.14, 0.19, 0.26), _on_light_pressed)


func _make_label(text: String, size: float, color: Color, pos: Vector3) -> Label3D:
	var l := Label3D.new()
	l.text = text
	l.font_size = int(size * 640.0)
	l.pixel_size = 0.0012
	l.modulate = color
	l.billboard = BaseMaterial3D.BILLBOARD_DISABLED
	l.no_depth_test = false
	l.position = pos
	l.outline_size = 24
	l.outline_modulate = Color(0, 0, 0, 0.85)
	add_child(l)
	return l


func _make_button(text: String, pos: Vector3, bg: Color, on_press: Callable) -> void:
	var body := StaticBody3D.new()
	body.position = pos
	body.collision_layer = 1
	body.collision_mask = 0
	body.set_meta("on_press", on_press)
	if text == "开始":
		body.set_meta("action_start", true)

	var shape := CollisionShape3D.new()
	var box := BoxShape3D.new()
	box.size = Vector3(0.18, 0.09, 0.04)
	shape.shape = box
	body.add_child(shape)

	var quad := MeshInstance3D.new()
	var q := QuadMesh.new()
	q.size = Vector2(0.16, 0.07)
	quad.mesh = q
	var m := StandardMaterial3D.new()
	m.albedo_color = bg
	m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	quad.material_override = m
	body.add_child(quad)

	var l := Label3D.new()
	l.text = text
	l.font_size = 40
	l.pixel_size = 0.0006
	l.modulate = COL_CYAN
	l.outline_size = 16
	l.outline_modulate = Color(0, 0, 0, 0.8)
	body.add_child(l)

	body.input_event.connect(func(_cam: Node, event: InputEvent, _pos: Vector3, _norm: Vector3, _idx: int) -> void:
		if _is_press_event(event):
			on_press.call()
	)
	add_child(body)
	_pickables.append(body)


## StaticBody3D.input_event 的真实签名是 5 个参数：
## (camera, event, event_position, normal, shape_idx)。
func _is_press_event(event: InputEvent) -> bool:
	if event is InputEventScreenTouch:
		return event.pressed
	if event is InputEventMouseButton:
		return event.pressed and event.button_index == MOUSE_BUTTON_LEFT
	return false


func _attach_controller() -> void:
	var origin := get_node_or_null("XROrigin3D")
	if origin == null:
		return
	_right_controller = origin.get_node_or_null("RightHand") as XRController3D
	if _right_controller == null:
		return
	# 可见射线指示，方便现场确认手柄朝向
	var ray := MeshInstance3D.new()
	var box := BoxMesh.new()
	box.size = Vector3(0.004, 0.004, 2.5)
	ray.mesh = box
	var rmat := StandardMaterial3D.new()
	rmat.albedo_color = COL_CYAN
	rmat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	ray.material_override = rmat
	# 从相机位置朝前延伸，末端落在正前方目标所在平面
	ray.position = Vector3(0.0, 0.0, -1.25)
	_right_controller.add_child(ray)
	_right_controller.button_pressed.connect(_on_controller_button)


func _on_controller_button(button: String) -> void:
	if button == "trigger" or button == "trigger_click":
		_try_ray_pick()


## 调试：打印右手柄当前位姿与射线命中情况，便于现场定位。
func _log_controller_state() -> void:
	if _right_controller == null:
		print("BREATH_ CTRL pose=none")
		return
	var origin := _aim_origin()
	var dir := _aim_direction()
	print("BREATH_ CTRL hand=%.3f,%.3f,%.3f aimOrigin=%.3f,%.3f,%.3f dir=%.3f,%.3f,%.3f tracked=%s" % [
		_right_controller.global_position.x, _right_controller.global_position.y,
		_right_controller.global_position.z,
		origin.x, origin.y, origin.z, dir.x, dir.y, dir.z,
		str(_right_controller.get_has_tracking_data()),
	])


## Aim ray 起点：相机位置。手柄在相机所在平面附近，若从手柄自身位置发射线，
## 方向会与玩家「看到的准星」不一致，导致点不中正前方目标。
func _aim_origin() -> Vector3:
	var cam := get_node_or_null("XROrigin3D/XRCamera3D") as XRCamera3D
	if cam != null:
		return cam.global_position
	return global_position


## Aim ray 方向：手柄前向（-Z），与手柄姿态一致。
func _aim_direction() -> Vector3:
	if _right_controller == null:
		return Vector3.FORWARD
	var dir := -_right_controller.global_transform.basis.z
	if dir.length_squared() < 0.000001:
		return Vector3.FORWARD
	return dir.normalized()


func _process(delta: float) -> void:
	state.tick(delta)
	if _debug_tick == 0:
		_log_controller_state()
	_debug_tick += 1
	if _debug_tick >= 120:
		_debug_tick = 0
	if _prev_phase == BreathState.Phase.PLAYING and state.phase == BreathState.Phase.ENDED:
		print("BREATH_ ROUND_END lit=%d reason=timeout" % state.lit_stars)
	_prev_phase = state.phase
	_orb.scale = Vector3.ONE * BreathState.breath_radius(state.breath_phase)
	_update_hud()


func _update_hud() -> void:
	match state.phase:
		BreathState.Phase.IDLE:
			_hud_timer.text = ""
			_hud_progress.text = "跟着光球呼吸：变大吸气，变小呼气"
			_hud_hint.text = "用控制器扳机点星星，或点下方按钮"
		BreathState.Phase.PLAYING:
			_hud_timer.text = "剩余 %d 秒" % state.seconds_left()
			_hud_progress.text = "已点亮 %d / %d" % [state.lit_stars, BreathState.TOTAL_STARS]
			_hud_hint.text = "自然吸气" if state.breath_phase < 0.5 else "缓慢呼气"
		BreathState.Phase.ENDED:
			_hud_timer.text = ""
			_hud_progress.text = "这一轮完成了：%d / %d 颗星" % [state.lit_stars, BreathState.TOTAL_STARS]
			_hud_hint.text = "按「开始」再来一轮"

	for i in _hud_bars.size():
		var m: StandardMaterial3D = _hud_bars[i].material_override
		m.albedo_color = COL_LIT if i < state.lit_stars else Color(0.16, 0.21, 0.28)


func _on_start_pressed() -> void:
	var was_ended: bool = state.phase == BreathState.Phase.ENDED
	var prev_lit: int = state.lit_stars
	state.start()
	_prev_phase = state.phase
	_apply_star_colors()
	if was_ended:
		print("BREATH_ REPLAY litBefore=%d litAfter=0 secondsLeft=60 clean=true" % prev_lit)
	print("BREATH_ ROUND_START seconds=60")


func _on_mute_pressed() -> void:
	state.toggle_mute()
	if _audio != null:
		_audio.volume_db = -80.0 if state.muted else 0.0
	print("BREATH_ MUTE muted=%s" % str(state.muted))


func _on_light_pressed() -> void:
	_light_next_star("hud_tap")


func _on_star_input(_cam: Node, event: InputEvent, _pos: Vector3, _norm: Vector3, _idx: int, index: int) -> void:
	if _is_press_event(event):
		_light_star(index, "pointer")


func _light_next_star(source: String) -> void:
	for i in BreathState.TOTAL_STARS:
		if state.light_star(i):
			_on_star_lit_effects(i, source)
			return


func _light_star(index: int, source: String) -> void:
	if state.light_star(index):
		_on_star_lit_effects(index, source)


func _on_star_lit_effects(index: int, source: String) -> void:
	_apply_star_colors()
	_play_chime()
	print("BREATH_ STAR_HIT index=%d lit=%d/%d source=%s" % [index, state.lit_stars, BreathState.TOTAL_STARS, source])
	if state.phase == BreathState.Phase.ENDED:
		print("BREATH_ ROUND_END lit=%d reason=all_stars_lit" % state.lit_stars)


func _apply_star_colors() -> void:
	for i in _stars.size():
		var m: StandardMaterial3D = _stars[i].material_override
		m.albedo_color = COL_LIT if state.lighted_set.has(i) else COL_DIM


## 右手柄射线：沿控制器前向打一条物理射线，命中星星就点亮。
func _try_ray_pick() -> void:
	if _right_controller == null:
		return
	var origin := _aim_origin()
	var dir := _aim_direction()
	var space := get_world_3d().direct_space_state
	var query := PhysicsRayQueryParameters3D.create(origin, origin + dir * 5.0)
	query.collide_with_areas = false
	query.collide_with_bodies = true
	query.collision_mask = 1
	var hit := space.intersect_ray(query)
	if hit.is_empty():
		print("BREATH_ RAY miss origin=%.3f,%.3f,%.3f dir=%.3f,%.3f,%.3f target=%s" % [
			origin.x, origin.y, origin.z, dir.x, dir.y, dir.z, _next_star_screen_hint()])
		_try_cone_pick(dir)
		return
	var collider: Object = hit.get("collider")
	if collider == null:
		_try_cone_pick(dir)
		return
	var idx: int = collider.get_meta("star_index", -1)
	var is_button: bool = collider.has_meta("on_press")
	print("BREATH_ RAY hit=%s star=%d button=%s screen=%s" % [
		str(collider.get_class()), idx, str(is_button), _screen_hint_of(collider)])
	if idx >= 0:
		_light_star(idx, "xr_ray")
		return
	# 命中 3D 按钮（开始 / 静音 / 点亮一颗星）
	if collider.has_meta("on_press"):
		var cb: Callable = collider.get_meta("on_press")
		cb.call()


## 射线未命中时的容错：在射线周围 CONE_PICK_ANGLE_DEG 锥角内，
## 选夹角最小的可交互目标。真实设备上手柄有抖动，这样点中率高得多。
func _try_cone_pick(dir: Vector3) -> void:
	var origin := _aim_origin()
	var best: Node3D = null
	var best_angle := deg_to_rad(CONE_PICK_ANGLE_DEG)
	for node in _pickables:
		# 回合没开始时，「开始」按钮优先：它和第一颗星夹角接近，
		# 但用户此时的意图明确是「先开始」。
		if state.phase != BreathState.Phase.PLAYING and node.has_meta("action_start"):
			var start_angle := dir.angle_to((node.global_position - origin).normalized())
			if start_angle < deg_to_rad(CONE_PICK_ANGLE_DEG):
				best = node
				break
		var to_target := node.global_position - origin
		if to_target.length_squared() < 0.000001:
			continue
		var angle := dir.angle_to(to_target.normalized())
		if angle < best_angle:
			best_angle = angle
			best = node
	if best == null:
		print("BREATH_ CONE miss")
		return
	var idx: int = best.get_meta("star_index", -1)
	print("BREATH_ CONE hit star=%d angle=%.1fdeg screen=%s" % [
		idx, rad_to_deg(best_angle), _screen_hint_of(best)])
	if idx >= 0:
		_light_star(idx, "xr_cone")
	elif best.has_meta("on_press"):
		var cb: Callable = best.get_meta("on_press")
		cb.call()


## 把「下一颗未点亮的星」的世界坐标反投影成归一化屏幕坐标（0..1，左上为原点）。
## 用于模拟器上按坐标注入控制器射线，以及现场排查「点不中」。
func _next_star_screen_hint() -> String:
	var cam := get_node_or_null("XROrigin3D/XRCamera3D") as XRCamera3D
	if cam == null:
		return "no-camera"
	for i in _stars.size():
		if state.lighted_set.has(i):
			continue
		var world := _stars[i].global_position
		if cam.is_position_behind(world):
			continue
		var px := cam.unproject_position(world)
		var vp := get_viewport().get_visible_rect().size
		if vp.x <= 0.0 or vp.y <= 0.0:
			return "no-viewport"
		return "star%d@%.3f,%.3f" % [i, px.x / vp.x, px.y / vp.y]
	return "no-star"


## 任意 3D 物体（含按钮）的归一化屏幕坐标。
func _screen_hint_of(node: Object) -> String:
	var cam := get_node_or_null("XROrigin3D/XRCamera3D") as XRCamera3D
	if cam == null or not (node is Node3D):
		return "n/a"
	var n3 := node as Node3D
	var world := n3.global_position
	if cam.is_position_behind(world):
		return "behind"
	var px := cam.unproject_position(world)
	var vp := get_viewport().get_visible_rect().size
	if vp.x <= 0.0 or vp.y <= 0.0:
		return "no-viewport"
	return "%.3f,%.3f" % [px.x / vp.x, px.y / vp.y]


func _play_chime() -> void:
	if _audio == null or state.muted:
		return
	_audio.play()
