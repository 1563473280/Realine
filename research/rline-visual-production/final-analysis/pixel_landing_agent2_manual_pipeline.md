# R!line Manual Pixel Token Pipeline

Agent: Pixel Landing Agent 2  
Scope: hand-authored / semi-hand-authored production method for small R!line UI pixel tokens  
Inputs referenced:

- `C:\Users\ROG\.codex\skills\pixel-master-animation-pipeline\SKILL.md`
- `C:\Users\ROG\Desktop\Marginalia_Project\research\rline-visual-production\round-3\group-b-final-motion-pixel\B3_pixel_token_sheet_final_board.png`
- `C:\Users\ROG\Desktop\Marginalia_Project\research\rline-visual-production\round-3\group-b-final-motion-pixel\B4_icon_fallback_pixel_spec_final_board.png`
- `C:\Users\ROG\Desktop\Marginalia_Project\research\rline-visual-production\final-analysis\analysis_3_pixel_asset_pipeline.md`

No Rika call is required for this route. No API key should be read, written, copied, or referenced. Rika/contact-sheet material, if present elsewhere in the project, remains visual reference only and must not enter production exports.

## 1. Production Position

R!line pixel tokens are small UI state marks, not game sprites. They do not need walk cycles, character turnaround sheets, dramatic silhouettes, or reusable animation rigs. They need to prove a specific UI state at the event edge without changing text geometry.

The production target is a native pixel source drawn directly at `16x16`, `24x24`, or `32x32` px, exported as transparent straight-alpha RGBA PNG, then displayed with nearest-neighbor scaling only.

The token should read at `1x` first. Enlarged previews are only inspection tools. If a token only looks good at `8x`, it fails.

Core token family:

| State | Native canvas | Routine display | Meaning | Production posture |
| --- | ---: | ---: | --- | --- |
| Focus | `16x16` | `12-16 px` | caret-side wake / insertion evidence | asymmetric side pixel plus graphite stem |
| Save | `16x16` | `8-16 px` | commit pixel joins a state spine | one cyan proof pixel, no sparkle |
| Recover | `32x32` | `24-32 px` | margin thread rejoins restored line | clearest join, slightly larger canvas |
| Snap | `16x16` or `24x24` | `12-20 px` | subtitle/timing edge lock | notch or role bead, no crosshair |
| Line continuity | `24x24` | `12-20 px` | path remains continuous through node | static or two-frame pass-through |
| Export | `24x24` | `16-24 px` | terminal bracket / ready pixel | primitive bracket, not file badge |
| Conflict | `16x16` | `12-16 px` | restrained unresolved attention | amber notch, not warning triangle |

The cream field belongs to the host UI or spec board only. It must not be baked into token PNG pixels.

## 2. Hand Production Workflow

### 2.1 Token Contract First

Before drawing, make a small token contract table. Each row should state:

- `token_id`: focus, save, recover, snap, line_continuity, export, conflict.
- `native_canvas`: `16x16`, `24x24`, or `32x32`.
- `display_size`: expected routine UI size.
- `anchor`: caret margin edge, state spine, recovery gutter, SRT timing edge, export gutter, etc.
- `state_meaning`: one sentence only.
- `motion`: static, two-frame pulse, or bounded event burst.
- `settle_frame`: final static frame used after the motion window.
- `reduced_motion_frame`: usually the same as settle frame.
- `palette_roles`: graphite, silver, halo cyan, flow blue, amber.
- `disabled_reads`: toast, badge, sparkle, warning triangle, crosshair, wallpaper line, modal banner.

This keeps production tied to UI behavior instead of drifting into decorative pixel art.

### 2.2 Draw Native, Not Downscaled

Draw each token at its final source size. Do not draw a large icon and shrink it. At `16x16`, a one-pixel decision is structural; downscaling produces blurry antialias decisions that cannot be trusted.

Recommended drawing order:

1. Create an exact transparent RGBA canvas.
2. Place a faint non-export guide grid or use the editor's grid overlay.
3. Block the graphite structure first.
4. Add one semantic accent: cyan/blue for active proof, amber for conflict, silver for restored/infrastructure pixels.
5. Remove any pixel that does not explain the state at `1x`.
6. Preview at actual size on light and dark UI surfaces.
7. Preview enlarged with nearest-neighbor only to inspect pixel cleanliness.
8. Export transparent RGBA PNG.
9. Run script QA for alpha, hidden matte, dimensions, palette drift, and animation timing.

For `16x16`, stay brutal: one stem, one notch, one cue. For `24x24`, allow a bracket/node/path relation. For `32x32`, reserve the extra room for recovery thread clarity, not ornament.

### 2.3 Motion Is Event Evidence, Not Looping Decoration

Routine tokens should not loop. If motion is used, it should be short, bounded, and end in a readable static settle frame.

Recommended motion windows:

- Focus: `120-180 ms`, settle `400-800 ms`.
- Save: `160-240 ms`, settle `600-1200 ms`.
- Recover: `300-500 ms`, settle `800-1600 ms`.
- Snap: `100-160 ms`, settle `400-800 ms`.
- Line continuity: `160-240 ms`, settle `600-1000 ms`.
- Export: `160-240 ms`, settle `600-1200 ms`.
- Conflict: static until resolved; optional single `160 ms` pulse.

Acceptable animation forms:

- two-frame cyan pass-through;
- one-pixel attach or lock;
- brief notch pulse;
- recovery thread join with a stable final state.

Rejected animation forms:

- infinite shimmer, sparkle, breathing, glow, or idle loop;
- alternating colors that flicker at UI scale;
- moving over active sentence glyphs;
- decorative ambient blue/cyan lines;
- motion that only says "something animated" rather than proving the state.

### 2.4 Placement Proof

Every token needs a placement proof, because these assets live in UI text/editor contexts.

The token must sit on an event edge:

- Focus: caret margin edge, `4-8 px` outside active sentence content.
- Save: right state spine or lower page edge.
- Recover: bottom recovery gutter or restore edge.
- Snap: SRT timing edge outside subtitle text.
- Line continuity: existing line path or right spine node.
- Export: right export gutter or terminal state spine.
- Conflict: affected timing edge or right state spine.

The token must cause `0 px` layout shift. It should overlay or occupy an existing reserved gutter, never push text or resize sentence geometry.

## 3. Tool Comparison

### Aseprite

Best role: primary hand-authoring tool.

Pros:

- Native pixel workflow, exact canvas control, grid/snap, frame/timeline support.
- Strong export control for PNG frames, sheets, and simple bounded animations.
- Good for inspecting `1x` and enlarged nearest-neighbor views side by side.
- Lua/CLI automation can support repeatable export.

Cons:

- Paid tool; not every collaborator may have it.
- Easy to overuse animation features and drift toward sprite-sheet thinking.
- Requires discipline to keep hidden guide layers out of export.

Verdict: best default editor for final token sources, especially if a single artist owns production cleanup.

### Pixelorama

Best role: open-source alternative for hand-authored source files.

Pros:

- Free and pixel-native.
- Good enough for exact-size canvas drawing, palette control, and simple frame work.
- Easier to standardize for collaborators who cannot use paid tools.

Cons:

- Export and automation workflows are less industry-standard than Aseprite.
- May need extra QA scripts to compensate for weaker pipeline conventions.
- Team handoff can become inconsistent if source organization is not enforced.

Verdict: viable primary editor when cost/open-source access matters. Pair with Pillow QA and a strict naming/manifest convention.

### Pillow / Scripts

Best role: semi-manual validation, assembly, previews, and deterministic cleanup.

Pros:

- Excellent for verifying dimensions, RGBA mode, alpha, hidden matte, palette usage, and frame timing metadata.
- Can zero RGB under fully transparent pixels.
- Can generate nearest-neighbor `8x` inspection previews and contact sheets.
- Can pack frame exports into a small atlas without resampling.

Cons:

- Poor as a creative drawing interface.
- Script-only edits can become opaque if they change pixels without human review.
- Needs careful handling to avoid accidental resampling or palette conversion.

Verdict: not the drawing tool, but mandatory as the production gate. Use it after manual drawing and before packaging.

### Figma Grid Drawing

Best role: spec boards, design discussion, and quick shape experiments.

Pros:

- Excellent for communicating token intent, placement, labels, and per-size decisions.
- Easy to compare state tokens on UI surfaces and annotate disabled reads.
- Good for building reference boards like B3/B4.

Cons:

- Not a reliable final pixel export path by default.
- Vector rectangles can export with antialiasing, fractional bounds, or hidden backgrounds if mishandled.
- Source truth can become ambiguous because Figma is layout-first, not pixel-art-first.

Verdict: use for boards and approval, not as the final exporter unless every cell is snapped, exported at exact size, and then independently validated by Pillow.

### Photoshop

Best role: fallback editor for teams already fluent in it.

Pros:

- Strong layer control and familiar editing environment.
- Can work if configured with pencil tool, no antialiasing, exact pixel grid, and nearest-neighbor export.
- Useful for reviewing against UI screenshots.

Cons:

- Defaults are hostile to this task: antialiasing, soft brushes, interpolation, color profiles, and matte-prone exports.
- Easy to accidentally introduce semi-transparent edge pixels or hidden RGB residue.
- Timeline/export workflows can be excessive for tiny bounded token motions.

Verdict: acceptable only under a strict pixel profile. Not recommended as the default source of truth for `16/24/32px` tokens.

## 4. Recommended Minimal Viable Pipeline

The smallest reliable route is:

```text
Aseprite or Pixelorama for manual native drawing
Pillow scripts for QA, matte cleanup, previews, and optional atlas packing
Figma only for boards / placement proof
```

### Step 1: Freeze the Mini Token Set

Start with these production exports:

- `rline-token-focus-16.png`
- `rline-token-save-16.png`
- `rline-token-recover-32.png`
- `rline-token-snap-16.png` or `rline-token-snap-24.png`
- `rline-token-line-continuity-24.png`
- `rline-token-export-24.png`
- `rline-token-conflict-16.png`

Do not start with large masters. The native-small source is the master.

### Step 2: Use One Tiny Palette

Keep the working palette narrow:

| Role | Color | Use |
| --- | --- | --- |
| Transparent | `#00000000` | final PNG background only |
| Graphite | `#2C3034` | stems, brackets, main token body |
| Silver | `#9CA3A8` | restored/infrastructure pixels |
| Halo cyan | `#25D6D2` | save, snap, active path, confirmation |
| Flow blue | `#4A7DFF` | focus/cursor/deep-flow evidence |
| Warm amber | `#D99A2B` | conflict and restrained attention |

The host cream field `#F5EEDC` may appear in screenshots or boards, but must not appear in transparent token PNGs unless a separate platform tile explicitly requires a baked background.

### Step 3: Produce Static Settle Frames First

For each token, draw the final static state before drawing animation frames. The settle frame must be the asset used for reduced motion.

This prevents the common failure where the animation contains the only readable moment and the final frame becomes vague.

### Step 4: Add Only Necessary In-Between Frames

If animation is needed, create the fewest frames that prove the transition:

- Focus: off-edge blue/cyan pixel appears beside graphite insertion stem.
- Save: cyan proof pixel joins the graphite/silver spine cell.
- Recover: cyan lead pixel meets the silver thread and resolves into line continuity.
- Snap: notch/bead locks to timing edge.
- Line continuity: cyan line passes through one graphite/silver node.
- Export: ready pixel appears inside or beside terminal bracket.
- Conflict: optional amber notch pulse, then stable unresolved state.

No token needs a long row of frames.

### Step 5: Export and Validate

Export individual PNG frames first. If the runtime needs an atlas, pack the validated frames later without resampling.

Minimum manifest fields:

```text
asset_id:
source_canvas:
display_size:
anchor:
placement_rule:
frame_files:
frame_duration_ms:
settle_frame:
reduced_motion_frame:
scale_filter: nearest-neighbor
alpha: straight RGBA
transparent_rgb_zeroed: true
allowed_backgrounds:
disabled_uses:
qa_verdict:
```

### Step 6: Create Two Proof Views

For each accepted token, produce:

- `1x` UI placement proof on expected light and dark surfaces.
- `8x` nearest-neighbor inspection proof showing the transparent grid externally, not baked into the token.

The `1x` proof decides readability. The `8x` proof decides pixel hygiene.

## 5. Semi-Manual Script Checks

The pipeline should include a small Pillow validator. It should fail exports when:

- image mode is not RGBA;
- dimensions differ from the manifest;
- fully transparent pixels contain non-zero RGB;
- hidden matte, white edge, purple/cyan fringe, or color-key residue is detected;
- any cream-board background color appears in transparent token exports;
- non-palette colors appear without explicit approval;
- frames are resampled or contain fractional scaling artifacts;
- animation duration exceeds the token contract;
- animated token has no stable settle frame;
- reduced-motion frame is missing;
- atlas packing crops or shifts a frame;
- nearest-neighbor preview differs from integer-scaled source.

Scripts can also normalize safe mechanical issues:

- convert straight RGBA PNGs to guaranteed RGBA mode;
- zero RGB under alpha `0`;
- generate `8x` nearest-neighbor previews;
- generate a contact sheet for review.

Scripts should not invent art direction. Any pixel changed for readability should go back to the source file and be reviewed by eye.

## 6. Acceptance Standard

A token passes only when all gates below pass.

### Format Gate

- PNG is transparent RGBA, straight alpha.
- Canvas is exactly `16x16`, `24x24`, or `32x32` as declared.
- Fully transparent pixels are `#00000000`.
- No hidden RGB matte under alpha `0`.
- No opaque cream, white, checkerboard, color-key, or board background baked into the file.
- No antialias fuzz, semi-transparent edge haze, glow, gradient, drop shadow, or blur.

### Pixel Gate

- Readable at `1x` on intended UI surfaces.
- Enlarged previews use nearest-neighbor only.
- Pixel edges remain hard.
- The token does not depend on subpixel positioning.
- No stray pixels outside the intended silhouette.
- Palette roles remain recognizable: graphite structure, cyan/blue active evidence, amber conflict only.

### UI Placement Gate

- Placement is at the event edge, not inside active sentence glyphs.
- Layout shift is `0 px`.
- Token does not occlude text, caret, timing labels, or export controls.
- Token remains legible at routine display size.
- Reduced-motion mode uses the static settle frame.

### Motion Gate

- Routine loops are banned.
- Motion is bounded and state-specific.
- No flicker, color strobe, sparkle, shimmer, or ambient idle pulse.
- Final settle frame is readable without animation.
- Frame timing matches the token contract.
- Looping previews, if generated for review, are clearly marked as preview-only and not used as runtime infinite loops.

### Semantic Gate

- Focus does not become a crosshair or ambient blue decoration.
- Save does not become a toast, badge, sparkle, or red alert.
- Recover does not become a modal banner, page push, or flourish.
- Snap does not become a HUD reticle, stack marker, crosshair, or flash.
- Line continuity does not become wallpaper line art.
- Export does not become a file illustration, download badge, modal, or confetti.
- Conflict does not become a generic warning triangle or normal state decoration.

## 7. Icon Fallback Note

The icon fallback family follows the same native-redraw rule, but it is a separate asset family from UI state tokens.

For icons:

- Draw `16`, `32`, `48`, `64`, and `128+` sources separately.
- Ship fallback-only for `16`, `32`, and `48`.
- Keep `64` as a boundary: default fallback, optional full-glyph-limited only on controlled cream tile.
- Allow full companion glyph at `128+` for splash/about/brand contexts.
- Assemble `.ico` from native sizes, not from one scaled master.

This confirms the same principle: per-size redraw beats downscale.

## 8. Final Recommendation

Use Aseprite as the preferred source editor, Pixelorama as the open-source substitute, Pillow scripts as the mandatory QA/export gate, and Figma as the specification and placement board. Avoid Photoshop as the default unless the team locks it into a strict pixel-only profile.

Start by shipping the seven-token native set at `16/24/32px`, all static first, then add only the few bounded motion frames that prove state changes. Do not use Rika outputs, contact sheet crops, original logo downscales, vector exports, or large-master shrinkage as production pixels.

The production definition is simple: exact native pixels, transparent RGBA, nearest-neighbor display, readable at `1x`, no hidden matte, no baked board background, no layout shift, no routine loops, and no decorative reads.
