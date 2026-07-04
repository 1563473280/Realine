# R!line Round 2 Director Review

Date: 2026-07-02

Round 2 produced 15 refined boards and 15 thinking records. Compared with Round 1, the work became more product-facing, more cream-led, and less poster-like. The strongest route is now clear enough for Round 3 final candidates.

## Final Candidate Lines For Round 3

### 1. Product Surface Final Candidate

Base boards:

- `group-a-product-refinement/A1_quiet_writing_surface_board.png`
- `group-a-product-refinement/A2_srt_time_writing_surface_board.png`
- `group-a-product-refinement/A4_save_recovery_margin_board.png`
- `group-c-brand-steam-refinement/C1_steam_product_screenshot_refined_board.png`
- `group-c-brand-steam-refinement/C4_store_screenshot_set_board.png`

Decision:

Round 3 should build one final product surface family, not separate unrelated screens. The default surface is quiet prose writing. SRT is an alternate writing surface with time attached. Save/recovery and pixels live at the edge.

Must keep:

- Cream-led canvas.
- Current sentence first.
- No modal over the active line.
- SRT block text larger than timing controls.
- Right-side vertical timeline + role lanes for SRT.
- Pixel state only at event edge.

Must fix:

- Avoid overlarge marketing sentence inside product UI.
- Keep SRT line path useful, not a decorative cyan cable.
- Make page/type controls quieter where they compete with the writing area.

### 2. Pixel / Motion Final Candidate

Base boards:

- `group-b-pixel-motion-refinement/B1_round2_rika_asset_qa_board.png`
- `group-b-pixel-motion-refinement/B2_writing_depth_motion_board.png`
- `group-b-pixel-motion-refinement/B3_srt_snap_microinteraction_board.png`
- `group-b-pixel-motion-refinement/B5_pixel_production_rules_board.png`

Decision:

Round 3 should define the actual motion contract:

- 0 layout shift.
- 120-240ms proof, then settle.
- Reduced motion has a static final token.
- Blue appears only for cursor or deep-flow awakening.
- Rika outputs remain candidates until redrawn as transparent RGBA production assets.

Keep:

- `srt_snap_tick_minimal`
- `line_continuity_node`

Refine:

- `icon_exclamation_fallback`
- `recover_margin_thread_refined`

Reject:

- wallpaper pixels
- crosshair-like cursor use
- constant looping pulses
- any pixel that sits over the sentence

### 3. Brand / Steam Final Candidate

Base boards:

- `group-c-brand-steam-refinement/C1_steam_product_screenshot_refined_board.png`
- `group-c-brand-steam-refinement/C2_steam_capsule_refined_board.png`
- `group-c-brand-steam-refinement/C3_logo_system_refined_board.png`
- `group-b-pixel-motion-refinement/B4_icon_fallback_identity_board.png`
- `group-c-brand-steam-refinement/C5_brand_qa_gate_refined_board.png`

Decision:

Steam should first see a real writing surface. The key art line can exist, but only when it passes through actual product behavior. The full companion glyph is a large-brand asset, not a taskbar mark.

Rules:

- 16/32/48px: use fallback identity.
- 64px: fallback preferred; full glyph only controlled.
- 128px+: full companion glyph allowed.
- Small Steam capsule: fallback bug + wordmark, no tagline.
- Main capsule/library hero: continuous cyan line may appear, but product UI must be visible.

## Round 3 Structure

Round 3 should no longer explore. It should produce final candidate packages:

### Group A: Final Product Candidate

Five boards:

1. Main writing surface final.
2. SRT time writing final.
3. Keyboard command layer final.
4. Save/recovery final.
5. Multiformat page management final.

### Group B: Final Motion / Pixel Candidate

Five boards:

1. Motion contract final.
2. SRT snap interaction final.
3. Pixel production token final.
4. Icon fallback final.
5. Reduced motion and accessibility final.

### Group C: Final Brand / Steam Candidate

Five boards:

1. Steam screenshot hero final.
2. Store screenshot set final.
3. Capsule/key art final.
4. Logo/icon system final.
5. Brand QA final package.

## Round 3 Entry Gate

A Round 3 board is rejected if:

- It is mostly a poster.
- It is mostly dark UI.
- It uses pixels as wallpaper.
- It hides or demotes the active sentence.
- It looks like AI chat, video editing, game HUD, or generic markdown editor.
- It uses the full companion glyph at small sizes.
- It relies on unreadable text, mojibake, or question-mark placeholders.

## Final Philosophy

R!line should not feel like software asking for attention. It should feel like a writing instrument proving, softly and precisely, that the line is still there.
