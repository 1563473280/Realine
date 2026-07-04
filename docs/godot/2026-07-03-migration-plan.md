# 2026-07-03 Godot Migration Plan

## Target

Create a working native R!line slice that can be opened in Godot 4.6 and used for real writing tests.

## Implemented Scope For This Slice

- Native Godot project scaffold.
- Document model for MD, TXT, JSON, and SRT.
- Page rail and keyboard-first navigation.
- Writing, preview, split, and ask views.
- File open/save/export for text-based modes.
- Markdown HTML export.
- SRT timeline blocks with 0.1 second snapping.
- Ordered audio halo renderer using the color charter.
- Windows loopback audio bridge via `soundcard` + UDP.
- Headless model verification.

## Deliberate Non-Claims

- PDF export is not claimed until a real renderer/export path is added.
- Steam-ready audio packaging is not claimed until the Python bridge is bundled as an executable or replaced by a native extension.
