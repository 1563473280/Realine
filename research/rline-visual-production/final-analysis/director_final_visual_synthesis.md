# R!line Final Visual Synthesis

Date: 2026-07-02

## Executive Decision

R!line should move forward as a quiet writing instrument, not as a themed editor, AI writing room, subtitle cutter, or pixel-art showcase.

Final product line:

> R!line is a keyboard-first writing instrument that protects the current sentence and keeps recovery, timing, commands, and export at the edge of the flow.

The strongest version is:

1. **Quiet Writing Instrument** as the real app direction.
2. **Continuity Line / Steam Brand Layer** as the outward-facing store and brand layer.

The product itself must remain more restrained than its marketing assets. The app should feel like a tool that disappears while protecting the line; the Steam layer may carry a little more visual memory, but it must still show the actual writing surface first.

## What Was Produced

Core production set:

- Round 1: 15 visual boards and 15 thinking records.
- Round 2: 15 visual boards and 15 thinking records.
- Round 3: 15 visual boards and 15 thinking records.
- Final analysis: 5 specialist review reports.
- Rika references: real API-generated candidate sheets for cursor, SRT tick, capture, recovery, continuity, and icon fallback exploration.

Director artifacts:

- `round-1/director_round1_review.md`
- `round-2/director_round2_review.md`
- `round-3/director_round3_final_selection.md`
- `final-analysis/director_final_visual_synthesis.md`

Overview boards:

- `mockups/round-1_overview_contact_sheet.png`
- `mockups/round-2_overview_contact_sheet.png`
- `mockups/round-3_overview_contact_sheet.png`

## Selected Version 1: Quiet Writing Instrument

This is the implementation target for the exe.

Key boards:

- `round-3/group-a-final-product/A1_main_writing_final_board.png`
- `round-3/group-a-final-product/A2_srt_time_writing_final_board.png`
- `round-3/group-a-final-product/A4_save_recovery_final_board.png`
- `round-3/group-a-final-product/A5_multiformat_kernel_final_board.png`
- `round-3/group-b-final-motion-pixel/B1_motion_contract_final_board.png`
- `round-3/group-b-final-motion-pixel/B2_srt_snap_interaction_final_board.png`
- `round-3/group-b-final-motion-pixel/B3_pixel_token_sheet_final_board.png`
- `round-3/group-b-final-motion-pixel/B4_icon_fallback_pixel_spec_final_board.png`
- `round-3/group-b-final-motion-pixel/B5_accessibility_reduced_motion_final_board.png`
- `round-3/group-c-final-brand-steam/C1_steam_hero_final_board.png`
- `round-3/group-c-final-brand-steam/C2_steam_screenshot_set_final_board.png`
- `round-3/group-c-final-brand-steam/C4_logo_icon_system_final_board.png`
- `round-3/group-c-final-brand-steam/C5_brand_package_qa_final_board.png`

Why this wins:

- It makes the current sentence the strongest visual object.
- It keeps every helper system at the edge.
- It supports MD/TXT/JSON/SRT through one writing core.
- It makes recovery visible without turning it into a modal.
- It treats pixels as technical evidence, not decoration.
- It can be sold on Steam without hiding the real product.

## Selected Version 2: Continuity Line / Steam Brand Layer

This is the brand and store layer, not the app's daily working surface.

Key boards:

- `round-3/group-c-final-brand-steam/C3_capsule_key_art_final_board.png`
- `round-3/group-c-final-brand-steam/C1_steam_hero_final_board.png`
- `round-3/group-c-final-brand-steam/C2_steam_screenshot_set_final_board.png`
- `round-3/group-c-final-brand-steam/C4_logo_icon_system_final_board.png`

Use it for:

- Steam capsule/key art.
- Brand trailer language.
- Launch page visual memory.
- App splash and large-size brand moments.

Limits:

- Do not let the cyan line become wallpaper.
- Do not let capsule art replace product screenshots.
- Do not use the full companion glyph below 128px.
- Keep Steam's first screenshot product-first.

## Final Design Philosophy

R!line's strongest idea is not "minimal UI" by itself. It is continuity.

The user's thought is treated as a once-only arrival. A broken writing flow can lose something that cannot be reconstructed by more features later. This gives the product a healthier niche than a generic markdown editor: it is not competing only on syntax, export formats, or themes; it is competing on the care of uninterrupted attention.

Working translation:

- Cream defines silence.
- Gray defines structure.
- Cyan defines motion.
- Blue defines awakening.

Practical translation:

- Cream must dominate the surface.
- Graphite must make structure legible.
- Cyan may move only when state changes.
- Blue should be rare enough that it still feels like a wake signal.

## UI And Motion Rules

Mandatory rules:

1. Current sentence always wins.
2. Layout shift must be 0 px during save, recover, command, SRT snap, and export.
3. Motion appears at event edges only.
4. Motion proves once, then settles into a static token.
5. Reduced motion receives the final static token immediately.
6. State may not be communicated by color alone.
7. No animation may cover, blur, dim, scale, or move active text.

Recommended motion timings:

- Focus wake: 120-180 ms.
- Save/flow proof: 160-240 ms.
- SRT snap: 100-160 ms.
- Recovery thread: 300-500 ms.
- Settle after proof: 400-1200 ms depending on state.

Hard bans:

- Looping shimmer.
- Repeated pulse.
- Ambient blue glow.
- Modal recovery over active text.
- Command layer as AI chat.
- Pixel wallpaper.
- Motion that changes writing geometry.

## SRT Final Specification

SRT remains a writing mode with time, not a video editor.

Interaction:

- Up/down selects subtitle blocks.
- Left/right adjusts the focused block duration by 0.1s.
- Fast repeat after two presses adjusts by 1s.
- Snap boundaries stop the block edge and show a lock.
- The next explicit key press releases the snap and continues.
- Empty blocks are valid.
- When blocks collide, the active block stays frontmost and other blocks offset behind it.

Visual:

- Current block remains attached to the writing pane.
- Timeline lanes sit beside the writing task.
- Role colors help distinguish speakers but cannot carry meaning alone.
- Click on timeline blocks should jump to that page and block.

## Pixel Asset Decision

Rika was useful for discovery and reference. It is not the production asset source.

Final rule:

```text
Rika output -> reference only
Production token -> native transparent RGBA redraw
Export -> per-size, nearest-neighbor inspected at 1x
```

Pixel token types to produce:

- Focus token.
- Save token.
- Recovery thread.
- SRT snap tick.
- Continuity node.
- Export token.
- Conflict token.
- Icon fallback marks.

Pixel bans:

- No baked cream background in transparent assets.
- No hidden matte or color-key alpha.
- No decorative pixel texture.
- No crosshair-like snap marker.
- No direct crop from contact sheets.
- No direct downscale from the logo concept art.

## Icon Decision

The logo concept is direction, not a production master.

Icon source rules:

- 16px: native fallback only.
- 32px: native fallback only.
- 48px: native fallback only.
- 64px: fallback default, limited full-glyph tile may exist separately.
- 128px and above: full companion glyph allowed.
- Dense UI should pair wordmark with fallback, not full glyph.

Exe replacement risks:

- Windows icon cache.
- Installer resource ordering.
- Pinned taskbar cache.
- DPI layer blur.
- Transparent matte halos.
- Code-signing and packaging order.

## Steam Direction

Recommended gallery order:

1. Quiet writing surface.
2. Restore and save state.
3. SRT time writing.
4. Keyboard command flow.
5. Multi-format kernel.

Commercial risk control:

- Do not lead with key art alone.
- Do not make SRT look like a video editing timeline.
- Do not make command/rewrite look like an AI chat product.
- Do not let pixel visuals imply a game or visual novel tool.
- Do not over-emphasize JSON in first-screen samples.

Store copy directions:

- Write steady. Stay in the sentence.
- Recover without breaking flow.
- Keyboard-first writing for structured text.
- Time-aware writing for SRT scripts.
- A quiet instrument for keeping the line.

## Implementation Priority

P0:

- Protect current sentence geometry.
- Stabilize shared MD/TXT/JSON/SRT writing core.
- Implement SRT block selection, duration adjustment, snap lock, and overlap offset.
- Add edge-only save/recovery/export/command states.
- Add reduced-motion static token fallback.
- Build native per-size icon sources.
- Verify cross-computer packaging.

P1:

- Apply final palette ratios to the exe.
- Convert pixel token sheet into real assets and constants.
- Add click-to-jump behavior for SRT timeline blocks.
- Create Steam screenshot templates from C1/C2.
- Create app icon and installer icon package.

P2:

- Add richer pixel motion after the writing surface is stable.
- Explore Remotion/Godot prototypes after interaction rules are fixed.
- Expand later formats such as Steam BBCode, `.ink`, `.docx`, and advanced export flows.

Not for initial polish:

- Full AI writing assistant surface.
- Heavy companion character system.
- Pixel ambience/backgrounds.
- Video-editor style SRT editing.
- Full Godot rewrite.
- Complex cloud sync.

## Verification Notes

The final package was checked for:

- 15 PNG boards and 15 thinking records in each of the three rounds.
- 5 final specialist analysis files.
- Final director selection and synthesis files.
- No stored Rika API key in the visual production output tree.

The design conclusion is ready for the next phase: focused exe implementation and packaging, beginning with the P0 rules above.
