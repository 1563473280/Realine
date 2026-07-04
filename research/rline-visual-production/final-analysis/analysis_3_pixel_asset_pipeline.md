# Analysis 3: Pixel Asset Pipeline Final Review

Agent: Final Review Agent 3  
Scope: pixel tokens, icon fallback assets, and Rika-generated visual references  
Inputs reviewed:

- `round-3/group-b-final-motion-pixel/B3_pixel_token_sheet_final_thinking.md`
- `round-3/group-b-final-motion-pixel/B4_icon_fallback_pixel_spec_final_thinking.md`
- `assets/round1_rika_batch/rika_round1_contact_sheet.png`
- `assets/round2_rika_batch/round2_rika_all_contact_sheet.png`
- `assets/round3_rika_final_refs/rika_round1_contact_sheet.png`

No Rika call was made. No API key was read or written.

## 1. Rika Generated Asset Position

Rika outputs are not production assets for this project. Their final position is:

```text
Rika contact sheets: REFERENCE_ONLY
Individual Rika directions named in B3/B4: workflow candidates or visual references only
Production exe assets: native redraws only
```

The reviewed contact sheets confirm this boundary. They are research boards with labels and baked cream backgrounds, not transparent source sprites:

| File | Dimensions | Observed format | Pipeline verdict |
| --- | ---: | --- | --- |
| `round1_rika_batch/rika_round1_contact_sheet.png` | `920x250` | `Format24bppRgb`, opaque cream background | reference board only |
| `round2_rika_batch/round2_rika_all_contact_sheet.png` | `920x500` | `Format24bppRgb`, opaque cream background | reference board only |
| `round3_rika_final_refs/rika_round1_contact_sheet.png` | `920x250` | `Format24bppRgb`, opaque cream background | reference board only |

The strongest Rika directions can guide final redraw decisions:

- `capture_glint`: save/capture direction only; production save token must become a spine-cell proof.
- `recovery_thread` / `recover_margin_thread_refined`: recovery direction only; production token must clarify the thread rejoining state.
- `srt_snap_tick_minimal`: snap direction only; production must avoid crosshair or reticle reading.
- `line_continuity_node`: strongest continuity reference; final may be static or a restrained two-frame pass-through.
- `icon_exclamation_fallback`: fallback identity reference only; each icon size still needs native redraw.
- `cursor_awaken_bit`: experiment/reference only; final focus token must be asymmetric and positioned outside active sentence glyphs.

Therefore the pipeline rule is: Rika may inform silhouette, timing, state meaning, and simplification, but no Rika bitmap or contact-sheet crop should be shipped in the exe.

## 2. Final Pixel Token Rules

Pixel tokens are final production state evidence. They are not decoration, wallpaper, badges, notifications, or celebration effects.

### Source Format

- Source canvas sizes: `16x16`, `24x24`, or `32x32` px.
- Pixel format: transparent RGBA, straight alpha.
- Fully transparent pixels: `#00000000`; hidden RGB under alpha `0` must be cleared to black.
- Token pixels: native pixel art drawn at the target source size.
- Scaling: nearest-neighbor only.
- Routine display size: `8-24 px`.
- Recovery/export display maximum: `32 px`.
- Layout shift: `0 px`.
- Placement: event edge only, never over active sentence glyphs.
- Reduced motion: use the final static token for the same settle window.

### Token Set

| State | Production token | Source/display size | Motion window | Rika status |
| --- | --- | --- | --- | --- |
| Focus | Offset side-pixel wake plus short graphite insertion stem | `16x16`; display `12-16 px` | `120-180 ms`, settle `400-800 ms` | `cursor_awaken_bit` reference only |
| Save | Cyan commit pixel joining graphite/silver spine cell | `16x16`; display `8-16 px` | `160-240 ms`, settle `600-1200 ms` | `capture_glint` reference only |
| Recover | Margin thread with cyan lead pixel rejoining silver/graphite line | `32x32`; display `24-32 px` | `300-500 ms`, settle `800-1600 ms` | `recovery_thread` / `recover_margin_thread_refined` reference only |
| Snap | Side notch or two-pixel role bead locking to timing tick | `16x16` or `24x24`; display `12-20 px` | `100-160 ms`, settle `400-800 ms` | `srt_snap_tick_minimal` reference only |
| Line continuity | Cyan line passing through one graphite/silver node | `24x24`; display `12-20 px` | `160-240 ms`, settle `600-1000 ms` | `line_continuity_node` reference only |
| Export | Terminal bracket with one cyan ready pixel | `24x24`; display `16-24 px` | `160-240 ms`, settle `600-1200 ms` | native redraw required |
| Conflict | Warm amber notch with graphite edge | `16x16`; display `12-16 px` | static until resolved; optional single `160 ms` pulse | native redraw required |

### Palette Roles

- Transparent: `#00000000`, final token background only.
- Graphite: `#2C3034`, stems, brackets, token bodies.
- Silver: `#9CA3A8`, restored, archived, or infrastructure pixels.
- Halo cyan: `#25D6D2`, save, snap, active path, confirmation pixel.
- Flow blue: `#4A7DFF`, focus/cursor/deep-flow evidence only.
- Warm amber: `#D99A2B`, conflict and attention only.
- Cream field: `#F5EEDC`, host UI surface only; never baked into transparent token pixels.

### Disabled Rules

Do not ship tokens with:

- Rika crops, contact sheet crops, or direct downscales.
- RGB-only exports, opaque backgrounds, checkerboards, color-key transparency, or baked cream fields.
- Hidden matte colors under transparent pixels.
- Blur, antialiasing, glow, gradients, shadows, white edges, purple/cyan fringe, or sparkle noise.
- Confetti, toast badges, modal banners, warning triangles, download/file illustrations, video-editor HUDs, reticles, or crosshair reads.
- Routine infinite loops.
- Placement inside active text or any animation that changes sentence geometry.
- Decorative blue/cyan wallpaper lines detached from an event edge.

## 3. Icon Fallback Production Flow

The icon fallback family is a separate native pixel redraw family. It should not be produced by scaling the full companion glyph, scaling Rika output, or pasting RGB reference art into exports.

### Identity Anchors

Keep:

- Cyan exclamation as the primary read.
- One broken halo cue.
- Graphite `R` stem or hook only when it improves recognition.
- Host-supplied cream field, except where a platform explicitly requires a baked tile.

Drop:

- Face profile, hair strands, cross hairpin, silver sketch contours, tagline, full wordmark, and thin lines that become gray noise at `1x`.

### Production Steps

1. Draw separate native source art for `16`, `32`, `48`, `64`, and `128+`.
2. Keep fallback as the default family for `16`, `32`, `48`, and dense `64` px contexts.
3. Permit `64_full_glyph_limited` only in controlled brand contexts on a cream tile.
4. Permit full companion glyph at `128+` for splash/about/Steam/press-kit contexts.
5. Export transparent RGBA PNGs with straight alpha.
6. Clear hidden RGB under fully transparent pixels to `#000000`.
7. Inspect at `1x` on light and dark UI backgrounds.
8. Inspect enlarged nearest-neighbor previews at `8x` for pixel cleanliness.
9. Assemble `.ico` from native fallback sizes, not from one scaled master.
10. Reject any antialias fuzz, color-key residue, checkerboard background, glow, gradient, shadow, white matte, fringe, Rika residue, or logo-downscale residue.

### Required Icon Export Set

- `rline-icon-16-fallback.png`
- `rline-icon-32-fallback.png`
- `rline-icon-48-fallback.png`
- `rline-icon-64-fallback.png`
- `rline-icon-64-full-glyph-limited.png`
- `rline-icon-128-full-glyph.png`
- Larger platform exports as needed for Steam, splash/about, press kit, and launcher surfaces.
- Windows `.ico` assembled from native fallback sizes.

## 4. Assets To Actually Ship Into The exe

Only QA-approved native redraw exports should enter the exe. The next production asset manifest should contain:

### State Token PNGs

- Focus token: `16x16` transparent RGBA native redraw.
- Save token: `16x16` transparent RGBA native redraw.
- Recover token: `32x32` transparent RGBA native redraw.
- Snap token: `16x16` or `24x24` transparent RGBA native redraw.
- Line continuity token: `24x24` transparent RGBA native redraw.
- Export token: `24x24` transparent RGBA native redraw.
- Conflict token: `16x16` transparent RGBA native redraw.

For any animated token, include frame exports or a compact atlas plus metadata for timing, settle frame, reduced-motion fallback, and placement anchor.

### Icon PNGs And Package

- `rline-icon-16-fallback.png`
- `rline-icon-32-fallback.png`
- `rline-icon-48-fallback.png`
- `rline-icon-64-fallback.png`
- `rline-icon-64-full-glyph-limited.png`, controlled contexts only.
- `rline-icon-128-full-glyph.png`
- Any required `256x256`, `512x512`, or platform-specific large icon exports.
- Windows `.ico` built from native fallback sizes.

### Metadata / QA Handoff

- Asset manifest listing source canvas, display size, anchor, allowed state, duration, settle frame, and reduced-motion frame.
- Alpha QA evidence confirming transparent RGBA, straight alpha, and zeroed hidden RGB.
- `1x` UI placement screenshots or board proof for tokens on event edges.
- `8x` nearest-neighbor inspection previews for pixel cleanliness.
- Explicit exclusion list confirming Rika contact sheets and Rika crops are not packaged.

## Final Pipeline Verdict

Rika generated material is valuable as visual research and candidate direction, but it stops before production. The exe should receive only native, transparent RGBA pixel redraws that pass alpha, scale, placement, motion, and identity QA.
