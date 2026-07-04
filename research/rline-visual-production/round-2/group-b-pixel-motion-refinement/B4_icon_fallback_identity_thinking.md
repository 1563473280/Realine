# B4 Icon Fallback / Small Pixel Identity

Agent: R!line Round 2 / Group B / B4  
Date: 2026-07-02  
Inputs:

- User logo source: `C:\Users\ROG\Downloads\ChatGPT Image 2026年6月30日 23_31_50.png`
- Round 2 Rika candidate: `assets/round2_rika_batch/icon_exclamation_fallback/rika_output_1.png`
- Round 1 director review: `round-1/director_round1_review.md`
- C2 logo board/thinking: `round-1/group-c-steam-brand/C2_logo_icon_application_*`

## Read From Round 1

The director review names the core issue clearly: the full companion glyph is charming at large sizes, but too complex at 16/32px. Round 2 should make a simplified fallback based on the exclamation mark and one cyan line, while preserving the full glyph for splash, about page, Steam library art, and large branding.

C2 already identified the same failure mode: side face, hair strands, cross mark, halo, and exclamation all compete in the tiny icon. At 32px the glyph starts to paste together; at 16px it becomes pale gray noise with a cyan speck. The strongest surviving identifier is the cyan exclamation, followed by the halo fragment.

## Identity Anchors

Keep:

- Cyan exclamation as the primary small-size identity.
- One broken halo stroke, not a full thin ring.
- Optional graphite `R` hint when the pixel budget allows it.
- Cream tile / quiet field, so the cyan remains a motion/state accent rather than neon branding.

Drop at small sizes:

- Face profile.
- Hair interior lines.
- Cross hairpin.
- Tagline or secondary text.
- Thin silver sketch strokes.

## Size Decisions

### 16px

Use fallback only.

The full companion glyph loses almost all semantic information. The cyan survives, but face/hair/halo become blur. The native fallback should be hand-redrawn: a heavy cyan exclamation, 2px broken halo stroke, and at most a minimal graphite left stem. Do not use the Rika RGB candidate directly as production art.

### 32px

Use fallback only.

The full glyph is still too busy. The fallback can add a readable `R` hint and a clearer broken halo, but the exclamation remains dominant. This is the taskbar/sidebar minimum.

### 64px

Fallback preferred; full glyph limited.

The full glyph becomes recognizable again, but only in controlled cream-tile contexts. For system chrome, sidebar, tab, or small app UI identity, the fallback is cleaner and more consistent. Use full glyph only when the surrounding placement already supports brand reading.

### 128px

Full glyph allowed; fallback remains an alternate.

At 128px the companion silhouette, halo, cross, and exclamation can all read. Use full glyph for app icon, splash/about, Steam library art, and larger brand placements. The fallback remains useful for dense UI, monochrome-adjacent states, loading marks, or places where a compact identity is better than a character glyph.

## Production Guidance

This board is a decision and redraw guide, not a final icon export set. Both provided sources are RGB images. Production icons should be redrawn as native transparent RGBA per size, with transparent RGB zeroed and nearest-neighbor QA at 1x and enlarged inspection.

Recommended source set:

- `16px`: native fallback redraw.
- `32px`: native fallback redraw.
- `64px`: native fallback redraw as default; full glyph only for controlled brand moments.
- `128px+`: full companion glyph for brand/app icon, fallback as compact alternate.

## Output

- Board: `B4_icon_fallback_identity_board.png`
