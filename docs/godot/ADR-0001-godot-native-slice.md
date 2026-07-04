# ADR-0001: Godot Native Slice

Date: 2026-07-03

## Decision

Build the migration as a real Godot 4.6 project in `godot_rline`, while keeping the current packaged desktop app untouched. The first native slice owns the writing surface, document model, page/type switching, file import/export, SRT timing blocks, the independent Ask view, and the audio halo visual component.

## Rationale

R!line is meant to feel like a quiet writing instrument rather than a web page in a shell. Godot gives us a native scene tree, direct input handling, deterministic drawing for the audio halo, and a clean path toward later pixel animation and startup motion.

## Boundaries

- MD, TXT, JSON, and SRT are first-class document modes.
- `Ctrl+1..4`, `Ctrl+Up/Down`, `Ctrl+Enter`, and `Ctrl+Delete` are part of the model-level keyboard contract.
- SRT blocks are discrete objects with 0.1 second snapping.
- The Ask panel is a separate view, not a transient overlay.
- Color use follows the R!line charter: Cream is silence, Graphite is structure, Halo Cyan is motion, Bianchi Blue is current awakening.

## Audio Integration

The Godot slice owns the ordered halo renderer. Windows system-output audio is captured by `godot_rline/tools/audio_loopback_bridge.py`, which uses the same `soundcard` loopback path proven in the previous desktop prototype and sends a normalized meter value to Godot over UDP.

This is a real local bridge, not a fake visual loop. For a Steam-ready build it should become either a bundled helper executable or a native GDExtension so the user does not need Python installed.
