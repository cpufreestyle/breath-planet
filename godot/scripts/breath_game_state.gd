class_name BreathGameState
extends RefCounted
##
## 呼吸星球回合状态机。
##
## 与 Kotlin 版（app/.../game/BreathGameState.kt）语义完全一致：
##  - 60 秒一回合，到点强制 ENDED（不互动也结算）
##  - 没点中的星星不扣分，重复点亮不计数
##  - 重开必须把计时、星星、进度全部归零
##
## 保持两份实现同步，是为了让 PICO 版与 OpenXR 版跑同一套玩法规则。
## 改规则时两边都要改。

enum Phase { IDLE, PLAYING, ENDED }

const ROUND_SECONDS := 60
const TOTAL_STARS := 6
## 一个完整呼吸周期（秒）：吸 2s + 呼 2s
const BREATH_PERIOD := 4.0
const BREATH_MIN_RADIUS := 0.18
const BREATH_MAX_RADIUS := 0.30

## 浮点计时余量：累加误差大时回合会差一点结束。
const TIME_EPSILON := 2e-3

var phase: int = Phase.IDLE
## 本回合已进行的秒数（浮点）
var elapsed: float = 0.0
## 已点亮的星星数 0..TOTAL_STARS
var lit_stars: int = 0
## 已点亮的星星下标集合，用于防重复点亮
var lighted_set: Dictionary = {}
## 呼吸相位，0=最小球，0.5=最大球，1=回到最小球
var breath_phase: float = 0.0
var muted: bool = false
## 最近一次点亮的下标，供音效/特效消费；-1 表示无新事件
var last_lit_index: int = -1

## 展示用剩余秒（向上取整）
func seconds_left() -> int:
	if phase == Phase.ENDED:
		return 0
	return clampi(int(ceil(ROUND_SECONDS - elapsed)), 0, ROUND_SECONDS)

func is_playing() -> bool:
	return phase == Phase.PLAYING

func is_finished() -> bool:
	return phase == Phase.ENDED

func progress() -> float:
	return float(lit_stars) / float(TOTAL_STARS)

## 纯函数式推进。
func tick(dt: float) -> void:
	if phase != Phase.PLAYING:
		breath_phase = advance_breath(breath_phase, dt)
		return
	elapsed += dt
	breath_phase = advance_breath(breath_phase, dt)
	if elapsed >= float(ROUND_SECONDS) - TIME_EPSILON:
		phase = Phase.ENDED

## 相位归一化到 [0,1) 后再累加，避免 phase 自身误差被放大。
static func advance_breath(phase: float, dt: float) -> float:
	var base: float = phase - floor(phase)
	var r: float = base + dt / BREATH_PERIOD
	var wrapped: float = r - floor(r)
	if wrapped >= 1.0 - 1e-6:
		return 0.0
	return wrapped

## 吸气最大 / 呼气最小的目标球半径。
static func breath_radius(phase: float) -> float:
	var p: float = phase - floor(phase)
	var tri: float = p * 2.0 if p <= 0.5 else (1.0 - p) * 2.0
	return BREATH_MIN_RADIUS + (BREATH_MAX_RADIUS - BREATH_MIN_RADIUS) * tri

## 开始新回合：计时、星星、进度全部归零，静音状态保留。
func start() -> void:
	phase = Phase.PLAYING
	elapsed = 0.0
	lit_stars = 0
	lighted_set = {}
	breath_phase = 0.0
	last_lit_index = -1

## 点亮一颗星；已点亮或越界都忽略。
func light_star(index: int) -> bool:
	if phase != Phase.PLAYING:
		return false
	if index < 0 or index >= TOTAL_STARS:
		return false
	if lighted_set.has(index):
		return false
	lighted_set[index] = true
	lit_stars = lighted_set.size()
	last_lit_index = index
	if lit_stars >= TOTAL_STARS:
		phase = Phase.ENDED
	return true

## 心跳音/粒子只应触发一次，消费后清掉事件。
func consume_last_lit() -> void:
	last_lit_index = -1

func toggle_mute() -> void:
	muted = not muted
