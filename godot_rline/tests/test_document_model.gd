extends SceneTree

const RlineDocumentModel := preload("res://scripts/document_model.gd")

func _init() -> void:
	var model := RlineDocumentModel.new()
	_assert(model.current_mode == "md", "default mode should be md")
	model.switch_mode("srt")
	model.set_content("你好\n第二句")
	_assert(model.get_srt_blocks().size() == 2, "plain text creates two SRT blocks")
	_assert(model.format_timecode(2.2) == "00:00:02,200", "timecode formatting snaps to 0.1s")
	model.select_srt_block(0)
	model.adjust_srt_duration(0.1)
	_assert(abs(float(model.get_srt_blocks()[0]["duration"]) - 2.1) < 0.001, "duration adjusts by 0.1s")
	_assert(abs(float(model.get_srt_blocks()[1]["start"]) - 2.1) < 0.001, "following block starts after adjusted block")
	var exported := model.export_srt()
	_assert(exported.contains("00:00:00,000 --> 00:00:02,100"), "SRT export contains adjusted range")
	model.switch_mode("json")
	model.set_content("{\"a\":1}")
	_assert(model.export_text() == "{\"a\":1}", "json content round trips")
	print("RlineDocumentModel tests passed")
	quit(0)


func _assert(condition: bool, message: String) -> void:
	if condition:
		return
	push_error(message)
	quit(1)
