# C1 Steam Hero Screenshot Board Thinking

Agent: C1, Group C - Steam Brand  
Round: R!line Visual Production Round 1  
Output board: `C1_steam_hero_board.png`

## Goal

Make a Steam-facing first-screen image that reads as a real product screenshot, not a generic productivity landing page. The image should show why R!line is keyboard-first and format-aware within the first few seconds of looking at it.

## Inputs Read

- Group A product-surface boards, especially `A5_keyboard_focus_board.png`, for the editor focus rule: the current line stays stable while keyboard layers move around it.
- Group B pixel-motion boards, especially `B3_srt_timeline_pixel_board.png`, for the SRT time object: role lanes, snap points, and 0.1s nudging.
- Local Round 1 Rika batch assets, used only as embedded pixel-state evidence. No Rika call was made and no API key was read or written.

## Visual Thesis

Steam should see a working writing instrument at first glance:

- A real desktop writing surface in the center.
- A keyboard command layer that proves control without covering the sentence.
- A multi-format rail showing MD, TXT, JSON, and SRT as native writing surfaces.
- A lower SRT timeline showing text with time attached.
- Pixel-state marks that mean save, focus, recovery, and timing, not decoration.

The slogan is intentionally short: **Write without losing the line.** It describes both the creative promise and the UI rule.

## Composition

Canvas: `1920 x 1080`.

The board uses a Steam capsule-like hero layout:

- Warm off-white paper desktop background so it does not become another dark productivity SaaS screen.
- A large R!line app window, angled only through light/shadow rather than fake perspective.
- A left format rail with keyboard slot hints.
- A central editor with the active line bracketed, cursor-visible, and unobscured.
- A compact command palette floating above the editor, with selected command and shortcut hints.
- A right status spine using pixel cells and small embedded Rika-derived state sprites.
- A lower SRT timeline with second ticks, role lanes, overlap blocks, and timing controls.
- A small top-right Steam-style promise line instead of feature-heavy marketing copy.

## Palette

The palette is mixed and warm:

- Paper field: `#efe7d4`
- Window shell: `#20272a`
- Editor surface: `#f9f3e4`
- Ink: `#273033`
- Focus amber: `#d99a38`
- Timing cyan: `#21a8b7`
- Save green: `#6fa884`
- Warning coral: `#c95c52`
- Role purple: `#9077b8`

This keeps the image usable for Steam while avoiding both a large dark game look and a bland SaaS landing-page hero.

## Product Evidence

The screenshot shows concrete features rather than claims:

- Keyboard slot rail: `Ctrl+1 MD`, `Ctrl+2 TXT`, `Ctrl+3 JSON`, `Ctrl+4 SRT`.
- Active writing sentence: "The line stays here while every layer moves."
- Command palette: jump, switch surface, export, recover.
- SRT block: `00:12.4 -> 00:15.1`, with `-0.1s`, `+0.1s`, `+1.0s`, and snap controls.
- Pixel spine labels: save, focus, recover, srt.
- Timeline role lanes: R!line, Narrator, Margin.

## Rika / Asset Note

The PNG uses local pixel assets from `assets/round1_rika_batch` as tiny state stamps inside the app surface. This is asset reuse, not generation. No Rika process was called, and no API key was accessed.

## Steam Direction

This should function as a hero screenshot board for future store work:

- It has a readable product title and a single line of positioning.
- It is screenshot-first, not mascot-first.
- It shows the software being used.
- It gives future capsule/key-art designers concrete visual anchors: line focus, format rail, pixel state spine, and SRT timeline.
