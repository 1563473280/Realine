extends Control

const RlineDocumentModel := preload("res://scripts/document_model.gd")
const RlineAudioHalo := preload("res://scripts/audio_halo.gd")

const CREAM := Color("#F7F2E7")
const CREAM_SOFT := Color("#FFFCF6")
const GRAPHITE := Color("#2C3034")
const GRAPHITE_SOFT := Color("#5A6065")
const SILVER := Color("#878D92")
const HALO_CYAN := Color("#25D6D2")
const BIANCHI_BLUE := Color("#33D6F2")
const FLOW_BLUE := Color("#4A7DFF")
const WARM_AMBER := Color("#D99A2B")

var model: RlineDocumentModel
var editor: TextEdit
var preview: RichTextLabel
var ask_log: RichTextLabel
var ask_input: TextEdit
var endpoint_edit: LineEdit
var model_edit: LineEdit
var api_key_edit: LineEdit
var ask_request: HTTPRequest
var background_rect: ColorRect
var audio_udp := PacketPeerUDP.new()
var audio_bridge_pid := -1
var srt_list: ItemList
var srt_timeline: Control
var title_edit: LineEdit
var status_label: Label
var mode_badge: Label
var page_rail: VBoxContainer
var content_split: HSplitContainer
var right_stack: VBoxContainer
var halo: RlineAudioHalo
var open_dialog: FileDialog
var save_dialog: FileDialog
var export_dialog: FileDialog
var confirm_delete: ConfirmationDialog
var autosave_timer: Timer
var active_view := "split"
var right_view := "preview"
var left_view := "write"
var dark_mode := false
var last_srt_adjust_msec := 0
var last_srt_adjust_dir := 0

func _ready() -> void:
	model = RlineDocumentModel.new()
	_load_autosave()
	_build_ui()
	_start_audio_bridge()
	_refresh_all()
	set_process(true)


func _process(_delta: float) -> void:
	_poll_audio_bridge()


func _exit_tree() -> void:
	if audio_bridge_pid > 0:
		OS.kill(audio_bridge_pid)


func _build_ui() -> void:
	background_rect = ColorRect.new()
	background_rect.set_anchors_preset(Control.PRESET_FULL_RECT)
	background_rect.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(background_rect)

	var root := VBoxContainer.new()
	root.name = "RlineRoot"
	root.set_anchors_preset(Control.PRESET_FULL_RECT)
	add_child(root)

	var top_bar := HBoxContainer.new()
	top_bar.custom_minimum_size = Vector2(0, 58)
	top_bar.add_theme_constant_override("separation", 8)
	root.add_child(top_bar)

	var logo := TextureRect.new()
	logo.texture = load("res://assets/brand/rline-icon-256.png")
	logo.custom_minimum_size = Vector2(36, 36)
	logo.expand_mode = TextureRect.EXPAND_FIT_WIDTH_PROPORTIONAL
	logo.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	top_bar.add_child(logo)

	var brand := Label.new()
	brand.text = "R!line"
	brand.add_theme_font_size_override("font_size", 25)
	top_bar.add_child(brand)

	mode_badge = Label.new()
	mode_badge.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	mode_badge.custom_minimum_size = Vector2(56, 30)
	top_bar.add_child(mode_badge)

	title_edit = LineEdit.new()
	title_edit.custom_minimum_size = Vector2(280, 34)
	title_edit.size_flags_horizontal = Control.SIZE_SHRINK_BEGIN
	_style_line_edit(title_edit)
	title_edit.text_changed.connect(func(value: String) -> void:
		model.set_title(value)
		_schedule_autosave()
		_set_status("标题已更新")
	)
	top_bar.add_child(title_edit)

	for data in [["写", "write"], ["分栏", "split"], ["览", "preview"], ["问", "ask"]]:
		var view_name: String = str(data[1])
		var button := Button.new()
		button.text = str(data[0])
		button.custom_minimum_size = Vector2(48, 34)
		_style_button(button)
		button.pressed.connect(func() -> void:
			active_view = view_name
			_apply_view()
		)
		top_bar.add_child(button)

	for data in [["侧览", "preview"], ["侧问", "ask"]]:
		var side_view: String = str(data[1])
		var side_button := Button.new()
		side_button.text = str(data[0])
		side_button.custom_minimum_size = Vector2(52, 34)
		_style_button(side_button)
		side_button.pressed.connect(func() -> void:
			active_view = "split"
			right_view = side_view
			_apply_view()
		)
		top_bar.add_child(side_button)

	var open_button := Button.new()
	open_button.text = "打开"
	_style_button(open_button)
	open_button.pressed.connect(_show_open_dialog)
	top_bar.add_child(open_button)

	var save_button := Button.new()
	save_button.text = "保存"
	_style_button(save_button)
	save_button.pressed.connect(_show_save_dialog)
	top_bar.add_child(save_button)

	var export_button := Button.new()
	export_button.text = "导出"
	_style_button(export_button)
	export_button.pressed.connect(_show_export_dialog)
	top_bar.add_child(export_button)

	var theme_button := Button.new()
	theme_button.text = "月"
	_style_button(theme_button)
	theme_button.pressed.connect(_toggle_theme)
	top_bar.add_child(theme_button)

	var body := HBoxContainer.new()
	body.size_flags_vertical = Control.SIZE_EXPAND_FILL
	root.add_child(body)

	page_rail = VBoxContainer.new()
	page_rail.custom_minimum_size = Vector2(58, 0)
	page_rail.add_theme_constant_override("separation", 8)
	body.add_child(page_rail)

	content_split = HSplitContainer.new()
	content_split.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	content_split.size_flags_vertical = Control.SIZE_EXPAND_FILL
	body.add_child(content_split)

	var left_stage := Control.new()
	left_stage.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	left_stage.size_flags_vertical = Control.SIZE_EXPAND_FILL
	content_split.add_child(left_stage)

	halo = RlineAudioHalo.new()
	halo.set_anchors_preset(Control.PRESET_FULL_RECT)
	left_stage.add_child(halo)

	editor = TextEdit.new()
	editor.set_anchors_preset(Control.PRESET_FULL_RECT)
	editor.scroll_fit_content_height = false
	editor.caret_blink = true
	editor.add_theme_font_size_override("font_size", 24)
	editor.add_theme_constant_override("line_spacing", 8)
	editor.text_changed.connect(_on_editor_changed)
	left_stage.add_child(editor)

	right_stack = VBoxContainer.new()
	right_stack.custom_minimum_size = Vector2(440, 0)
	right_stack.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	right_stack.size_flags_vertical = Control.SIZE_EXPAND_FILL
	content_split.add_child(right_stack)

	preview = RichTextLabel.new()
	preview.bbcode_enabled = true
	preview.fit_content = false
	preview.scroll_following = false
	preview.size_flags_vertical = Control.SIZE_EXPAND_FILL
	preview.add_theme_font_size_override("normal_font_size", 22)
	right_stack.add_child(preview)

	srt_list = ItemList.new()
	srt_list.size_flags_vertical = Control.SIZE_EXPAND_FILL
	srt_list.item_selected.connect(func(index: int) -> void:
		model.select_srt_block(index)
		_refresh_srt()
		_focus_editor_to_srt_block()
	)
	right_stack.add_child(srt_list)

	srt_timeline = Control.new()
	srt_timeline.custom_minimum_size = Vector2(0, 86)
	srt_timeline.mouse_filter = Control.MOUSE_FILTER_STOP
	srt_timeline.draw.connect(_draw_srt_timeline)
	srt_timeline.gui_input.connect(_on_srt_timeline_input)
	right_stack.add_child(srt_timeline)

	var ask_box := VBoxContainer.new()
	ask_box.name = "AskPanel"
	ask_box.size_flags_vertical = Control.SIZE_EXPAND_FILL
	right_stack.add_child(ask_box)

	endpoint_edit = LineEdit.new()
	endpoint_edit.placeholder_text = "OpenAI-compatible endpoint"
	endpoint_edit.text = "https://www.thinkai.tv/v1"
	_style_line_edit(endpoint_edit)
	ask_box.add_child(endpoint_edit)

	var ask_config_row := HBoxContainer.new()
	ask_box.add_child(ask_config_row)

	model_edit = LineEdit.new()
	model_edit.placeholder_text = "model"
	model_edit.text = "gpt-5.5"
	model_edit.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	_style_line_edit(model_edit)
	ask_config_row.add_child(model_edit)

	api_key_edit = LineEdit.new()
	api_key_edit.placeholder_text = "API Key"
	api_key_edit.secret = true
	api_key_edit.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	_style_line_edit(api_key_edit)
	ask_config_row.add_child(api_key_edit)

	ask_log = RichTextLabel.new()
	ask_log.bbcode_enabled = true
	ask_log.size_flags_vertical = Control.SIZE_EXPAND_FILL
	ask_log.text = "AI Margin\n\n当前页内容会作为上下文。"
	ask_box.add_child(ask_log)

	ask_input = TextEdit.new()
	ask_input.custom_minimum_size = Vector2(0, 112)
	ask_input.placeholder_text = "询问当前页面、结构或下一步修改建议..."
	ask_box.add_child(ask_input)

	var ask_button := Button.new()
	ask_button.text = "询问"
	_style_button(ask_button)
	ask_button.pressed.connect(_ask_current_page)
	ask_box.add_child(ask_button)

	ask_request = HTTPRequest.new()
	ask_request.timeout = 45.0
	ask_request.request_completed.connect(_on_ask_request_completed)
	add_child(ask_request)

	var bottom := HBoxContainer.new()
	bottom.custom_minimum_size = Vector2(0, 28)
	root.add_child(bottom)
	status_label = Label.new()
	status_label.text = "本地就绪"
	status_label.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	bottom.add_child(status_label)

	open_dialog = FileDialog.new()
	open_dialog.file_mode = FileDialog.FILE_MODE_OPEN_FILE
	open_dialog.access = FileDialog.ACCESS_FILESYSTEM
	open_dialog.filters = PackedStringArray(["*.md, *.markdown, *.txt, *.json, *.srt ; R!line documents"])
	open_dialog.file_selected.connect(_open_file)
	add_child(open_dialog)

	save_dialog = FileDialog.new()
	save_dialog.file_mode = FileDialog.FILE_MODE_SAVE_FILE
	save_dialog.access = FileDialog.ACCESS_FILESYSTEM
	save_dialog.file_selected.connect(_save_file)
	add_child(save_dialog)

	export_dialog = FileDialog.new()
	export_dialog.file_mode = FileDialog.FILE_MODE_SAVE_FILE
	export_dialog.access = FileDialog.ACCESS_FILESYSTEM
	export_dialog.file_selected.connect(_export_file)
	add_child(export_dialog)

	confirm_delete = ConfirmationDialog.new()
	confirm_delete.title = "删除页面"
	confirm_delete.dialog_text = "确认删除当前页面？这个动作不会影响其他文档类型。"
	confirm_delete.confirmed.connect(func() -> void:
		if model.delete_active_page():
			_schedule_autosave()
			_refresh_all()
			_set_status("页面已删除")
		else:
			_set_status("至少保留一个页面")
	)
	add_child(confirm_delete)

	autosave_timer = Timer.new()
	autosave_timer.one_shot = true
	autosave_timer.wait_time = 1.2
	autosave_timer.timeout.connect(_autosave_all)
	add_child(autosave_timer)


func _refresh_all() -> void:
	mode_badge.text = model.current_type_label()
	title_edit.text = model.get_title()
	editor.text = model.get_content()
	_refresh_page_rail()
	_refresh_preview()
	_refresh_srt()
	_apply_theme()
	_apply_view()


func _refresh_page_rail() -> void:
	for child in page_rail.get_children():
		child.queue_free()
	for i in range(model.page_count()):
		var button := Button.new()
		button.text = str(i + 1)
		button.custom_minimum_size = Vector2(42, 42)
		button.toggle_mode = true
		button.button_pressed = i == model.active_index()
		_style_button(button, i == model.active_index())
		button.pressed.connect(func(index := i) -> void:
			model.set_active_index(index)
			_refresh_all()
		)
		page_rail.add_child(button)
	var add_button := Button.new()
	add_button.text = "+"
	add_button.custom_minimum_size = Vector2(42, 42)
	_style_button(add_button)
	add_button.pressed.connect(func() -> void:
		model.create_page()
		_schedule_autosave()
		_refresh_all()
		_set_status("已创建新页面")
	)
	page_rail.add_child(add_button)


func _refresh_preview() -> void:
	if model.current_mode == "json":
		preview.text = _json_to_bbcode(model.get_content())
	elif model.current_mode == "md":
		preview.text = _markdown_to_bbcode(model.get_content())
	elif model.current_mode == "srt":
		preview.text = _srt_to_bbcode()
	else:
		preview.text = "[font_size=22]%s[/font_size]" % _escape_bbcode(model.get_content())


func _refresh_srt() -> void:
	var is_srt := model.current_mode == "srt"
	srt_list.visible = is_srt and right_view != "ask"
	srt_timeline.visible = is_srt and right_view != "ask"
	if not is_srt:
		return
	srt_list.clear()
	var blocks := model.get_srt_blocks()
	for i in range(blocks.size()):
		var block: Dictionary = blocks[i]
		var label := "%s  %s\n%s" % [
			model.format_timecode(float(block.get("start", 0.0))),
			model.format_timecode(float(block.get("start", 0.0)) + float(block.get("duration", 0.0))),
			str(block.get("text", "")).left(60),
		]
		srt_list.add_item(label)
		if i == model.selected_srt_block:
			srt_list.select(i)
	srt_timeline.queue_redraw()


func _apply_view() -> void:
	left_view = "write"
	if active_view == "write":
		right_stack.visible = false
		editor.visible = true
	elif active_view == "preview":
		right_stack.visible = true
		editor.visible = false
		right_view = "preview"
	elif active_view == "ask":
		right_stack.visible = true
		editor.visible = false
		right_view = "ask"
	else:
		right_stack.visible = true
		editor.visible = true
		if right_view != "ask":
			right_view = "preview"
	for child in right_stack.get_children():
		child.visible = false
	if right_view == "ask":
		right_stack.get_node("AskPanel").visible = true
	else:
		preview.visible = true
		if model.current_mode == "srt":
			srt_list.visible = true
			srt_timeline.visible = true


func _apply_theme() -> void:
	_apply_theme_to_node(self)
	var bg := Color("#1F2225") if dark_mode else CREAM
	var fg := Color("#EEF4F4") if dark_mode else GRAPHITE
	var panel := Color("#292D30") if dark_mode else CREAM_SOFT
	if background_rect != null:
		background_rect.color = bg
	var style := StyleBoxFlat.new()
	style.bg_color = bg
	add_theme_stylebox_override("panel", style)
	_set_text_colors(editor, fg, panel)
	preview.add_theme_color_override("default_color", fg)
	status_label.add_theme_color_override("font_color", SILVER)


func _apply_theme_to_node(node: Node) -> void:
	if node is Control:
		var control := node as Control
		control.add_theme_color_override("font_color", Color("#EEF4F4") if dark_mode else GRAPHITE)
	for child in node.get_children():
		_apply_theme_to_node(child)


func _style_button(button: Button, active := false) -> void:
	button.flat = false
	button.add_theme_font_size_override("font_size", 17)
	button.add_theme_color_override("font_color", BIANCHI_BLUE if active else GRAPHITE_SOFT)
	button.add_theme_color_override("font_hover_color", GRAPHITE)
	button.add_theme_color_override("font_pressed_color", BIANCHI_BLUE)
	var normal := StyleBoxFlat.new()
	normal.bg_color = Color(BIANCHI_BLUE, 0.16) if active else Color(SILVER, 0.10)
	normal.corner_radius_top_left = 6
	normal.corner_radius_top_right = 6
	normal.corner_radius_bottom_left = 6
	normal.corner_radius_bottom_right = 6
	var hover := normal.duplicate()
	hover.bg_color = Color(HALO_CYAN, 0.12)
	var pressed := normal.duplicate()
	pressed.bg_color = Color(BIANCHI_BLUE, 0.20)
	button.add_theme_stylebox_override("normal", normal)
	button.add_theme_stylebox_override("hover", hover)
	button.add_theme_stylebox_override("pressed", pressed)
	button.add_theme_stylebox_override("focus", pressed)


func _style_line_edit(line_edit: LineEdit) -> void:
	line_edit.add_theme_font_size_override("font_size", 18)
	line_edit.add_theme_color_override("font_color", GRAPHITE)
	line_edit.add_theme_color_override("caret_color", BIANCHI_BLUE)
	line_edit.add_theme_color_override("selection_color", Color(FLOW_BLUE, 0.22))
	var normal := StyleBoxFlat.new()
	normal.bg_color = Color(SILVER, 0.10)
	normal.corner_radius_top_left = 6
	normal.corner_radius_top_right = 6
	normal.corner_radius_bottom_left = 6
	normal.corner_radius_bottom_right = 6
	normal.content_margin_left = 12
	normal.content_margin_right = 12
	line_edit.add_theme_stylebox_override("normal", normal)
	line_edit.add_theme_stylebox_override("focus", normal)


func _set_text_colors(text_edit: TextEdit, fg: Color, bg: Color) -> void:
	text_edit.add_theme_color_override("font_color", fg)
	text_edit.add_theme_color_override("caret_color", BIANCHI_BLUE)
	text_edit.add_theme_color_override("selection_color", Color(FLOW_BLUE, 0.24))
	var normal := StyleBoxFlat.new()
	normal.bg_color = Color(bg, 0.76)
	normal.border_width_left = 0
	normal.border_width_top = 0
	normal.border_width_right = 0
	normal.border_width_bottom = 0
	text_edit.add_theme_stylebox_override("normal", normal)
	text_edit.add_theme_stylebox_override("focus", normal)


func _start_audio_bridge() -> void:
	if DisplayServer.get_name() == "headless":
		return
	var bind_error := audio_udp.bind(49051, "127.0.0.1")
	if bind_error != OK:
		_set_status("音频桥接端口不可用：%s" % bind_error)
		return
	var helper_path := _find_audio_bridge_exe()
	if not helper_path.is_empty():
		audio_bridge_pid = OS.create_process(helper_path, ["--port", "49051"], false)
	else:
		var script_path := ProjectSettings.globalize_path("res://tools/audio_loopback_bridge.py")
		audio_bridge_pid = OS.create_process("python", [script_path, "--port", "49051"], false)
	if audio_bridge_pid <= 0:
		_set_status("音频桥接未启动")
	else:
		_set_status("音频桥接已启动")


func _poll_audio_bridge() -> void:
	while audio_udp.get_available_packet_count() > 0:
		var packet := audio_udp.get_packet()
		var text := packet.get_string_from_utf8().strip_edges()
		if text.is_valid_float():
			halo.set_audio_level(float(text))


func _find_audio_bridge_exe() -> String:
	var executable_dir := OS.get_executable_path().get_base_dir()
	var exported_onedir_helper := executable_dir.path_join("audio_bridge").path_join("rline_audio_bridge.exe")
	if FileAccess.file_exists(exported_onedir_helper):
		return exported_onedir_helper
	var exported_helper := executable_dir.path_join("rline_audio_bridge.exe")
	if FileAccess.file_exists(exported_helper):
		return exported_helper
	var project_onedir_helper := ProjectSettings.globalize_path("res://bin_audio_bridge/rline_audio_bridge/rline_audio_bridge.exe")
	if FileAccess.file_exists(project_onedir_helper):
		return project_onedir_helper
	var project_helper := ProjectSettings.globalize_path("res://bin/rline_audio_bridge.exe")
	if FileAccess.file_exists(project_helper):
		return project_helper
	return ""


func _on_editor_changed() -> void:
	model.set_content(editor.text)
	halo.pulse(0.74)
	_refresh_preview()
	_refresh_srt()
	_schedule_autosave()
	_set_status("本地修改中")


func _unhandled_key_input(event: InputEvent) -> void:
	if not (event is InputEventKey):
		return
	var key := event as InputEventKey
	if not key.pressed or key.echo:
		return
	if key.ctrl_pressed:
		if key.keycode >= KEY_1 and key.keycode <= KEY_4:
			var modes := ["md", "json", "txt", "srt"]
			model.switch_mode(modes[key.keycode - KEY_1])
			_refresh_all()
			get_viewport().set_input_as_handled()
			return
		if key.keycode == KEY_UP:
			model.step_page(-1)
			_refresh_all()
			get_viewport().set_input_as_handled()
			return
		if key.keycode == KEY_DOWN:
			model.step_page(1)
			_refresh_all()
			get_viewport().set_input_as_handled()
			return
		if key.keycode == KEY_ENTER:
			model.create_page()
			_schedule_autosave()
			_refresh_all()
			get_viewport().set_input_as_handled()
			return
		if key.keycode == KEY_S:
			_show_save_dialog()
			get_viewport().set_input_as_handled()
			return
		if key.keycode == KEY_DELETE:
			confirm_delete.popup_centered()
			get_viewport().set_input_as_handled()
			return
	if model.current_mode == "srt":
		if key.keycode == KEY_UP:
			model.step_srt_block(-1)
			_refresh_srt()
			get_viewport().set_input_as_handled()
			return
		if key.keycode == KEY_DOWN:
			model.step_srt_block(1)
			_refresh_srt()
			get_viewport().set_input_as_handled()
			return
		if key.keycode == KEY_LEFT or key.keycode == KEY_RIGHT:
			var dir := -1 if key.keycode == KEY_LEFT else 1
			var now := Time.get_ticks_msec()
			var delta := 1.0 if last_srt_adjust_dir == dir and now - last_srt_adjust_msec < 320 else 0.1
			last_srt_adjust_msec = now
			last_srt_adjust_dir = dir
			model.adjust_srt_duration(float(dir) * delta)
			_refresh_srt()
			_refresh_preview()
			_set_status("SRT block %s0.1s 吸附" % ("+" if dir > 0 else "-"))
			get_viewport().set_input_as_handled()
			return


func _draw_srt_timeline() -> void:
	if model.current_mode != "srt":
		return
	var size := srt_timeline.size
	var blocks := model.get_srt_blocks()
	if blocks.is_empty():
		return
	var total: float = 0.1
	for block in blocks:
		total = max(total, float(block.get("start", 0.0)) + float(block.get("duration", 0.0)))
	var y := size.y * 0.52
	srt_timeline.draw_line(Vector2(12, y), Vector2(size.x - 12, y), Color(SILVER, 0.32), 1.0)
	for i in range(blocks.size()):
		var block: Dictionary = blocks[i]
		var x0: float = lerp(12.0, size.x - 12.0, float(block.get("start", 0.0)) / total)
		var x1: float = lerp(12.0, size.x - 12.0, (float(block.get("start", 0.0)) + float(block.get("duration", 0.0))) / total)
		var color := BIANCHI_BLUE if i == model.selected_srt_block else HALO_CYAN
		srt_timeline.draw_line(Vector2(x0, y), Vector2(x1, y), Color(color, 0.78 if i == model.selected_srt_block else 0.38), 6.0)
		srt_timeline.draw_circle(Vector2(x0, y), 3.0, color)


func _on_srt_timeline_input(event: InputEvent) -> void:
	if model.current_mode != "srt":
		return
	if event is InputEventMouseButton:
		var mouse_button := event as InputEventMouseButton
		if mouse_button.button_index == MOUSE_BUTTON_LEFT and mouse_button.pressed:
			_select_srt_block_at_x(mouse_button.position.x)
	if event is InputEventMouseMotion:
		var motion := event as InputEventMouseMotion
		if motion.button_mask & MOUSE_BUTTON_MASK_LEFT:
			_select_srt_block_at_x(motion.position.x)


func _select_srt_block_at_x(x: float) -> void:
	var blocks := model.get_srt_blocks()
	if blocks.is_empty():
		return
	var total := 0.1
	for block in blocks:
		total = max(total, float(block.get("start", 0.0)) + float(block.get("duration", 0.0)))
	var width: float = max(1.0, srt_timeline.size.x - 24.0)
	var t: float = clamp((x - 12.0) / width, 0.0, 1.0)
	var seconds: float = t * total
	var nearest: int = 0
	var nearest_distance: float = INF
	for i in range(blocks.size()):
		var block: Dictionary = blocks[i]
		var start: float = float(block.get("start", 0.0))
		var end: float = start + float(block.get("duration", 0.0))
		var distance: float = 0.0 if seconds >= start and seconds <= end else min(abs(seconds - start), abs(seconds - end))
		if distance < nearest_distance:
			nearest = i
			nearest_distance = distance
	model.select_srt_block(nearest)
	_refresh_srt()
	_refresh_preview()


func _show_open_dialog() -> void:
	open_dialog.popup_centered_ratio(0.72)


func _show_save_dialog() -> void:
	save_dialog.current_file = "%s.%s" % [model.get_title(), model.current_mode]
	save_dialog.popup_centered_ratio(0.72)


func _show_export_dialog() -> void:
	export_dialog.current_file = "%s.%s" % [model.get_title(), "html" if model.current_mode == "md" else model.current_mode]
	export_dialog.popup_centered_ratio(0.72)


func _open_file(path: String) -> void:
	var file := FileAccess.open(path, FileAccess.READ)
	if file == null:
		_set_status("打开失败：%s" % FileAccess.get_open_error())
		return
	var text := file.get_as_text()
	var ext := path.get_extension().to_lower()
	var mode := "md"
	if ext == "txt":
		mode = "txt"
	elif ext == "json":
		mode = "json"
	elif ext == "srt":
		mode = "srt"
	model.import_text_for_mode(mode, path, text)
	_schedule_autosave()
	_refresh_all()
	_set_status("已打开 %s" % path.get_file())


func _save_file(path: String) -> void:
	_write_text(path, model.export_text(), "已保存")


func _export_file(path: String) -> void:
	var ext := path.get_extension().to_lower()
	var text := model.export_text()
	if model.current_mode == "md" and ext == "html":
		text = _markdown_to_html(model.get_content())
	_write_text(path, text, "已导出")


func _write_text(path: String, text: String, label: String) -> void:
	var file := FileAccess.open(path, FileAccess.WRITE)
	if file == null:
		_set_status("%s失败：%s" % [label, FileAccess.get_open_error()])
		return
	file.store_string(text)
	_schedule_autosave()
	_set_status("%s %s" % [label, path.get_file()])


func _schedule_autosave() -> void:
	if autosave_timer == null:
		return
	autosave_timer.start()


func _autosave_all() -> void:
	var file := FileAccess.open("user://rline_autosave.json", FileAccess.WRITE)
	if file == null:
		_set_status("自动保存失败：%s" % FileAccess.get_open_error())
		return
	file.store_string(JSON.stringify(model.to_data(), "\t"))
	_set_status("本地自动保存")


func _load_autosave() -> void:
	var path := "user://rline_autosave.json"
	if not FileAccess.file_exists(path):
		return
	var file := FileAccess.open(path, FileAccess.READ)
	if file == null:
		return
	var parsed = JSON.parse_string(file.get_as_text())
	if typeof(parsed) == TYPE_DICTIONARY:
		model.load_data(parsed)


func _toggle_theme() -> void:
	dark_mode = not dark_mode
	_apply_theme()
	_set_status("已切换夜间模式" if dark_mode else "已切换白天模式")


func _ask_current_page() -> void:
	var question := ask_input.text.strip_edges()
	if question.is_empty():
		question = "请直接阅读当前页，给出最值得保留的一点和最多三条可执行修改建议。"
	var context := model.export_text().left(2400)
	var api_key := api_key_edit.text.strip_edges()
	if api_key.is_empty():
		ask_log.text = "[b]AI Margin[/b]\n\n[color=#D99A2B]需要先填写 API Key。[/color]\n\n[b]当前页上下文已读取[/b]\n%s" % _escape_bbcode(context)
		_set_status("AI 请求缺少 API Key")
		return
	var payload := {
		"model": model_edit.text.strip_edges(),
		"messages": [
			{"role": "system", "content": "你是 R!line 的写作边栏。直接阅读用户当前页内容，给出克制、具体、可执行的写作建议。不要重写全文。"},
			{"role": "user", "content": "当前文档类型：%s\n当前页内容：\n%s\n\n用户问题：%s" % [model.current_type_label(), context, question]},
		],
		"temperature": 0.5,
	}
	var headers := PackedStringArray([
		"Content-Type: application/json",
		"Authorization: Bearer %s" % api_key,
	])
	ask_log.text = "[b]AI Margin[/b]\n\n[color=#878D92]正在读取当前页并请求建议...[/color]"
	var err := ask_request.request(_chat_url(endpoint_edit.text), headers, HTTPClient.METHOD_POST, JSON.stringify(payload))
	if err != OK:
		ask_log.text = "[b]AI Margin[/b]\n\n[color=#D99A2B]请求发起失败：%s[/color]" % str(err)
		_set_status("AI 请求未发出")
		return
	ask_input.text = ""
	halo.pulse(0.92)
	_set_status("AI 正在阅读当前页")


func _on_ask_request_completed(result: int, response_code: int, _headers: PackedStringArray, body: PackedByteArray) -> void:
	var raw := body.get_string_from_utf8()
	if result != HTTPRequest.RESULT_SUCCESS or response_code < 200 or response_code >= 300:
		ask_log.text = "[b]AI Margin[/b]\n\n[color=#D99A2B]请求失败：result=%s, HTTP=%s[/color]\n\n%s" % [
			str(result),
			str(response_code),
			_escape_bbcode(raw.left(1200)),
		]
		_set_status("AI 请求失败")
		return
	var parsed = JSON.parse_string(raw)
	if parsed == null:
		ask_log.text = "[b]AI Margin[/b]\n\n[color=#D99A2B]响应不是 JSON。[/color]\n\n%s" % _escape_bbcode(raw.left(1800))
		_set_status("AI 响应无法解析")
		return
	ask_log.text = "[b]AI Margin[/b]\n\n%s" % _escape_bbcode(_extract_ai_text(parsed))
	halo.pulse(0.64)
	_set_status("AI 建议已返回")


func _chat_url(base: String) -> String:
	var url := base.strip_edges().trim_suffix("/")
	if url.ends_with("/chat/completions") or url.ends_with("/responses"):
		return url
	return url + "/chat/completions"


func _extract_ai_text(parsed: Variant) -> String:
	if typeof(parsed) != TYPE_DICTIONARY:
		return str(parsed)
	var data: Dictionary = parsed
	if data.has("choices"):
		var choices: Array = data.get("choices", [])
		if not choices.is_empty() and typeof(choices[0]) == TYPE_DICTIONARY:
			var first: Dictionary = choices[0]
			if typeof(first.get("message", null)) == TYPE_DICTIONARY:
				return str(first["message"].get("content", ""))
			if first.has("text"):
				return str(first["text"])
	if data.has("output_text"):
		return str(data["output_text"])
	if data.has("error"):
		return "错误：" + str(data["error"])
	return JSON.stringify(data, "\t")


func _focus_editor_to_srt_block() -> void:
	editor.grab_focus()


func _set_status(text: String) -> void:
	status_label.text = "• " + text


func _markdown_to_bbcode(text: String) -> String:
	var lines := text.split("\n")
	var out: Array[String] = []
	for line in lines:
		if line.begins_with("### "):
			out.append("[font_size=24][b]%s[/b][/font_size]" % _escape_bbcode(line.substr(4)))
		elif line.begins_with("## "):
			out.append("[font_size=30][b]%s[/b][/font_size]" % _escape_bbcode(line.substr(3)))
		elif line.begins_with("# "):
			out.append("[font_size=38][b]%s[/b][/font_size]" % _escape_bbcode(line.substr(2)))
		elif line.begins_with("> "):
			out.append("[color=#5A6065][i]%s[/i][/color]" % _escape_bbcode(line.substr(2)))
		else:
			out.append(_escape_bbcode(line))
	return "\n".join(out)


func _json_to_bbcode(text: String) -> String:
	var parsed = JSON.parse_string(text)
	if parsed == null:
		return "[color=#D99A2B]JSON 尚未闭合或存在语法问题[/color]\n\n%s" % _escape_bbcode(text)
	var pretty := JSON.stringify(parsed, "\t")
	var out := _escape_bbcode(pretty)
	out = out.replace("\\t", "    ")
	out = out.replace("\"", "[color=#5A6065]\"[/color]")
	return out


func _srt_to_bbcode() -> String:
	var out: Array[String] = []
	out.append("[b]%s[/b]\n" % _escape_bbcode(model.role_name()))
	var blocks := model.get_srt_blocks()
	for i in range(blocks.size()):
		var block: Dictionary = blocks[i]
		var color := "#33D6F2" if i == model.selected_srt_block else "#878D92"
		out.append("[color=%s]%s → %s[/color]\n%s\n" % [
			color,
			model.format_timecode(float(block.get("start", 0.0))),
			model.format_timecode(float(block.get("start", 0.0)) + float(block.get("duration", 0.0))),
			_escape_bbcode(str(block.get("text", ""))),
		])
	return "\n".join(out)


func _markdown_to_html(text: String) -> String:
	var lines := text.split("\n")
	var body: Array[String] = []
	for line in lines:
		if line.begins_with("# "):
			body.append("<h1>%s</h1>" % _escape_html(line.substr(2)))
		elif line.begins_with("## "):
			body.append("<h2>%s</h2>" % _escape_html(line.substr(3)))
		elif line.strip_edges().is_empty():
			body.append("")
		else:
			body.append("<p>%s</p>" % _escape_html(line))
	return "<!doctype html><html><head><meta charset=\"utf-8\"><title>%s</title><style>body{font-family:serif;background:#F7F2E7;color:#2C3034;max-width:760px;margin:64px auto;line-height:1.8}</style></head><body>%s</body></html>" % [
		_escape_html(model.get_title()),
		"\n".join(body),
	]


func _escape_bbcode(value: String) -> String:
	return value.replace("[", "\\[").replace("]", "\\]")


func _escape_html(value: String) -> String:
	return value.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("\"", "&quot;")
