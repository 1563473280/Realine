# R!line C4 final logo / app icon system thinking

## Inputs read

- `C:\Users\ROG\Downloads\ChatGPT Image 2026年6月30日 23_31_50.png`
- `C:\Users\ROG\Desktop\Marginalia_Project\research\rline-visual-production\round-3\group-b-final-motion-pixel\B4_icon_fallback_pixel_spec_final_board.png`
- Requested `C4_icon_logo_system_refined_board.png` was not present at the provided path. I used `C3_logo_system_refined_board.png` from the same round-2 group as the nearest logo-system reference; the actual C4 files in that folder are Steam store screenshot assets.

No API key was used. Rika was not called. No secrets, env files, or credentials were read.

## Final recommendation

Do not directly ship the current concept image as the production app icon or exe icon. Use it as the visual direction for the brand master only: companion glyph, cyan halo, cyan exclamation, graphite linework, and cream tile warmth.

The production system should be split into two source families:

- Full companion glyph: use at 128px and above, especially app icon, splash, Steam large/library art, and brand moments.
- Exclamation fallback: use for 16px, 32px, and 48px Windows/taskbar/titlebar/dense UI sizes.

64px is the boundary. Keep two separate 64px sources:

- `64_fallback`: default for executable/icon stack and dense chrome.
- `64_full_glyph_limited`: allowed only on a controlled cream tile, never as the default transparent chrome icon.

## Size rules

- 16px: fallback only. Use a cyan exclamation, one broken halo cue, and a minimal graphite anchor. No face, hair, cross, tagline, or full R loop.
- 32px: fallback only. Add a small graphite R hint only if it stays crisp. Cyan exclamation remains dominant.
- 48px: fallback only. The R stem/bowl can become clearer, but the companion head still collapses into noise.
- 64px: dual source. Fallback remains default; limited full glyph may exist only as a cream-tile source.
- 128px and above: full glyph source. This is where the companion face, halo, hairpin/cross, and exclamation can carry the emotional identity.

## Cream tile vs transparent source

Cream tile context:

- The tile is part of the composition.
- Rounded square, soft cream fill, restrained inset border.
- Full glyph is acceptable at 128+ because the background gives it breathing room.
- Good for app icon, splash, Steam library, and brand-led surfaces.

Transparent source context:

- Must be straight transparent RGBA.
- No baked cream matte, color-key alpha, glow, shadow, checkerboard, or antialias haze.
- Use fallback for Windows titlebar/taskbar/Alt-Tab and dense internal UI.
- Transparent RGB under alpha should be controlled, preferably black/neutral, so edge pixels do not reveal light halos on dark chrome.

## Manual redraw requirement

Human redraw is required before shipping production icon assets.

The concept image is directionally strong but not a production master. Its linework is soft, anti-aliased, and too detailed for small sizes. The final app icon should be redrawn as native vector/shape source for large glyph exports, while fallback icons should be hand-authored per pixel size on exact transparent RGBA. Do not create the exe icon by downscaling the concept PNG.

The board I produced is a final decision/spec board, not a replacement for the final ICO source package. It defines the correct system and visual contract.

## EXE replacement risk

Replacing the old exe icon is not just swapping one PNG.

Main risks:

- Windows `.ico` packages need native layers, especially 16/32/48 and usually 256. If a single large PNG is scaled down, the taskbar and Explorer icon will blur.
- Windows icon cache and pinned taskbar shortcuts can show stale icons after the binary changes.
- Installer/uninstaller resources may retain the old icon if they are built separately from the app exe.
- App titlebar, Alt-Tab, taskbar, Explorer, Start menu, and file association contexts may use different icon layers.
- Transparent matte mistakes can create cream or white halos on dark Windows chrome.
- If the executable is signed, resource replacement after signing can invalidate the signature; icon resources should be baked before signing.

Recommended QA before release:

- Inspect 16/32/48 at 1x with nearest-neighbor enlargement.
- Test on light and dark Windows backgrounds.
- Verify Explorer large/small icons, taskbar pinned/unpinned states, Alt-Tab, titlebar, installer, and uninstaller.
- Clear Windows icon cache or test on a clean user profile before declaring the replacement complete.

## Output

- Board: `C:\Users\ROG\Desktop\Marginalia_Project\research\rline-visual-production\round-3\group-c-final-brand-steam\C4_logo_icon_system_final_board.png`
- Required size: 1920x1400 PNG
