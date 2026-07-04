# R!line Godot Native Slice

This is the first real Godot migration slice for R!line.

## Open

Use Godot 4.6.2:

```powershell
& "E:\GD\Godot_v4.6.2-stable_win64.exe\Godot_v4.6.2-stable_win64.exe" --path "C:\Users\ROG\Desktop\Marginalia_Project\godot_rline"
```

## Verify

```powershell
& "E:\GD\Godot_v4.6.2-stable_win64.exe\Godot_v4.6.2-stable_win64_console.exe" --headless --path "C:\Users\ROG\Desktop\Marginalia_Project\godot_rline" --script "res://tests/test_document_model.gd"
& "E:\GD\Godot_v4.6.2-stable_win64.exe\Godot_v4.6.2-stable_win64_console.exe" --headless --path "C:\Users\ROG\Desktop\Marginalia_Project\godot_rline" --script "res://tests/test_main_scene.gd"
```

## Current Native Scope

- MD / TXT / JSON / SRT document model.
- Page rail and keyboard-first switching.
- Writing, preview, split, and ask views.
- Open, save, export, and Markdown-to-HTML export.
- Local autosave snapshot under Godot `user://`.
- SRT block list, timeline drawing, click/drag block selection, and 0.1 second duration snapping.
- OpenAI-compatible Ask panel that reads the current page directly.
- Ordered audio halo renderer.
- Windows loopback audio bridge via `tools/audio_loopback_bridge.py`.

## Packaging Note

Godot export templates for `4.6.2.stable` are installed locally. The current Windows release is exported to:

```text
C:\Users\ROG\Desktop\Rline_Godot_Windows
```

The audio bridge is packaged as an onedir helper under `audio_bridge/`. A future Steam-ready build should replace this helper with a native GDExtension or a signed bundled service.
