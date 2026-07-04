# B4 Final Icon Fallback Pixel Spec

Agent: R!line Round 3 / Group B / Agent B4  
Board: `B4_icon_fallback_pixel_spec_final_board.png`  
Canvas: `1920 x 1400`

## Inputs Read

- `round-2/group-b-pixel-motion-refinement/B4_icon_fallback_identity_thinking.md`
- `round-2/group-c-brand-steam-refinement/C3_logo_system_refined_thinking.md`

No Rika call was made. No API key was read or written.

## Final Rule

R!line does not ship one scaled icon across every size. The full companion glyph is a brand mark for medium and large contexts; the small icon family is a separate native pixel redraw family. Every production icon size is drawn on its own exact transparent RGBA canvas, with transparent RGB cleared to zero, then inspected at `1x` and enlarged nearest-neighbor scale.

Do not downscale the original logo. Do not downscale Rika output. Do not paste RGB reference art into the icon export. Rika and source logo boards can only guide identity anchors.

## Identity Anchors

Keep across the fallback family:

- cyan exclamation as the primary read;
- one broken halo stroke above or around the mark;
- cream tile or app field supplied by the host UI, not baked into transparent favicon exports unless a platform specifically requires a tile;
- graphite `R` hint only when it helps recognition at the target size.

Drop from fallback sizes:

- face profile;
- hair strands;
- cross hairpin;
- silver sketch contours;
- tagline;
- full wordmark;
- any thin line that becomes gray noise at `1x`.

## Size Contract

| Size | Production family | Pixel content | Use cases | Hard limit |
| --- | --- | --- | --- | --- |
| `16x16` | fallback only | heavy cyan exclamation, 1 broken halo cue, optional 1-2 px graphite side stem only if it does not muddy the read | favicon, titlebar, tray, smallest Windows icon | no full glyph, no face, no `R` loop, no hair/cross |
| `32x32` | fallback only | cyan exclamation dominant, clearer broken halo, compact graphite `R` stem/hook allowed | taskbar, sidebar, compact nav, dense state icon | no full glyph, no character features |
| `48x48` | fallback only | same fallback family with more breathing room; `R` hint may become explicit but exclamation remains dominant | Windows taskbar practical anchor, app switcher, small launcher slots | no full glyph as default; full glyph still reads as texture |
| `64x64` | fallback default / full glyph limited | fallback is default for chrome; full glyph allowed only on controlled cream tile when the surrounding placement can carry brand context | app chrome, launcher previews, about/splash secondary mark | do not use full glyph in dense UI, taskbar, tray, or titlebar |
| `128x128+` | full glyph allowed | full companion glyph may show face, halo, cross, exclamation, and larger silhouette; fallback remains compact alternate | app icon source, splash/about, Steam library, press kit, large brand placements | still redraw/export native RGBA per target; do not scale tiny fallback upward as the only source |

## Per-Size Pixel Notes

### 16 px

Use the most reduced symbol. The exclamation should occupy the center column group and read before any other shape. The halo is a short broken stroke, not a ring. If a graphite stem is present, it should feel like a left support, not a second symbol.

### 32 px

Use fallback only. The mark can include a more legible broken halo and a small graphite `R` hint, but the cyan exclamation remains the first-read object. Avoid thin interior cuts.

### 48 px

Use fallback only. This is the last small-system size, so it should bridge from the stark 32 px mark to the 64 px family without introducing the companion face. Treat this as the Windows taskbar production anchor.

### 64 px

Use fallback by default. A limited full glyph may exist only for controlled brand contexts on a cream tile, where the face and halo can be understood without competing with system chrome. Keep two exports if needed: `64_fallback` and `64_full_glyph_limited`.

### 128 px And Up

Use the full companion glyph for expressive brand moments. The fallback can remain as a compact alternate for dense UI or small capsule bugs, but it should not replace the full glyph in splash, about, Steam library, or press-kit contexts.

## Production Redraw Requirements

- Create separate source art for `16`, `32`, `48`, `64`, and `128+` targets.
- Use transparent RGBA with straight alpha.
- Clear hidden RGB under fully transparent pixels to `#000000`.
- Draw at native target size; use nearest-neighbor only for inspection previews.
- Keep the host cream field separate from transparent icon exports unless the target platform requires a baked tile.
- QA at `1x` on light and dark UI backgrounds, then at `8x` for pixel cleanliness.
- Reject antialias fuzz, color-key alpha, checkerboard backgrounds, glow, gradient, shadow, white matte, purple/cyan fringe, and accidental Rika/logo downscale residue.

## Export Set

Required production families:

- `rline-icon-16-fallback.png`
- `rline-icon-32-fallback.png`
- `rline-icon-48-fallback.png`
- `rline-icon-64-fallback.png`
- `rline-icon-64-full-glyph-limited.png` for controlled cream-tile contexts only
- `rline-icon-128-full-glyph.png` and larger platform exports
- `.ico` package assembled from the native fallback sizes, not from a single scaled master

## Board Construction

`B4_icon_fallback_pixel_spec_final_board.png` is a production redraw spec board. It shows the size ladder from `16` through `128+`, labels fallback/full-glyph eligibility, visualizes native pixel redrawing with enlarged nearest-neighbor previews, and includes a QA rail that rejects direct scaling from Rika or the original logo.
