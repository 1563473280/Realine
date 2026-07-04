extends Control
class_name RlineAudioHalo

const CREAM := Color("#F7F2E7")
const HALO_CYAN := Color("#25D6D2")
const BIANCHI_BLUE := Color("#33D6F2")
const GRAPHITE := Color("#2C3034")

var segments: Array[float] = []
var head := 0.0
var level := 0.0
var writing_energy := 0.0
var sequence_active := false

func _ready() -> void:
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	for _i in range(96):
		segments.append(0.0)
	set_process(true)


func pulse(strength := 0.72) -> void:
	writing_energy = max(writing_energy, clamp(strength, 0.0, 1.0))
	sequence_active = true


func set_audio_level(value: float) -> void:
	level = clamp(value, 0.0, 1.0)
	if level > 0.03:
		sequence_active = true


func _process(delta: float) -> void:
	var input_value: float = max(level, writing_energy)
	writing_energy = move_toward(writing_energy, 0.0, delta * 0.8)
	level = move_toward(level, 0.0, delta * 1.2)
	if sequence_active:
		head = fmod(head + delta * (0.18 + input_value * 0.42), 1.0)
		var index: int = int(round(head * float(segments.size() - 1)))
		segments[index] = max(segments[index], input_value)
	for i in range(segments.size()):
		segments[i] = move_toward(segments[i], 0.0, delta * 0.95)
	if input_value < 0.01 and _max_segment() < 0.01:
		sequence_active = false
	queue_redraw()


func _draw() -> void:
	if size.x < 80.0 or size.y < 80.0:
		return
	var center: Vector2 = size * 0.5
	var radius_x: float = min(size.x * 0.34, 360.0)
	var radius_y: float = min(size.y * 0.18, 130.0)
	var start_marker_x: float = center.x - radius_x
	var marker_top: float = center.y - radius_y - 26.0
	var marker_bottom: float = center.y + radius_y + 26.0
	draw_line(Vector2(start_marker_x, marker_top), Vector2(start_marker_x, marker_bottom), Color(HALO_CYAN, 0.18), 1.0)
	for i in range(segments.size()):
		var t: float = float(i) / float(segments.size() - 1)
		var angle: float = TAU * t + PI
		var wave: float = segments[i]
		var depth: float = 0.28 + 0.72 * (1.0 - abs(sin(angle)))
		var glow: float = clamp(wave * depth, 0.0, 1.0)
		var point: Vector2 = center + Vector2(cos(angle) * radius_x, sin(angle) * radius_y)
		var bar_height: float = 6.0 + glow * 42.0
		var color: Color = HALO_CYAN.lerp(BIANCHI_BLUE, glow * 0.55)
		color.a = 0.045 + glow * 0.34
		draw_line(point + Vector2(0, -bar_height * 0.5), point + Vector2(0, bar_height * 0.5), color, 1.0 + glow * 2.0)
	var guide := Color(GRAPHITE, 0.035)
	draw_arc(center, radius_x, PI, TAU + PI, 96, guide, 1.0, true)


func _max_segment() -> float:
	var value := 0.0
	for segment in segments:
		value = max(value, segment)
	return value
