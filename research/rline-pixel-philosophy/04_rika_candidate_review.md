# Rika Candidate Review

Generated: 2026-07-01

## Summary

Three Rika experiments were run from local hand-authored start/end pixel frames.

All three jobs succeeded after setting `length` to 17, which is the observed minimum accepted by the Rika workflow. The first failed attempt with `length: 12` confirmed the API workflow minimum.

The Rika outputs are useful as motion and silhouette candidates, but they are not production-ready. The API returned opaque black backgrounds, so candidate alpha-cleaned versions were created locally for review.

## Output Paths

### Companion Breath

- Source start: `assets/pixel-experiments/companion_breath/start.png`
- Source end: `assets/pixel-experiments/companion_breath/end.png`
- Rika sheet: `assets/pixel-experiments/companion_breath/rika_outputs/output_1.png`
- Clean alpha sheet: `assets/pixel-experiments/companion_breath/rika_outputs/clean_alpha/output_1.png`
- Preview GIF: `assets/pixel-experiments/companion_breath/rika_outputs/preview.gif`
- Manifest: `assets/pixel-experiments/companion_breath/rika_manifest.json`

Verdict: `FIXABLE_CANDIDATE`

Notes:
- The silhouette stayed consistent.
- The cyan halo reads as "awake" without becoming neon.
- It still feels a little like a device/robot body; a production redraw should make it more like a quiet artifact or companion mark.
- Best use: logo-adjacent state glyph, idle assistant marker, writing-depth breathing mark.

### Quiet Save

- Source start: `assets/pixel-experiments/quiet_save/start.png`
- Source end: `assets/pixel-experiments/quiet_save/end.png`
- Rika sheet: `assets/pixel-experiments/quiet_save/rika_outputs/output_1.png`
- Clean alpha sheet: `assets/pixel-experiments/quiet_save/rika_outputs/clean_alpha/output_1.png`
- Preview GIF: `assets/pixel-experiments/quiet_save/rika_outputs/preview.gif`
- Manifest: `assets/pixel-experiments/quiet_save/rika_manifest.json`

Verdict: `REFERENCE_ONLY`

Notes:
- The document-settling motion idea is good.
- Rika introduced pseudo-text/noisy small marks in some frames.
- The cyan confirmation pixel works, but the object needs stricter pixel cleanup.
- Best use: motion reference for saved/exported feedback, not direct UI asset.

### SRT Breath Tick

- Source start: `assets/pixel-experiments/srt_breath_tick/start.png`
- Source end: `assets/pixel-experiments/srt_breath_tick/end.png`
- Rika sheet: `assets/pixel-experiments/srt_breath_tick/rika_outputs/output_1.png`
- Clean alpha sheet: `assets/pixel-experiments/srt_breath_tick/rika_outputs/clean_alpha/output_1.png`
- Preview GIF: `assets/pixel-experiments/srt_breath_tick/rika_outputs/preview.gif`
- Manifest: `assets/pixel-experiments/srt_breath_tick/rika_manifest.json`

Verdict: `FIXABLE_CANDIDATE`

Notes:
- This is the strongest functional candidate.
- The timestamp anchor bead reads clearly.
- It feels precise rather than decorative.
- The vertical form may work inside SRT timeline UI after hand-authoring at 16x32 or 24x48.
- Best use: SRT snap point, active timestamp, speaker transition marker.

## Technical QA

Rika output sheets:

- Size: 512x256
- Frame grid: 4 columns x 2 rows
- Frame size: 128x128
- Alpha from API: opaque black background
- Cleaned candidate alpha: near-black pixels mapped to transparent

This means:

- Rika is useful for candidate motion.
- Rika should not be trusted for final transparent production assets.
- A local pixel master pass is required before app integration.

## Product Interpretation

The experiment supports the thesis:

Pixel art can carry R!line's product feeling when it is treated as a small state language.

The strongest directions are:

- Companion mark as a quiet status presence.
- SRT tick as functional timeline grammar.
- Save feedback as a document/slot motion, but only after cleanup.

The weakest risks are:

- Generated pseudo-detail.
- Opaque background.
- Slight robot/toy feeling.
- Motion could become too noticeable if looped constantly.

## Next Step

Hand-author a small production candidate set:

- `companion_breath_64`
- `srt_tick_24x48`
- `save_settle_64`

Each should be redrawn natively on transparent RGBA with strict palette control and nearest-neighbor scaling only.

