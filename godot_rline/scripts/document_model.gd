extends RefCounted
class_name RlineDocumentModel

const MODES := ["md", "txt", "json", "srt"]
const MODE_NAMES := {
	"md": "MD",
	"txt": "TXT",
	"json": "JSON",
	"srt": "SRT",
}
const SNAP_SECONDS := 0.1
const DEFAULT_BLOCK_DURATION := 2.0

var current_mode := "md"
var active_indices := {}
var pages := {}
var selected_srt_block := 0

func _init() -> void:
	for mode in MODES:
		active_indices[mode] = 0
		pages[mode] = [_make_page(mode, 1)]


func switch_mode(mode: String) -> void:
	if not pages.has(mode):
		return
	current_mode = mode
	selected_srt_block = min(selected_srt_block, max(0, get_srt_blocks().size() - 1))


func current_type_label() -> String:
	return MODE_NAMES.get(current_mode, current_mode.to_upper())


func active_index() -> int:
	return int(active_indices.get(current_mode, 0))


func set_active_index(index: int) -> void:
	var list: Array = pages[current_mode]
	if list.is_empty():
		active_indices[current_mode] = 0
		return
	active_indices[current_mode] = clamp(index, 0, list.size() - 1)
	selected_srt_block = min(selected_srt_block, max(0, get_srt_blocks().size() - 1))


func step_page(delta: int) -> void:
	set_active_index(active_index() + delta)


func page_count() -> int:
	return pages[current_mode].size()


func active_page() -> Dictionary:
	var list: Array = pages[current_mode]
	if list.is_empty():
		var page := _make_page(current_mode, 1)
		list.append(page)
		pages[current_mode] = list
		active_indices[current_mode] = 0
	return list[active_index()]


func create_page() -> Dictionary:
	var list: Array = pages[current_mode]
	var page := _make_page(current_mode, list.size() + 1)
	list.append(page)
	pages[current_mode] = list
	active_indices[current_mode] = list.size() - 1
	selected_srt_block = 0
	return page


func delete_active_page() -> bool:
	var list: Array = pages[current_mode]
	if list.size() <= 1:
		return false
	list.remove_at(active_index())
	pages[current_mode] = list
	active_indices[current_mode] = clamp(active_index(), 0, list.size() - 1)
	selected_srt_block = 0
	return true


func set_title(title: String) -> void:
	active_page()["title"] = title


func get_title() -> String:
	return str(active_page().get("title", current_type_label()))


func get_content() -> String:
	if current_mode == "srt":
		return srt_blocks_to_plain_text(get_srt_blocks())
	return str(active_page().get("content", ""))


func set_content(text: String) -> void:
	if current_mode == "srt":
		plain_text_to_srt_blocks(text)
	else:
		active_page()["content"] = text


func import_text_for_mode(mode: String, path: String, text: String) -> void:
	switch_mode(mode)
	var page := create_page()
	page["title"] = path.get_file()
	if mode == "srt":
		page["blocks"] = parse_srt(text)
		if page["blocks"].is_empty():
			page["blocks"] = [_make_srt_block("", 0.0, DEFAULT_BLOCK_DURATION)]
	else:
		page["content"] = text


func export_text() -> String:
	if current_mode == "srt":
		return export_srt()
	return get_content()


func to_data() -> Dictionary:
	return {
		"version": 1,
		"current_mode": current_mode,
		"active_indices": active_indices,
		"selected_srt_block": selected_srt_block,
		"pages": pages,
	}


func load_data(data: Dictionary) -> void:
	if typeof(data.get("pages", null)) == TYPE_DICTIONARY:
		var incoming_pages: Dictionary = data["pages"]
		for mode in MODES:
			if incoming_pages.has(mode) and typeof(incoming_pages[mode]) == TYPE_ARRAY and not incoming_pages[mode].is_empty():
				pages[mode] = incoming_pages[mode]
	if typeof(data.get("active_indices", null)) == TYPE_DICTIONARY:
		var incoming_indices: Dictionary = data["active_indices"]
		for mode in MODES:
			active_indices[mode] = int(incoming_indices.get(mode, active_indices.get(mode, 0)))
	if typeof(data.get("current_mode", null)) == TYPE_STRING and pages.has(data["current_mode"]):
		current_mode = data["current_mode"]
	selected_srt_block = int(data.get("selected_srt_block", 0))
	var restored_mode := current_mode
	for mode in MODES:
		current_mode = mode
		set_active_index(int(active_indices.get(mode, 0)))
	current_mode = restored_mode


func get_srt_blocks() -> Array:
	if current_mode != "srt":
		return []
	var page := active_page()
	if not page.has("blocks"):
		page["blocks"] = [_make_srt_block("", 0.0, DEFAULT_BLOCK_DURATION)]
	return page["blocks"]


func active_srt_block() -> Dictionary:
	var blocks := get_srt_blocks()
	if blocks.is_empty():
		blocks.append(_make_srt_block("", 0.0, DEFAULT_BLOCK_DURATION))
		active_page()["blocks"] = blocks
	selected_srt_block = clamp(selected_srt_block, 0, blocks.size() - 1)
	return blocks[selected_srt_block]


func select_srt_block(index: int) -> void:
	var blocks := get_srt_blocks()
	if blocks.is_empty():
		selected_srt_block = 0
		return
	selected_srt_block = clamp(index, 0, blocks.size() - 1)


func step_srt_block(delta: int) -> void:
	select_srt_block(selected_srt_block + delta)


func adjust_srt_duration(delta: float) -> void:
	var block := active_srt_block()
	var duration := snap_seconds(float(block.get("duration", DEFAULT_BLOCK_DURATION)) + delta)
	block["duration"] = max(SNAP_SECONDS, duration)
	_reflow_srt_blocks()


func add_srt_block_after_current(text := "") -> void:
	var blocks := get_srt_blocks()
	var current := active_srt_block()
	var start := snap_seconds(float(current.get("start", 0.0)) + float(current.get("duration", DEFAULT_BLOCK_DURATION)))
	blocks.insert(selected_srt_block + 1, _make_srt_block(text, start, DEFAULT_BLOCK_DURATION))
	selected_srt_block += 1
	_reflow_srt_blocks()


func set_active_srt_text(text: String) -> void:
	active_srt_block()["text"] = text


func role_name() -> String:
	return str(active_page().get("role_name", "角色%d" % (active_index() + 1)))


func set_role_name(name: String) -> void:
	active_page()["role_name"] = name


func parse_srt(text: String) -> Array:
	var blocks: Array = []
	var normalized := text.replace("\r\n", "\n").replace("\r", "\n")
	for raw_chunk in normalized.split("\n\n", false):
		var lines := PackedStringArray(raw_chunk.split("\n", false))
		if lines.size() < 2:
			continue
		var time_line_index := 0
		if lines[0].strip_edges().is_valid_int():
			time_line_index = 1
		if time_line_index >= lines.size():
			continue
		var time_line := lines[time_line_index]
		if not time_line.contains("-->"):
			continue
		var parts := time_line.split("-->")
		var start := parse_timecode(parts[0].strip_edges())
		var end := parse_timecode(parts[1].strip_edges())
		var content_lines: Array[String] = []
		for i in range(time_line_index + 1, lines.size()):
			content_lines.append(lines[i])
		blocks.append(_make_srt_block("\n".join(content_lines), start, max(SNAP_SECONDS, end - start)))
	return blocks


func export_srt() -> String:
	var lines: Array[String] = []
	var blocks := get_srt_blocks()
	for i in range(blocks.size()):
		var block: Dictionary = blocks[i]
		var start := float(block.get("start", 0.0))
		var duration := float(block.get("duration", DEFAULT_BLOCK_DURATION))
		lines.append(str(i + 1))
		lines.append("%s --> %s" % [format_timecode(start), format_timecode(start + duration)])
		lines.append(str(block.get("text", "")))
		lines.append("")
	return "\n".join(lines)


func srt_blocks_to_plain_text(blocks: Array) -> String:
	var lines: Array[String] = []
	for block in blocks:
		lines.append(str(block.get("text", "")))
	return "\n".join(lines)


func plain_text_to_srt_blocks(text: String) -> void:
	var blocks := get_srt_blocks()
	var lines := text.split("\n", false)
	if lines.is_empty():
		lines = [""]
	while blocks.size() < lines.size():
		blocks.append(_make_srt_block("", 0.0, DEFAULT_BLOCK_DURATION))
	for i in range(lines.size()):
		blocks[i]["text"] = lines[i]
	while blocks.size() > lines.size():
		blocks.pop_back()
	_reflow_srt_blocks()


func parse_timecode(value: String) -> float:
	var cleaned := value.replace(",", ".")
	var pieces := cleaned.split(":")
	if pieces.size() != 3:
		return 0.0
	var seconds := float(pieces[2])
	return int(pieces[0]) * 3600.0 + int(pieces[1]) * 60.0 + seconds


func format_timecode(seconds: float) -> String:
	var snapped := snap_seconds(max(0.0, seconds))
	var hours := int(snapped / 3600.0)
	var minutes := int(fmod(snapped, 3600.0) / 60.0)
	var secs := int(fmod(snapped, 60.0))
	var millis := int(round((snapped - floor(snapped)) * 1000.0))
	if millis >= 1000:
		secs += 1
		millis = 0
	return "%02d:%02d:%02d,%03d" % [hours, minutes, secs, millis]


func snap_seconds(seconds: float) -> float:
	return round(seconds / SNAP_SECONDS) * SNAP_SECONDS


func _reflow_srt_blocks() -> void:
	var cursor := 0.0
	for block in get_srt_blocks():
		block["start"] = snap_seconds(cursor)
		block["duration"] = max(SNAP_SECONDS, snap_seconds(float(block.get("duration", DEFAULT_BLOCK_DURATION))))
		cursor += float(block["duration"])


func _make_page(mode: String, index: int) -> Dictionary:
	if mode == "srt":
		return {
			"title": "角色%d" % index,
			"role_name": "角色%d" % index,
			"blocks": [_make_srt_block("", 0.0, DEFAULT_BLOCK_DURATION)],
		}
	var starter := ""
	if mode == "md":
		starter = "# 余白\n\n一个为安静书写而生的编辑器。"
	elif mode == "json":
		starter = "{\n\t\"title\": \"R!line\",\n\t\"outline\": []\n}"
	return {
		"title": MODE_NAMES.get(mode, mode.to_upper()),
		"content": starter,
	}


func _make_srt_block(text: String, start: float, duration: float) -> Dictionary:
	return {
		"text": text,
		"start": snap_seconds(start),
		"duration": max(SNAP_SECONDS, snap_seconds(duration)),
	}
