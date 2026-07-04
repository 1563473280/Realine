# C3 Logo System Refined

Agent: R!line Round 2 / Group C / C3  
Date: 2026-07-02  
Inputs read:

- Round 1 C2: `round-1/group-c-steam-brand/C2_logo_icon_application_*`
- Round 2 B4: `round-2/group-b-pixel-motion-refinement/B4_icon_fallback_identity_*`
- User logo source: `C:\Users\ROG\Downloads\ChatGPT Image 2026年6月30日 23_31_50.png`

## System Rule

R!line should not use one universal mark at every size. The full companion glyph is expressive and brand-rich, but it collapses below controlled medium sizes. The cyan exclamation is the durable identifier, so the system needs two production families:

1. Full companion glyph / full lockup for brand moments.
2. Exclamation fallback for system chrome, small UI, and low-pixel contexts.

## Mark Families

### Full glyph

Use for:

- Splash, about, credits, launcher, and onboarding brand moments.
- App icon at 128px+ when shown on a cream tile.
- Steam library art, large capsule, community assets, and press kit material.
- Any placement where the companion face, halo, cross, and exclamation can breathe.

Avoid for:

- Windows 16 / 32 / 48 taskbar icons.
- Titlebar favicon-scale marks.
- Sidebar tabs, dense lists, notifications, tray, or compact UI controls.
- Dark backgrounds unless a cream tile or dedicated light reverse version is supplied.

### Wordmark

Use for:

- Titlebar text lockup when height is 24px+.
- Steam small capsule when paired with a fallback mark at left.
- Header bars, store page metadata, and brand rows where text is meant to be read.

Rules:

- Do not include `WRITE YOUR WORLD.` in small capsule or titlebar usage.
- Keep the cyan exclamation as the wordmark accent.
- On dark surfaces, use a prepared light/reverse version instead of relying on the original gray strokes.

### Exclamation fallback

Use for:

- Windows taskbar 16 / 32 / 48.
- Titlebar mark below 24px.
- Sidebar icon, tray icon, loading mark, compact navigation, and dense UI states.
- Steam capsule icon bug when the capsule is too small for the full head.

Rules:

- Use a bold cyan exclamation as the primary read.
- Keep one broken halo stroke above it.
- Add a graphite `R` hint only when size allows; remove it at 16px if it muddies the silhouette.
- Redraw per size as transparent RGBA. Do not ship RGB downscales from the Rika reference or the original logo board.

## Size Decisions

- 16px: fallback only. Heavy cyan exclamation + minimal halo; no face, hair, cross, tagline, or full `R`.
- 32px: fallback only. Add clearer halo and optional graphite `R` stem/hint.
- 48px: fallback default. This is the Windows taskbar practical anchor; full glyph still reads as texture rather than identity.
- 64px: fallback preferred in app chrome; full glyph allowed only in controlled cream-tile brand contexts.
- 128px+: full glyph allowed; fallback remains a compact alternate.

## Steam Small Capsule

Recommended structure:

- Left: compact fallback mark in a cream tile or controlled field.
- Right: `R!line` wordmark only.
- Exclude tagline and full companion head.

Reason: the full head plus wordmark competes for space and loses line clarity. The fallback provides instant recognition, while the wordmark carries the title.

## Titlebar

Recommended structure:

- 16-20px titlebar mark: fallback only.
- 24px+ titlebar logo row: fallback mark + `R!line` wordmark.
- Full glyph should not be used in titlebar chrome.

## Production Note

The board is a refined system guide, not final platform export packaging. Final `.ico` / Steam art should be generated from native transparent RGBA sources per size, with 1x pixel QA and enlarged inspection.
