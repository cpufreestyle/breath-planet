extends Node3D

const TOTAL := 32
const TABLE_Y := -0.47
const RELIC_RADIUS := 0.032
const GOLD := Color(1.0, 0.79, 0.41)
const ROOM_BACKGROUND := Color("182028")
const BOX_LABELS := ["留下", "捐赠", "回收", "丢弃"]
const BOX_COLORS := [Color("426667"), Color("71584c"), Color("525777"), Color("535965")]
const SEARCH_SPOTS := [
	Vector3(0.0, TABLE_Y, -0.96), Vector3(-0.69, -0.64, -1.19),
	Vector3(0.69, -0.62, -1.19), Vector3(0.97, -0.61, -0.72),
]

@onready var _head: XRCamera3D = $XROrigin3D/Head
@onready var _origin: XROrigin3D = $XROrigin3D
@onready var _layout: Node3D = $Layout
@onready var _controllers: Array[XRController3D] = [$XROrigin3D/Left, $XROrigin3D/Right]

var _room: Node3D
var _environment: Environment
var _relics: Array[MeshInstance3D] = []
var _boxes: Array[Node3D] = []
var _box_counts := PackedInt32Array([0, 0, 0, 0])
var _start: Label3D
var _mode: Label3D
var _status: Label3D
var _orb: MeshInstance3D
var _focus: Node3D
var _preview: MeshInstance3D
var _cue: AudioStreamPlayer3D
var _xr: OpenXRInterface
var _desktop := false
var _search := false
var _playing := false
var _found := false
var _sorted := 0
var _held := -1
var _held_origin := Vector3.ZERO
var _holding_hand := -1
var _breath := 0.0
var _pressed: Array[bool] = [false, false, false, false]
var _armed: Array[bool] = [false, false, false, false]

func _ready() -> void:
	_xr = XRServer.find_interface("OpenXR") as OpenXRInterface
	var xr_ready := _xr != null and _xr.is_initialized()
	_desktop = not xr_ready
	get_viewport().use_xr = xr_ready
	print("BREATH_ PICO4_XR_READY active=%s renderer=%s" % [xr_ready, RenderingServer.get_current_rendering_method()])
	_build_scene()
	_reset_relics()
	_update_hud()
	if xr_ready:
		_layout.hide()
		_xr.session_visible.connect(_suspend_input)
		_xr.session_stopping.connect(_suspend_input)
		_xr.session_loss_pending.connect(_suspend_input)
	elif OS.has_feature("android"):
		_start.hide()
		_mode.hide()
		_status.text = "OpenXR 未启动，请检查头显系统"

func _align_layout() -> void:
	if _layout.visible:
		return
	var forward := -_head.global_basis.z
	_layout.global_position = _head.global_position
	_layout.rotation.y = atan2(-forward.x, -forward.z)
	_layout.show()
	print("BREATH_ PICO4_XR_FOCUSED hands=%s" % _xr.is_hand_tracking_supported())

func _suspend_input() -> void:
	if _held >= 0:
		_cancel_grab()
	_pressed.fill(false)
	_armed.fill(false)
	_focus.hide()
	_cue.stop()

func _build_scene() -> void:
	var world := WorldEnvironment.new()
	_environment = Environment.new()
	_environment.background_mode = Environment.BG_COLOR
	_environment.background_color = ROOM_BACKGROUND
	world.environment = _environment
	add_child(world)
	_room = Node3D.new()
	_layout.add_child(_room)
	_block(_room, Vector3(0, -0.91, -1.22), Vector3(3, 0.04, 2.25), Color("252f35"))
	_block(_room, Vector3(0, 0.08, -2.38), Vector3(3, 2, 0.05), Color("333d43"))
	_block(_room, Vector3(0, TABLE_Y - 0.035, -0.97), Vector3(1.04, 0.07, 0.74), Color("805c49"))
	for side in [-1, 1]:
		_block(_room, Vector3(side * 0.46, -0.69, -1.25), Vector3(0.06, 0.42, 0.06), Color("563f36"))
	for index in BOX_LABELS.size():
		var box := Node3D.new()
		_layout.add_child(box)
		box.position = Vector3((index - 1.5) * 0.245, TABLE_Y, -0.69)
		_boxes.append(box)
		var color: Color = BOX_COLORS[index]
		_block(box, Vector3(0, -0.026, 0), Vector3(0.21, 0.04, 0.18), color)
		for side in [-1, 1]:
			_block(box, Vector3(side * 0.101, 0.017, 0), Vector3(0.014, 0.078, 0.18), color)
			_block(box, Vector3(0, 0.017, side * 0.084), Vector3(0.21, 0.078, 0.014), color)
		_label(box, BOX_LABELS[index], Vector3(0, 0.081, 0.02), 42, 0.00085)
	for index in TOTAL:
		var shape: PrimitiveMesh
		match index % 3:
			0:
				shape = BoxMesh.new()
				shape.size = Vector3(0.053, 0.052, 0.054)
			1:
				shape = CylinderMesh.new()
				shape.top_radius = 0.019
				shape.bottom_radius = RELIC_RADIUS
				shape.height = 0.059
				shape.radial_segments = 6
			_:
				shape = SphereMesh.new()
				shape.radius = RELIC_RADIUS
				shape.height = RELIC_RADIUS * 2
				shape.radial_segments = 8
				shape.rings = 4
		_relics.append(_mesh(_layout, shape, Color.from_hsv(index * 0.618034 - floor(index * 0.618034), 0.43, 0.90)))
	_orb = _ring(_layout, 0.042, 0.003, GOLD)
	_orb.position = Vector3(0, 0.15, -1.28)
	_focus = Node3D.new()
	_layout.add_child(_focus)
	_ring(_focus, 0.045, 0.0022, GOLD)
	_ring(_focus, 0.054, 0.0012, GOLD)
	_focus.hide()
	_preview = _ring(_layout, 0.041, 0.0016, Color(GOLD, 0.30))
	_preview.rotation.x = 0.0
	_preview.hide()
	_start = _label(_layout, "开始整理", Vector3(-0.19, -0.12, -1.04), 52, 0.0011)
	_mode = _label(_layout, "模式 · 房间", Vector3(0.21, -0.12, -1.04), 52, 0.0011)
	_status = _label(_layout, "", Vector3(0, 0.015, -1.17), 48, 0.00105)
	_status.outline_size = 6
	_cue = AudioStreamPlayer3D.new()
	_cue.stream = _cue_wav()
	_cue.unit_size = 1.0
	_cue.max_distance = 6.0
	_layout.add_child(_cue)

func _mesh(parent: Node3D, shape: Mesh, color: Color) -> MeshInstance3D:
	var instance := MeshInstance3D.new()
	instance.mesh = shape
	var material := StandardMaterial3D.new()
	material.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	material.cull_mode = BaseMaterial3D.CULL_DISABLED
	if color.a < 1.0:
		material.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	material.albedo_color = color
	instance.material_override = material
	parent.add_child(instance)
	return instance

func _block(parent: Node3D, position_on_parent: Vector3, size: Vector3, color: Color) -> void:
	var shape := BoxMesh.new()
	shape.size = size
	_mesh(parent, shape, color).position = position_on_parent

func _ring(parent: Node3D, radius: float, width: float, color: Color) -> MeshInstance3D:
	var shape := TorusMesh.new()
	shape.inner_radius = radius - width
	shape.outer_radius = radius + width
	shape.rings = 20
	shape.ring_segments = 6
	var instance := _mesh(parent, shape, color)
	instance.rotation.x = PI / 2
	return instance

func _label(parent: Node3D, text: String, at: Vector3, size: int, pixel_size: float) -> Label3D:
	var label := Label3D.new()
	label.position = at
	label.text = text
	label.font_size = size
	label.pixel_size = pixel_size
	label.modulate = GOLD
	label.outline_size = 4
	parent.add_child(label)
	return label

func _cue_wav() -> AudioStreamWAV:
	var stream := AudioStreamWAV.new()
	stream.format = AudioStreamWAV.FORMAT_16_BITS
	stream.mix_rate = 48000
	var pcm := PackedByteArray()
	pcm.resize(9600 * 2)
	for index in 9600:
		var time := index / 48000.0
		var envelope := minf(time * 170.0, 1.0) * pow(1.0 - time / 0.20, 2.5)
		pcm.encode_s16(index * 2, int(sin(TAU * 620.0 * time) * envelope * 9500.0))
	stream.data = pcm
	return stream

func _reset_relics() -> void:
	_room.visible = not _search
	for index in TOTAL:
		_relics[index].position = Vector3((index % 8 - 3.5) * 0.124, TABLE_Y + RELIC_RADIUS,
			-1.04 - floorf(index / 8.0) * 0.076)
		_relics[index].visible = not _search
	if _search and _playing:
		_show_target()

func _begin_round() -> void:
	_playing = true
	_sorted = 0
	_box_counts.fill(0)
	_breath = 0.0
	_start.hide()
	_mode.hide()
	_reset_relics()
	_update_hud()
	print("BREATH_ PICO4_SORT_START total=%d search=%s" % [TOTAL, _search])

func _show_target() -> void:
	_found = false
	var relic := _relics[_sorted]
	relic.position = SEARCH_SPOTS[_sorted % SEARCH_SPOTS.size()] + Vector3.UP * RELIC_RADIUS
	relic.show()
	_cue.position = relic.position
	print("BREATH_ PICO4_SEARCH_TARGET index=%d xyz=%s" % [_sorted, relic.global_position])
	_play_cue()

func _play_cue() -> void:
	if _search and _playing and not _found and _held == -1:
		_cue.play()
		print("BREATH_ PICO4_SEARCH_CUE index=%d xyz=%s rate=48000" % [_sorted, _cue.global_position])

func _process(delta: float) -> void:
	if not _desktop:
		if _xr.get_session_state() != OpenXRInterface.SESSION_STATE_FOCUSED:
			return
		_align_layout()
	var cycle := _breath + delta / (4.0 + _sorted * 0.4)
	_breath = fposmod(cycle, 1.0)
	_orb.scale = Vector3.ONE * (0.78 + (1.0 - cos(TAU * _breath)) * 0.24)
	var target := _gaze_target()
	_focus.visible = target != null
	if target != null:
		_focus.global_position = target.global_position
		_focus.global_basis = _head.global_basis.orthonormalized()
		_focus.scale = Vector3.ONE if target is MeshInstance3D else Vector3.ONE * 1.45
		if _search and _playing and _held == -1 and not _found and target == _relics[_sorted]:
			_found = true
			_cue.stop()
			print("BREATH_ PICO4_SEARCH_FOUND index=%d" % _sorted)
	if cycle >= 1.0:
		_play_cue()
	if not _desktop:
		for hand in _controllers.size():
			_poll_hand(hand, target)

func _gaze_target() -> Node3D:
	var targets: Array[Node3D] = []
	if not _playing:
		targets.assign([_start, _mode])
	elif _held == -1:
		targets.assign(_relics)
	else:
		return null
	var best: Node3D = null
	var best_angle := deg_to_rad(6.0 if _playing else 10.0)
	for target in targets:
		if not target.visible:
			continue
		var direction := target.global_position - _head.global_position
		var angle := (-_head.global_basis.z).angle_to(direction)
		if angle < best_angle:
			best = target
			best_angle = angle
	return best

func _poll_hand(hand: int, target: Node3D) -> void:
	var tracker_name := &"/user/hand_tracker/left" if hand == 0 else &"/user/hand_tracker/right"
	var tracker := XRServer.get_tracker(tracker_name) as XRHandTracker
	var slot := hand + 2
	var thumb_joint := XRHandTracker.HAND_JOINT_THUMB_TIP
	var index_joint := XRHandTracker.HAND_JOINT_INDEX_FINGER_TIP
	var tracked := XRHandTracker.HAND_JOINT_FLAG_POSITION_TRACKED
	if tracker != null and tracker.has_tracking_data and tracker.hand_tracking_source != XRHandTracker.HAND_TRACKING_SOURCE_CONTROLLER:
		var valid := (tracker.get_hand_joint_flags(thumb_joint) & tracked) != 0 and (tracker.get_hand_joint_flags(index_joint) & tracked) != 0
		if valid:
			_poll_grab(hand, false, false, Vector3.ZERO, target)
			var thumb := tracker.get_hand_joint_transform(thumb_joint).origin
			var finger := tracker.get_hand_joint_transform(index_joint).origin
			var pinched := thumb.distance_to(finger) < (0.038 if _pressed[slot] else 0.023)
			_poll_grab(slot, true, pinched, _origin.to_global((thumb + finger) * 0.5), target)
			return
	_poll_grab(slot, false, false, Vector3.ZERO, target)
	var controller := _controllers[hand]
	var trigger := controller.get_float(&"trigger")
	if controller.is_button_pressed(&"trigger_click"):
		trigger = 1.0
	_poll_grab(hand, controller.get_has_tracking_data(), trigger >= (0.32 if _pressed[hand] else 0.70),
		controller.global_position - controller.global_basis.z * 0.16, target)

func _poll_grab(slot: int, tracked: bool, down: bool, at: Vector3, target: Node3D) -> void:
	if not tracked:
		if _holding_hand == slot:
			_cancel_grab()
		_pressed[slot] = false
		_armed[slot] = false
		return
	if not _armed[slot]:
		_armed[slot] = not down
		return
	if down and not _pressed[slot]:
		_press(slot, target)
	if _holding_hand == slot:
		_move_held(_layout.to_local(at))
		if not down and _pressed[slot]:
			_release(slot)
	_pressed[slot] = down

func _press(hand: int, target: Node3D) -> void:
	if not _playing:
		if target == _start:
			_begin_round()
		elif target == _mode and target.visible:
			_search = not _search
			_set_search_background()
			_reset_relics()
			_update_hud()
		return
	if _held != -1 or target == null or not target.visible:
		return
	var index := _relics.find(target)
	if index >= 0:
		_held = index
		_held_origin = _relics[index].position
		_holding_hand = hand
		_cue.stop()
		print("BREATH_ PICO4_PICK index=%d hand=%d" % [_held, hand])
		_update_hud()

func _set_search_background() -> void:
	if _desktop:
		return
	var transparent := _search and _xr.set_environment_blend_mode(XRInterface.XR_ENV_BLEND_MODE_ALPHA_BLEND)
	if not transparent:
		_xr.set_environment_blend_mode(XRInterface.XR_ENV_BLEND_MODE_OPAQUE)
	get_viewport().transparent_bg = transparent
	_environment.background_color = Color(ROOM_BACKGROUND, 0.0) if transparent else ROOM_BACKGROUND
	print("BREATH_ PICO4_SEARCH_BACKGROUND passthrough=%s" % transparent)

func _move_held(at: Vector3) -> void:
	var landing := _landing(at)
	at.y = maxf(at.y, landing.y + RELIC_RADIUS)
	_relics[_held].position = at
	_preview.position = landing + Vector3.UP * 0.004
	_preview.show()

func _landing(at: Vector3) -> Vector3:
	var on_table := absf(at.x) <= 0.52 and at.z >= -1.34 and at.z <= -0.60
	at.y = TABLE_Y if on_table else -0.87
	return at

func _release(hand: int) -> void:
	if _held == -1 or hand != _holding_hand:
		return
	var relic := _relics[_held]
	var index := _held
	_held = -1
	_holding_hand = -1
	_preview.hide()
	for box_index in _boxes.size():
		var offset := relic.position - _boxes[box_index].position
		if absf(offset.x) < 0.103 and absf(offset.z) < 0.088 and offset.y < 0.19:
			relic.hide()
			_box_counts[box_index] += 1
			_sorted += 1
			_breath = 0.0
			print("BREATH_ PICO4_SORTED index=%d box=%d sorted=%d/%d period=%.2f" % [index, box_index, _sorted, TOTAL, 4.0 + _sorted * 0.4])
			if _sorted == TOTAL:
				_playing = false
				_start.text = "再整理一轮"
				_start.show()
				_mode.show()
				print("BREATH_ PICO4_SORT_END sorted=%d/%d" % [_sorted, TOTAL])
			elif _search:
				_show_target()
			_update_hud()
			return
	var release_floor := _landing(relic.position)
	relic.position = release_floor + Vector3.UP * RELIC_RADIUS
	_update_hud()

func _cancel_grab() -> void:
	_relics[_held].position = _held_origin
	_held = -1
	_holding_hand = -1
	_preview.hide()
	_update_hud()

func _update_hud() -> void:
	_mode.text = "模式 · 寻物" if _search else "模式 · 房间"
	if _playing:
		var hint := "将遗物移到箱口，松手" if _held >= 0 else "注视遗物，捏合或按扳机"
		if _search and _held == -1 and not _found:
			hint = "转头听提示音，找到遗物"
		_status.text = "%d / %d   %s" % [_sorted, TOTAL, hint]
	elif _sorted == TOTAL:
		_status.text = "整理完成   %d / %d" % [_sorted, TOTAL]
	else:
		_status.text = "注视按钮，捏合或按扳机"
