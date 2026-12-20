extends Control

const BG := Color("#10131B")
const PANEL := Color("#1C2230")
const TEXT_MAIN := Color("#F4F6FA")
const TEXT_MUTED := Color("#A6AFBF")
const ACCENT := Color("#D94B52")

var content: VBoxContainer
var clock_label: Label
var date_label: Label

func _ready() -> void:
	_build_lock_screen()
	_update_clock()

func _build_lock_screen() -> void:
	for child in get_children():
		remove_child(child)
		child.queue_free()

	var background := ColorRect.new()
	background.color = BG
	background.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	add_child(background)

	var margin := MarginContainer.new()
	margin.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	margin.add_theme_constant_override("margin_left", 34)
	margin.add_theme_constant_override("margin_right", 34)
	margin.add_theme_constant_override("margin_top", 54)
	margin.add_theme_constant_override("margin_bottom", 42)
	add_child(margin)

	content = VBoxContainer.new()
	content.alignment = BoxContainer.ALIGNMENT_CENTER
	content.add_theme_constant_override("separation", 18)
	margin.add_child(content)

	var device_label := _make_label("UNKNOWN DEVICE", 15, TEXT_MUTED)
	device_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	content.add_child(device_label)

	clock_label = _make_label("--:--", 76, TEXT_MAIN)
	clock_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	content.add_child(clock_label)

	date_label = _make_label("", 14, TEXT_MUTED)
	date_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	content.add_child(date_label)

	var spacer := Control.new()
	spacer.custom_minimum_size.y = 90
	content.add_child(spacer)

	var lock_label := _make_label("🔒  PHONE LOCKED", 17, TEXT_MAIN)
	lock_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	content.add_child(lock_label)

	var hint := _make_label("Only emergency calls are available", 13, TEXT_MUTED)
	hint.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	content.add_child(hint)

	var emergency_button := Button.new()
	emergency_button.text = "EMERGENCY CALL"
	emergency_button.custom_minimum_size = Vector2(0, 62)
	emergency_button.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	emergency_button.add_theme_font_size_override("font_size", 17)
	emergency_button.add_theme_color_override("font_color", TEXT_MAIN)
	emergency_button.add_theme_color_override("font_hover_color", TEXT_MAIN)
	emergency_button.add_theme_stylebox_override("normal", _button_style(ACCENT))
	emergency_button.add_theme_stylebox_override("hover", _button_style(Color("#EF6269")))
	emergency_button.add_theme_stylebox_override("pressed", _button_style(Color("#B93C44")))
	emergency_button.pressed.connect(_show_emergency_dialer)
	content.add_child(emergency_button)

	var footer := _make_label("KILLER'S SMARTPHONE  •  PROTOTYPE 0.1.0", 10, TEXT_MUTED)
	footer.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	content.add_child(footer)

func _show_emergency_dialer() -> void:
	var dialog := ConfirmationDialog.new()
	dialog.title = "Emergency call"
	dialog.dialog_text = "Choose a number\n\n112     Emergency\n911     Emergency\n\nBoth options lead to the same in-game emergency call simulation. No real call will be made."
	dialog.ok_button_text = "Call 112"
	dialog.add_cancel_button("Call 911")
	add_child(dialog)
	dialog.confirmed.connect(_show_call_simulation.bind("112"))
	dialog.canceled.connect(_show_call_simulation.bind("911"))
	dialog.popup_centered(Vector2i(560, 300))

func _show_call_simulation(number: String) -> void:
	var result := AcceptDialog.new()
	result.title = "Emergency call • " + number
	result.dialog_text = "CONNECTING…\n\nThis is a fictional game simulation.\nNo phone call or network request is made."
	result.ok_button_text = "End call"
	add_child(result)
	result.popup_centered(Vector2i(520, 240))

func _update_clock() -> void:
	var now := Time.get_datetime_dict_from_system()
	if is_instance_valid(clock_label):
		clock_label.text = "%02d:%02d" % [now.hour, now.minute]
	if is_instance_valid(date_label):
		date_label.text = "%02d.%02d.%04d" % [now.day, now.month, now.year]

func _make_label(value: String, font_size: int, color: Color) -> Label:
	var label := Label.new()
	label.text = value
	label.add_theme_font_size_override("font_size", font_size)
	label.add_theme_color_override("font_color", color)
	label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	return label

func _button_style(color: Color) -> StyleBoxFlat:
	var style := StyleBoxFlat.new()
	style.bg_color = color
	style.corner_radius_top_left = 16
	style.corner_radius_top_right = 16
	style.corner_radius_bottom_left = 16
	style.corner_radius_bottom_right = 16
	style.content_margin_left = 18
	style.content_margin_right = 18
	style.content_margin_top = 12
	style.content_margin_bottom = 12
	return style
