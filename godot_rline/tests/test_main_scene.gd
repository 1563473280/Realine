extends SceneTree

func _init() -> void:
	call_deferred("_run")


func _run() -> void:
	var packed: PackedScene = load("res://scenes/Main.tscn")
	_assert(packed != null, "main scene loads")
	var app := packed.instantiate()
	root.add_child(app)
	await process_frame
	_assert(app.editor != null, "editor exists")
	_assert(app.preview != null, "preview exists")
	_assert(app.ask_log != null, "ask panel exists")
	app.model.switch_mode("srt")
	app._refresh_all()
	_assert(app.srt_list.visible, "SRT list visible in split preview")
	app.active_view = "split"
	app.right_view = "ask"
	app._apply_view()
	_assert(app.editor.visible, "split keeps writer visible")
	_assert(app.right_stack.get_node("AskPanel").visible, "split can show ask panel")
	app._ask_current_page()
	_assert(app.ask_log.text.contains("API Key"), "ask panel reports missing key without crashing")
	print("Rline main scene smoke test passed")
	quit(0)


func _assert(condition: bool, message: String) -> void:
	if condition:
		return
	push_error(message)
	quit(1)
