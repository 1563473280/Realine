# R!line Pixel Landing Agent 4 Production Plan

Date: 2026-07-02

Role: R!line pixel asset landing analysis Agent 4

Scope: propose a real one-week production plan for a first batch of shippable pixel assets. This plan does not call Rika, does not read or write API keys, and treats all previous generated images as reference only.

## 0. Production Decision

R!line should not ship pixel art as decoration. Pixel assets are small pieces of state evidence at the edge of a quiet writing instrument.

Final rule:

```text
Generated/reference image -> reference only
Production asset -> native redraw on exact canvas
Export -> transparent RGBA, nearest-neighbor checked at 1x
```

The first real batch should produce four asset families:

1. UI token assets for focus, save, recovery, snap, continuity, export, and conflict states.
2. App icon fallback assets for Windows/taskbar/titlebar/dense UI sizes.
3. SRT role and timeline marks for time-aware writing.
4. Steam/capsule decorative larger art elements for store and brand surfaces.

## 1. One-Week Execution Plan

### Day 1 - Lock Specs And Templates

Goal: remove ambiguity before pixel drawing starts.

Tasks:

- Create the production asset brief from the final synthesis, B3 token sheet, and C4 icon system.
- Freeze palette roles:
  - Transparent: `#00000000`
  - Cream field: `#F5EEDC`, app/brand surface only, never baked into transparent token pixels
  - Graphite: `#2C3034`
  - Silver: `#9CA3A8`
  - Halo cyan: `#25D6D2`
  - Flow blue: `#4A7DFF`
  - Warm amber: `#D99A2B`
- Create exact canvas templates for `16x16`, `24x24`, `32x32`, `48x48`, `64x64`, `128x128`, `256x256`, and Steam/capsule source canvases.
- Define baseline positions for UI edge placement:
  - caret margin edge
  - right state spine
  - lower page edge/recovery gutter
  - SRT timing edge
  - Steam capsule safe zones
- Prepare QA comparison sheets with 1x, 2x, 4x, and 8x nearest-neighbor previews.

Day 1 deliverables:

- `docs/asset_brief.md`
- `docs/palette_and_motion_contract.md`
- `templates/*.aseprite` or `templates/*.png`
- first `manifest_source.csv`

### Day 2 - UI Token Native Pixel Masters

Goal: produce the first real UI token set as native transparent pixels.

Assets:

- `focus`
- `save`
- `recover`
- `snap`
- `continuity`
- `export`
- `conflict`

Tasks:

- Draw one static master for each token at its source size.
- Draw optional two-frame or three-frame proof states only where motion is allowed.
- Keep all pixels transparent outside the token body.
- Verify that no token contains baked cream, glow, shadow, blur, checkerboard, or hidden matte.
- Place each token on a real UI mock strip at 1x to verify it does not touch active sentence glyphs.

Day 2 deliverables:

- `src/ui_tokens/*.aseprite`
- `exports/ui_tokens/png/*.png`
- `exports/ui_tokens/previews/*_1x_contact.png`

### Day 3 - SRT Role And Timeline Marks

Goal: make SRT marks feel like writing-time evidence, not video-editor chrome.

Assets:

- snap notch
- snap lock mark
- role bead A/B/C/D
- active block edge
- overlap offset mark
- empty valid block mark
- collision/conflict timing notch

Tasks:

- Draw SRT marks on `16x16` or `24x24` transparent canvases.
- Make role marks distinguishable by shape and order, not color alone.
- Keep cyan only for active/snap confirmation.
- Use warm amber only for conflict/attention.
- Test marks on dark text, cream surface, and SRT lane mockups.
- Verify that snap marks do not read as crosshairs, targeting reticles, or video timeline handles.

Day 3 deliverables:

- `src/srt_marks/*.aseprite`
- `exports/srt_marks/png/*.png`
- `exports/srt_marks/previews/srt_lane_contact_1x.png`

### Day 4 - App Icon Fallback Package

Goal: produce crisp small-size icon sources before any large glyph export.

Assets:

- `16_fallback`
- `32_fallback`
- `48_fallback`
- `64_fallback`
- `64_full_glyph_limited`
- `128_full_glyph`
- `256_full_glyph`

Tasks:

- Redraw fallback icons by hand at each exact size.
- Use cyan exclamation as the dominant fallback identity.
- Add only minimal graphite anchor/R cue where it remains legible.
- Do not downscale the concept PNG.
- Do not use the full companion glyph below `64_full_glyph_limited`.
- Build a test `.ico` package only after native layers pass inspection.
- Preview on light and dark Windows backgrounds, titlebar context, taskbar context, Explorer small icon, Explorer large icon, and Alt-Tab.

Day 4 deliverables:

- `src/app_icon/fallback/*.aseprite`
- `src/app_icon/full_glyph/*.svg` or vector/shape master for 128+
- `exports/app_icon/png/*.png`
- `exports/app_icon/ico/rline_test.ico`
- `exports/app_icon/previews/windows_icon_contexts.png`

### Day 5 - Steam/Capsule Decorative Larger Art Elements

Goal: produce larger brand elements that support Steam pages without replacing product screenshots.

Asset types:

- continuity line segment
- quiet cyan node
- broken halo fragment
- companion-glyph large crop for 128+ contexts only
- capsule edge ornament
- screenshot caption divider
- library capsule accent strip

Tasks:

- Draw or vector-build large decorative art from the same palette and continuity-line rules.
- Keep product screenshots as the first visual priority.
- Use larger art only for Steam capsule/key art, library art, trailer interstitials, splash, and large brand moments.
- Do not make a pixel wallpaper, looping cyan field, or fake game-art scene.
- Export large assets with transparent and cream-tile variants where appropriate.
- Check Steam capsule safe-zone readability at reduced sizes.

Day 5 deliverables:

- `src/steam_capsule/decorative/*.aseprite`
- `src/steam_capsule/decorative/*.svg`
- `exports/steam_capsule/png/*.png`
- `exports/steam_capsule/previews/capsule_safezone_contact.png`

### Day 6 - Packing, Manifests, And Integration Previews

Goal: turn individual art into a usable package.

Tasks:

- Pack UI token sheets and SRT mark sheets with deterministic ordering.
- Build per-family manifests with canvas size, display size, color roles, allowed placement, motion duration, reduced-motion behavior, and disabled use.
- Export contact sheets for engineering review.
- Build app UI preview strips:
  - current sentence focus
  - save proof on right spine
  - recovery gutter
  - SRT snap and lock
  - export ready
  - conflict timing edge
- Build Steam preview sheet showing screenshot-first layout with decorative art limited to brand edges.

Day 6 deliverables:

- `exports/manifests/ui_tokens.json`
- `exports/manifests/srt_marks.json`
- `exports/manifests/app_icon.json`
- `exports/manifests/steam_capsule.json`
- `exports/atlases/rline_ui_tokens_16_24_32.png`
- `exports/atlases/rline_srt_marks_16_24.png`
- `exports/previews/product_context_contact.png`
- `exports/previews/steam_context_contact.png`

### Day 7 - QA, Fix Pass, And Handoff Freeze

Goal: ship a production-ready first asset package, not a concept board.

Tasks:

- Run technical QA on every exported PNG.
- Run by-eye QA at 1x in the real app contexts.
- Fix all alpha, matte, canvas, or legibility failures.
- Freeze accepted files with versioned names.
- Write final handoff notes for implementation and packaging.
- Mark any incomplete item as `REVISE`, not `PASS`.

Day 7 deliverables:

- `handoff/README.md`
- `handoff/rline_pixel_assets_manifest.json`
- `handoff/qa_report.md`
- `handoff/contact_sheets/*.png`
- `handoff/assets/...`

## 2. Asset Family Specifications

### 2.1 UI Token Assets

Purpose: state evidence at event edges. These are not decorative icons.

Production list:

| ID | Token | Source canvas | Display size | Motion window | Placement |
| --- | --- | --- | --- | --- | --- |
| `focus` | offset side-pixel wake plus graphite insertion stem | `16x16` | `12-16 px` | `120-180 ms` | caret margin edge |
| `save` | cyan commit pixel joins graphite/silver spine cell | `16x16` | `8-16 px` | `160-240 ms` | right state spine/lower page edge |
| `recover` | margin thread rejoining graphite/silver line | `32x32` | `24-32 px` | `300-500 ms` | bottom recovery gutter |
| `snap` | side notch or two-pixel bead locking to tick | `16x16` or `24x24` | `12-20 px` | `100-160 ms` | SRT timing edge |
| `continuity` | cyan line passing through graphite/silver node | `24x24` | `12-20 px` | `160-240 ms` | existing line path/right spine |
| `export` | terminal bracket with cyan ready pixel | `24x24` | `16-24 px` | `160-240 ms` | right export gutter |
| `conflict` | warm amber notch with graphite edge | `16x16` | `12-16 px` | static or one `160 ms` proof | affected timing edge/state spine |

Rules:

- No token may move, blur, dim, scale, cover, or push active text.
- Reduced motion gets the final static token immediately for the same settle window.
- State may not be communicated by color alone.
- Blue is for focus/deep-flow evidence only.
- Cyan appears when state changes, then settles.
- Amber is for conflict/attention, not normal save/recovery.

### 2.2 App Icon Fallback Assets

Purpose: crisp executable, taskbar, titlebar, Alt-Tab, Explorer, and dense UI identity.

Production list:

| Size | Source | Default use |
| --- | --- | --- |
| `16x16` | fallback only | titlebar, dense UI, small Explorer |
| `32x32` | fallback only | taskbar/shell small contexts |
| `48x48` | fallback only | Windows icon layer |
| `64x64` | fallback default | app chrome, dense brand surfaces |
| `64x64` | full glyph limited | cream-tile-only controlled surface |
| `128x128` | full glyph | app icon large, splash, brand surface |
| `256x256` | full glyph | `.ico` high layer, installer, store contexts |

Rules:

- 16/32/48 are native pixel redraws, never downscales.
- The fallback identity is cyan exclamation plus minimal graphite anchor.
- The companion/full glyph starts at 128px and above.
- `64_full_glyph_limited` is not the default executable chrome icon.
- Transparent icon layers must not carry cream or white matte halos.
- Icon resources must be baked before code signing.

### 2.3 SRT Role And Timeline Marks

Purpose: time-aware writing marks that stay attached to the writing task.

Production list:

| ID | Source canvas | Function |
| --- | --- | --- |
| `srt_snap_notch` | `16x16` | boundary snap confirmation |
| `srt_snap_lock` | `16x16` or `24x24` | snap stop until next explicit key press |
| `srt_role_a` | `16x16` | role bead, shape A |
| `srt_role_b` | `16x16` | role bead, shape B |
| `srt_role_c` | `16x16` | role bead, shape C |
| `srt_role_d` | `16x16` | role bead, shape D |
| `srt_active_edge` | `24x24` | active block front edge |
| `srt_overlap_offset` | `24x24` | stacked/colliding block offset |
| `srt_empty_block` | `16x16` | valid empty block marker |
| `srt_conflict_notch` | `16x16` | collision/attention mark |

Rules:

- Role colors help distinguish speakers but cannot carry meaning alone.
- Active block stays frontmost; other blocks offset behind it.
- Snap marks sit beside ticks, outside subtitle text.
- Avoid video-editor handles, playhead-heavy design, reticles, and crosshairs.
- Empty blocks are valid and need a quiet mark, not an error state.

### 2.4 Steam/Capsule Decorative Larger Art

Purpose: brand memory for store surfaces while keeping the product-first screenshot order.

Production list:

| ID | Suggested source | Use |
| --- | --- | --- |
| `steam_continuity_line_segment` | vector or large pixel source | capsule edge, screenshot divider |
| `steam_cyan_node_large` | `128+` pixel/vector | continuity event accent |
| `steam_halo_fragment` | vector/shape source | capsule/key art support |
| `steam_companion_crop_large` | `256+` source | large brand-only context |
| `steam_caption_divider` | vector or `64+` pixel source | screenshot text/caption system |
| `steam_library_accent_strip` | wide vector/pixel source | Steam library/capsule edge |

Rules:

- The first Steam screenshot remains the quiet writing surface.
- Large art may be more memorable than app UI, but still restrained.
- Do not let cyan line become wallpaper.
- Do not use full companion glyph below 128px.
- Do not imply R!line is a game, VN tool, or video editor.
- Use decorative art around screenshots, not over the writing surface.

## 3. Proposed Directory Structure

Recommended output root:

```text
rline-pixel-assets/
  docs/
    asset_brief.md
    palette_and_motion_contract.md
    production_notes.md
  references/
    rika_reference_only/
    round_boards_reference_only/
  templates/
    token_16.png
    token_24.png
    token_32.png
    icon_16.png
    icon_32.png
    icon_48.png
    icon_64.png
    icon_128.png
    icon_256.png
  src/
    ui_tokens/
    srt_marks/
    app_icon/
      fallback/
      full_glyph/
    steam_capsule/
      decorative/
      layouts/
  exports/
    ui_tokens/
      png/
      frames/
      previews/
    srt_marks/
      png/
      frames/
      previews/
    app_icon/
      png/
      ico/
      previews/
    steam_capsule/
      png/
      previews/
    atlases/
    manifests/
  qa/
    reports/
    contact_sheets/
    failed/
  handoff/
    README.md
    rline_pixel_assets_manifest.json
    assets/
    contact_sheets/
```

Rules:

- `references/` is never an export source.
- `src/` contains editable masters.
- `exports/` contains generated deliverables.
- `qa/failed/` keeps rejected outputs for traceability.
- `handoff/` contains only assets that passed QA.

## 4. Naming Convention

Use lowercase ASCII, stable family prefixes, and explicit sizes.

Pattern:

```text
rline_{family}_{asset}_{state}_{size}_{frame}_{version}.{ext}
```

Fields:

- `family`: `ui`, `srt`, `icon`, `steam`
- `asset`: semantic asset name, e.g. `save`, `snap_notch`, `fallback`, `halo_fragment`
- `state`: `static`, `enter`, `settle`, `lock`, `active`, `conflict`, `tile`, `transparent`
- `size`: `16`, `24`, `32`, `48`, `64`, `128`, `256`, or `wide`
- `frame`: `f00`, `f01`, `f02`, or `na`
- `version`: `v001`, `v002`, etc.

Examples:

```text
rline_ui_save_enter_16_f00_v001.png
rline_ui_save_settle_16_f01_v001.png
rline_ui_recover_static_32_na_v001.png
rline_srt_snap_notch_lock_16_na_v001.png
rline_srt_role_a_static_16_na_v001.png
rline_icon_fallback_static_16_na_v001.png
rline_icon_full_glyph_tile_128_na_v001.png
rline_steam_halo_fragment_transparent_256_na_v001.png
rline_steam_caption_divider_transparent_wide_na_v001.png
```

Atlas names:

```text
rline_atlas_ui_tokens_16_24_32_v001.png
rline_atlas_srt_marks_16_24_v001.png
```

Manifest names:

```text
rline_manifest_ui_tokens_v001.json
rline_manifest_srt_marks_v001.json
rline_manifest_app_icon_v001.json
rline_manifest_steam_capsule_v001.json
```

## 5. Export Formats

### UI Tokens

- Source: `.aseprite` preferred; `.png` source template acceptable for manual pixel editors.
- Export: transparent `.png`, straight alpha.
- Optional animation: separate frame PNGs plus compact sprite atlas.
- Preview: nearest-neighbor contact sheets at 1x/2x/4x/8x.

Required:

```text
PNG RGBA
transparent RGB cleared to #000000 where alpha = 0
no palette-index fake transparency
no antialiasing
no fractional scale
```

### App Icon

- Source:
  - fallback sizes: native pixel masters per size
  - 128+ full glyph: vector/shape master plus inspected raster exports
- Export:
  - `.png`: 16, 32, 48, 64, 128, 256
  - `.ico`: native layers, not one scaled bitmap
- Preview:
  - Windows light/dark background contact sheet
  - taskbar/titlebar/Alt-Tab/Explorer context sheet

### SRT Marks

- Source: `.aseprite` or native transparent `.png` masters.
- Export: transparent `.png`, plus optional atlas.
- Preview: SRT lane mock at 1x with role, snap, lock, overlap, empty block, and conflict examples.

### Steam/Capsule Art

- Source: `.aseprite`, `.svg`, or layered design file depending on asset.
- Export:
  - transparent `.png` for decorative overlays
  - cream-tile `.png` only where the tile is intentionally part of composition
  - `.svg` for scalable line/divider elements when renderer supports it
- Preview:
  - Steam capsule safe-zone contact sheet
  - screenshot-first gallery mock

## 6. QA Checklist

### Technical QA

- [ ] File opens as real RGBA.
- [ ] Canvas size exactly matches spec.
- [ ] Transparent pixels have alpha `0`.
- [ ] Hidden RGB under fully transparent pixels is cleared or neutral.
- [ ] No white/cream/purple matte edge.
- [ ] No checkerboard, color-key, baked background, glow, shadow, blur, or gradient.
- [ ] No anti-aliased half-pixel curves in small pixel tokens.
- [ ] Nearest-neighbor scaling only.
- [ ] Token stays inside canvas and has no stray pixels.
- [ ] Atlas grid order matches manifest.
- [ ] File name matches naming convention.
- [ ] Manifest entry exists for every exported asset.

### Product-Context QA

- [ ] Current sentence remains strongest visual object.
- [ ] Layout shift is `0 px`.
- [ ] Token never overlaps active text.
- [ ] Motion appears only at event edges.
- [ ] Reduced-motion state shows final static token.
- [ ] State is not communicated by color alone.
- [ ] Focus token reads as focus, not target/crosshair.
- [ ] Save token reads as commit/proof, not celebration.
- [ ] Recovery token reads as rejoin/restore, not flourish.
- [ ] SRT snap reads as lock/snap, not video editor playhead.
- [ ] Conflict reads as attention, not destructive error.

### Icon QA

- [ ] 16/32/48 fallback icons are native, not downscaled.
- [ ] 64 fallback remains default for executable/dense chrome.
- [ ] Full companion glyph is only used at 128+ or controlled `64_full_glyph_limited`.
- [ ] Transparent icon layers have no cream/white halo on dark chrome.
- [ ] `.ico` contains native layers.
- [ ] Explorer small/large, taskbar pinned/unpinned, Alt-Tab, titlebar, installer, and uninstaller contexts are checked.
- [ ] Icon resources are baked before signing.
- [ ] Test includes a clean Windows profile or cleared icon cache.

### Steam/Capsule QA

- [ ] First screenshot remains product-first.
- [ ] Decorative art does not cover writing content.
- [ ] Cyan line does not become wallpaper.
- [ ] Capsule remains readable at Steam reduced sizes.
- [ ] Store art does not imply a game, VN tool, AI chat app, or video editor.
- [ ] Large companion/glyph art is absent below 128px contexts.

### Handoff QA

- [ ] Every asset is `PASS`, `REVISE`, or `REFERENCE_ONLY`.
- [ ] No `REFERENCE_ONLY` asset is present in `handoff/assets/`.
- [ ] Contact sheets include 1x views.
- [ ] Engineering manifest includes placement, display size, motion duration, reduced-motion behavior, and disabled-use notes.
- [ ] No API key, secret, environment file, or credential appears anywhere in the asset package.

## 7. API Usage Decision

This one-week production batch does not need further API generation. The existing research already provides enough direction for silhouettes, palette, timing, and meaning. Calling Rika or another image API now would add review load without producing shippable pixels.

If an API is used later, it should be limited to reference exploration only:

```text
API output status: REFERENCE_ONLY
Allowed use: silhouette, mood, composition, motion idea
Blocked use: direct crop, direct downscale, final PNG, icon layer, atlas cell, production source
Required next step: native redraw on exact transparent RGBA canvas
```

Any future API/reference candidate must record:

```text
provider
tool_or_workflow
workflow_url_or_version
model_names
model_versions
prompt
negative_prompt
seed
input_reference_paths
output_paths
license_or_terms
cost_or_credits
operator_notes
```

Security and provenance rules:

- Do not store API keys in the project tree.
- Do not read secrets or environment files for visual production planning.
- Do not treat a provider's transparent preview as proof of clean alpha.
- Do not promote a generated candidate to production without native redraw, alpha inspection, manifest entry, and by-eye 1x QA.

Recommended stance for the first asset batch:

```text
Continue API: No, not for this week.
Use existing Rika outputs: reference only.
Production route: hand-authored native pixels + deterministic export/QA.
```

## 8. Minimum Successful Batch

The week is successful if the team finishes this first production batch:

- 7 UI token masters with PNG exports and context previews.
- 10 SRT marks with PNG exports and lane previews.
- 7 app icon source layers with PNG exports and one test `.ico`.
- 6 Steam/capsule decorative elements with safe-zone previews.
- 4 manifests and one consolidated handoff manifest.
- One QA report proving transparency, sizing, legibility, reduced-motion handling, and product-context placement.

Anything that fails the checklist should be marked `REVISE` and excluded from handoff rather than shipped as a weak asset.
