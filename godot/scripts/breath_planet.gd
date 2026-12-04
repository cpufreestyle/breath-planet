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
var _trigger_held := false
var _audio: AudioStreamPlayer


func _ready() -> void:
	_build_world()
	_build_hud()
	_attach_controller()
	_apply_star_colors()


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
		sph.radius = STAR_RADIUS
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

	var shape := CollisionShape3D.new()
	var box := BoxShape3D.new()
	box.size = Vector3(0.16, 0.07, 0.01)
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

	body.input_event.connect(func(event: InputEvent) -> void:
		if event is InputEventScreenTouch and event.pressed:
			on_press.call()
	)
	add_child(body)


func _attach_controller() -> void:
	var origin := get_node_or_null("XROrigin3D")
	if origin == null:
		return
	_right_controller = origin.get_node_or_null("RightHand") as XRController3D
	if _right_controller == null:
		return
	_right_controller.button_pressed.connect(_on_controller_button)


func _on_controller_button(button: String) -> void:
	if button == "trigger":
		_trigger_held = true
		_try_ray_pick()


func _process(delta: float) -> void:
	state.tick(delta)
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
	state.start()
	_apply_star_colors()


func _on_mute_pressed() -> void:
	state.toggle_mute()
	if _audio != null:
		_audio.volume_db = -80.0 if state.muted else 0.0


func _on_light_pressed() -> void:
	_light_next_star()


func _on_star_input(_event: InputEvent, index: int) -> void:
	_light_star(index)


func _light_next_star() -> void:
	for i in BreathState.TOTAL_STARS:
		if state.light_star(i):
			_apply_star_colors()
			_play_chime()
			return


func _light_star(index: int) -> void:
	if state.light_star(index):
		_apply_star_colors()
		_play_chime()


func _apply_star_colors() -> void:
	for i in _stars.size():
		var m: StandardMaterial3D = _stars[i].material_override
		m.albedo_color = COL_LIT if state.lighted_set.has(i) else COL_DIM


## 右手柄射线：沿控制器前向打一条物理射线，命中星星就点亮。
func _try_ray_pick() -> void:
	if _right_controller == null:
		return
	var origin := _right_controller.global_position
	var dir := -_right_controller.global_transform.basis.z
	var space := get_world_3d().direct_space_state
	var query := PhysicsRayQueryParameters3D.create(origin, origin + dir * 5.0)
	query.collide_with_areas = false
	query.collide_with_bodies = true
	query.collision_mask = 1
	var hit := space.intersect_ray(query)
	if hit.is_empty():
		return
	var collider: Object = hit.get("collider")
	if collider == null:
		return
	var idx: int = collider.get_meta("star_index", -1)
	if idx >= 0:
		_light_star(idx)


func _play_chime() -> void:
	if _audio == null or state.muted:
		return
	_audio.play()
