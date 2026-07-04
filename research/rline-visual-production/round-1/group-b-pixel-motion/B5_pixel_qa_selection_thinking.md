# B5 Pixel QA Selection Thinking

Role: Round 1 / Group B / Agent B5, pixel QA and candidate screening  
Source folder: `C:\Users\ROG\Desktop\Marginalia_Project\research\rline-visual-production\assets\round1_rika_batch`

## Scope Checked

Read the batch contact sheet and every `rika_output_1.png` found under the batch folder:

- `capture_glint\rika_output_1.png`
- `cursor_awaken_bit\rika_output_1.png`
- `recovery_thread\rika_output_1.png`
- `srt_role_tick_stack\rika_output_1.png`

The batch manifest only records `capture_glint` and `recovery_thread`, so the QA decision uses the actual filesystem set as the source of truth.

## Shared Technical Findings

All four Rika outputs are 512x256 RGB sheets arranged visually as 4 columns x 2 rows. None has usable transparency: alpha is effectively 255-255 after conversion, and the files open as RGB. This means no candidate is a production-ready pixel master for R!line UI use. They should be treated as workflow candidates or visual references.

The batch is visually restrained, with no readable text and no mascot/anime/cyberpunk drift. The strongest common problem is that the cream background is baked into the output. The second problem is weak animation evidence: most frames are either identical or change only a small accent.

Measured frame deltas against frame 1:

- `capture_glint`: 0-238 changed pixels; light glint/state variation is present.
- `cursor_awaken_bit`: 1-296 changed pixels; small cue variation is present.
- `recovery_thread`: 0-9 changed pixels; effectively static.
- `srt_role_tick_stack`: 13-209 changed pixels; movement exists, but the motif itself is too stacked and assertive.

## Selection Board Verdicts

### 保留: `capture_glint`

Reason: The paper-corner shape plus single cyan confirmation pixel reads as a quiet captured-state artifact. It fits R!line's "state evidence" direction because it suggests that something was saved without becoming a notification badge, mascot, or celebratory effect.

Pixel QA: The silhouette is simple and stable. The asset has modest frame variation and should survive small UI placement. It is not production clean because of the opaque background and slight soft edge from the generated sheet.

Next use: Keep as a direction reference. Rebuild or regenerate with transparent RGBA, fewer frame duplicates, and a clearer 1-2 px glint transition.

### 保留: `recovery_thread`

Reason: The bent graphite/silver thread and small cyan path are the clearest match for undo/restore/recovery evidence. It has a technical implication without yelling "system alert."

Pixel QA: The form is clean, minimal, and not over-decorated. The blocking issue is motion: frame delta is only 0-9 pixels, so the sheet is functionally static. It also has baked background.

Next use: Keep the motif, but ask the next Rika pass for a subtle path pulse, notch settling, or thread rejoining movement. Avoid adding warning triangles, clocks, or large arrows.

### 可实验: `cursor_awaken_bit`

Reason: This is readable as a cursor awaken or insertion-point state. It is minimal and UI-adjacent, which is useful for R!line. The risk is that the vertical bar plus cyan horizontal mark can become a crosshair, reticle, or hard technical cursor instead of humane writing evidence.

Pixel QA: It is the cleanest in density and has some frame variation. However, it is also the most likely to feel like a tool cursor overlay if used directly inside the interface.

Next use: Keep only for experiments around "active margin" or "cursor woke gently." Reduce crosshair reading by shortening the cyan horizontal stroke, offsetting it from the vertical stem, and replacing the hard black stem with graphite.

### 重绘: `srt_role_tick_stack`

Reason: The stacked ticks read like a role/status totem or debugging axis rather than a calm piece of state evidence. It has too many semantic anchors: black spine, cyan crossbar, brown block, green block. In R!line UI it would likely feel more like a technical marker than a non-invasive writing-state trace.

Pixel QA: The asset is not noisy in a raw pixel sense, but it is conceptually over-decorated. The vertical spread also makes it harder to place beside text without becoming a visual interruption.

Next use: Do not carry the current motif forward. Redraw as one small margin tick, one side notch, or two-pixel stack maximum. Keep the idea of layered state, drop the totem structure.

## Next Round Rika Prompt Improvements

Use explicit production constraints:

- "transparent background, RGBA, no cream paper background, no shadow field"
- "native pixel art, hard edges, no antialiasing, no blur, no gradient"
- "8 frame sprite sheet, 4 columns by 2 rows, each frame centered in its own 128x128 cell"
- "motion must change the main state cue by 1-3 px, not only a decorative sparkle"
- "small UI evidence mark for a writing interface, quiet and non-invasive"

Use stronger negative constraints:

- "no crosshair, no reticle, no debug axis, no notification badge"
- "no warning icon, no exclamation mark, no readable letters"
- "no stacked totem, no toolbar icon, no black UI panel"
- "no celebration effect, no neon, no glow bloom, no decorative wallpaper"

Per-asset prompt directions:

- `capture_glint`: "tiny saved-margin paper corner, one cyan confirmation pixel briefly appears then rests, graphite top edge, transparent RGBA."
- `recovery_thread`: "thin graphite recovery thread reconnects to a small silver notch, cyan path pulse travels once, no arrow and no alert symbol."
- `cursor_awaken_bit`: "soft graphite insertion mark wakes with an offset cyan side pixel, not a crosshair, no centered horizontal crossbar."
- `srt_role_tick_stack`: "single restrained role tick or margin notch, maximum two colored pixels, no vertical stack, no axis."

## Final QA Position

No file should be marked production PASS yet. For Round 1 screening, keep `capture_glint` and `recovery_thread` as viable visual directions, keep `cursor_awaken_bit` as an experiment-only direction, and redraw `srt_role_tick_stack`.
