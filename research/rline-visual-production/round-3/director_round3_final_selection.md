# R!line Round 3 Director Final Selection

Date: 2026-07-02

This document closes the three-round visual production sprint. The goal was not to pick a pretty board; it was to decide what R!line should become when the exe is polished into a real writing instrument.

## Final Decision

### Version 1: Quiet Writing Instrument

Primary candidate. This is the product direction to implement first.

Source boards:

- `A1_main_writing_final_board.png`
- `A2_srt_time_writing_final_board.png`
- `A4_save_recovery_final_board.png`
- `A5_multiformat_kernel_final_board.png`
- `B1_motion_contract_final_board.png`
- `B2_srt_snap_interaction_final_board.png`
- `B3_pixel_token_sheet_final_board.png`
- `B4_icon_fallback_pixel_spec_final_board.png`
- `B5_accessibility_reduced_motion_final_board.png`
- `C1_steam_hero_final_board.png`
- `C2_steam_screenshot_set_final_board.png`
- `C4_logo_icon_system_final_board.png`
- `C5_brand_package_qa_final_board.png`

Why it wins:

- The current sentence always remains the first-class object.
- Recovery, command, save, export, and SRT timing stay at the edge of the writing surface.
- Pixel art is treated as state evidence: small, attached, functional, and never wallpaper.
- The design reads as software for writing before it reads as brand art.
- It supports the user's keyboard-first intent without turning the product into a programmer-only interface.

Implementation posture:

- Build this as the exe polish target.
- Keep Cream dominant and Graphite structural.
- Use Halo Cyan as motion evidence and Bianchi Blue only as wake/cursor/current-focus trigger.
- Enforce zero layout shift for writing, SRT blocks, recovery fragments, and command surfaces.
- Treat reduced motion as a first-class mode, not an afterthought.

### Version 2: Continuity Line / Steam Brand Layer

Secondary candidate. This is the marketing and brand layer, not the core product surface.

Source boards:

- `C3_capsule_key_art_final_board.png`
- `C1_steam_hero_final_board.png`
- `C2_steam_screenshot_set_final_board.png`
- `C4_logo_icon_system_final_board.png`
- `B3_pixel_token_sheet_final_board.png`

Why it survives:

- It gives R!line a stronger Steam shelf signal.
- The continuity line can express "write without losing the line" quickly.
- It connects the logo, cursor, sentence, and product philosophy into one visual gesture.

Limits:

- Do not let the cyan line become a decorative wallpaper.
- Do not let capsule art replace product screenshots.
- Do not use the full companion glyph below 128px.
- Keep fallback icons for 16/32/48px and dual source at 64px.

## Rejected Directions

- Pixel-heavy atmosphere: too close to theme skin or game UI.
- AI-chat framing: breaks the promise that writing remains primary.
- Modal recovery/command layers: violates uninterrupted writing.
- SRT as video editing: the current version must remain time-attached writing.
- Decorative blue/cyan ambience: weakens the meaning of motion and awakening.
- Direct downscale of the logo concept art into exe icons: unsafe at taskbar and installer sizes.

## Final Product Rules

1. Current sentence always wins.
2. State appears at the edge, not over the text.
3. Motion proves a state change once, then rests.
4. Pixels are evidence, never texture.
5. Keyboard-first interactions must remain readable to non-programmers.
6. SRT is a writing mode with time, not a timeline editor.
7. Recovery must be visible without stealing focus.
8. Steam images must show the product before the mood.

## SRT Final Rule

The SRT block is a writing block with attached time. Up/down selects blocks. Left/right adjusts duration in 0.1s steps. Fast repeat after two presses moves by 1s. When an edge reaches a snap boundary, it stops and visually locks; the next explicit key press releases continuation. If blocks collide, the focused block remains frontmost and other blocks offset behind it.

## Icon Final Rule

- 16px: native fallback only.
- 32px: native fallback only.
- 48px: native fallback only.
- 64px: fallback default; limited full-glyph tile may exist separately.
- 128px and above: full companion glyph allowed.
- Wordmark pairs with fallback in dense UI.
- Concept art is direction, not production icon source.

## Rika Usage Decision

Rika generated useful candidate references for motion, continuity, recovery, and fallback marks. It should remain an ideation and reference tool until assets are redrawn as native transparent RGBA pixel sources, inspected at 1x, and exported per size. No generated asset should be shipped directly without redraw and QA.

## Next Execution Priority

P0:

- Protect current sentence geometry.
- Implement edge-only state rail.
- Implement SRT block selection/duration/snap lock.
- Add reduced-motion static token fallback.
- Replace icon pipeline with native per-size sources.

P1:

- Apply palette ratios to real exe UI.
- Add C1/C2 Steam screenshot templates.
- Convert pixel token sheet into app constants/assets.
- Build exportable brand/icon package.

P2:

- Add richer pixel flourish only after the writing surface feels invisible.
- Explore Remotion/Godot motion prototypes after the exe interaction rules are stable.
