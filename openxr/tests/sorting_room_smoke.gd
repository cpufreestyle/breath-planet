extends SceneTree

const SCENE := preload("res://scenes/sorting_room.tscn")

var _checks := 0
var _failed := 0

func _initialize() -> void:
	_run.call_deferred()

func _check(condition: bool, description: String) -> void:
	_checks += 1
	if not condition:
		_failed += 1
		push_error(description)

func _run() -> void:
	var room = SCENE.instantiate()
	root.add_child(room)
	room.set_process(false)
	var first: MeshInstance3D = room._relics[0]
	_check(room._relics.size() == 32 and room._boxes.size() == 4, "Room has 32 relics and four boxes")
	room._press(0, room._start)
	room._press(0, first)
	var initial := first.position
	room._move_held(Vector3(0.0, -2.0, -1.04))
	_check(is_equal_approx(first.position.y, room.TABLE_Y + room.RELIC_RADIUS), "Carry is clamped above the table")
	_check(room._preview.visible and is_equal_approx(room._preview.position.y, room.TABLE_Y + 0.004), "Preview is on the release surface")
	room._release(1)
	_check(room._held == 0 and room._sorted == 0, "Other hand cannot release a relic")
	room._poll_grab(0, false, false, Vector3.ZERO, null)
	_check(room._held == -1 and first.position.is_equal_approx(initial) and room._sorted == 0, "Tracking loss cancels without sorting")
	room._press(0, first)
	room._move_held(Vector3(0.0, 0.0, -1.04))
	room._release(0)
	_check(first.visible and is_equal_approx(first.position.y, room.TABLE_Y + room.RELIC_RADIUS), "Release outside a box places the relic on the table")
	for index in room.TOTAL:
		room._press(0, room._relics[index])
		room._move_held(room._boxes[index % 4].position + Vector3.UP * 0.10)
		room._release(0)
	_check(room._sorted == 32 and not room._playing and room._start.visible, "Room round completes 32/32")
	_check(room._box_counts == PackedInt32Array([8, 8, 8, 8]), "All boxes accept relics")
	room._press(0, room._mode)
	room._press(0, room._start)
	_check(room._sorted == 0 and room._playing and not room._room.visible, "Replay clears progress and activates search")
	_check(first.visible and not room._relics[1].visible, "Only the current search target is visible")
	_check(room._cue.stream.mix_rate == 48000 and room._cue.position.is_equal_approx(first.position), "Cue is a 48 kHz source located at the target")
	room._head.look_at(first.global_position)
	room._process(0.016)
	_check(room._found and room._focus.visible and not room._cue.playing, "Looking at the target shows the halo and stops the cue")
	room._process(4.0)
	_check(not room._cue.playing, "A found target stays silent across a breath cycle")
	room._press(2, first)
	room._move_held(room._boxes[0].position + Vector3.UP * 0.10)
	room._release(2)
	_check(room._sorted == 1 and not first.visible and room._relics[1].visible and not room._found, "Sorting advances the search target")
	_check(room._cue.position.is_equal_approx(room._relics[1].position), "Cue follows the next target")
	print("OPENXR_SMOKE checks=%d failures=%d" % [_checks, _failed])
	quit(1 if _failed else 0)
