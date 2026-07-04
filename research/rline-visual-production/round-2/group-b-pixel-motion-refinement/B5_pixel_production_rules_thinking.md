# B5 Pixel Production Rules Thinking

Role: R!line Round 2 / Group B / Agent B5  
Output: production token board for pixel-state evidence  
Inputs read:

- `round-1/director_round1_review.md`
- `round-1/group-b-pixel-motion/B5_pixel_qa_selection_thinking.md`

No Rika call was made. No API key was read or written.

## Core Rule

Pixels are state evidence, not decoration. A pixel token may appear only when it proves that the writing system has done something: awakened at the caret, captured a margin idea, saved, recovered, snapped SRT timing, maintained line continuity, exported, or found a conflict. It must stay outside the active sentence, appear at the event edge, and settle quickly.

## Production Token Constants

Canvas and export:

- Final production assets must be transparent RGBA, straight alpha, with hidden RGB cleared in transparent pixels.
- Token source canvases: 16x16, 24x24, or 32x32 px.
- UI display size: 8-24 px for routine state evidence; 32 px maximum for rare recovery/export evidence.
- Use nearest-neighbor scaling only. No blur, antialiasing, glow bloom, gradient, baked paper background, drop shadow, or checkerboard transparency.

Placement:

- Caret wake: 4-8 px from the caret, on the margin side, never crossing the active sentence glyphs.
- Save/capture: page margin or lower page edge, aligned to the existing status spine.
- Recovery: bottom status edge or restore gutter, never as a modal badge.
- SRT snap/timing: beside the timing edge or vertical timeline tick, not inside subtitle text.
- Line continuity: on the cyan line path or right spine node, not as wallpaper.
- Export/conflict: right state spine or compact status gutter.

Timing:

- Wake / capture / snap: visible motion 120-240 ms, then a static rest mark for 400-800 ms.
- Save: pulse 160-240 ms, static confirmation 600-1200 ms, then fade or return to idle spine.
- Recovery: path pulse 300-500 ms, settle 800-1600 ms.
- Conflict: static until resolved, but must remain small and non-modal.
- Reduced motion: replace motion with the final static state frame.

Color:

- Cream remains the field, not part of the token bitmap.
- Graphite defines structure.
- Silver marks archived/restored infrastructure.
- Halo Cyan marks motion, snap, save, and active path.
- Blue appears only for awakening, cursor, and deep-flow focus.
- Warm amber is reserved for conflict/attention only; never for celebration.
- Red is banned for normal save/recovery and reserved only for destructive/error states.

## State-To-Token Map

| State | Token | Size | Position | Motion | Asset Status |
| --- | --- | --- | --- | --- | --- |
| Idle saved | two graphite/silver spine cells | 8-12 px | right state spine | none | redraw native |
| Cursor awakened | offset blue/cyan side pixel plus graphite insertion stem | 12-16 px | outside active sentence near caret | 120-180 ms side-pixel wake | Round 1 `cursor_awaken_bit` is experiment-only; redraw transparent, less crosshair-like |
| Capture saved | paper-corner glint with one cyan confirmation pixel | 16-24 px | page margin or lower page edge | 160-240 ms glint, then rest | Round 1 `capture_glint` is viable candidate/reference; redraw transparent RGBA |
| Autosave committed | cyan dot joins graphite spine cell | 8-16 px | right state spine | 160-240 ms pulse | redraw native |
| Recovery available | graphite/silver thread with cyan lead pixel | 24-32 px | bottom status edge or restore gutter | 300-500 ms path pulse | Round 1 `recovery_thread` and Round 2 `recover_margin_thread_refined` are candidates; redraw transparent RGBA |
| Recovery complete | thread rejoins line, cyan pixel settles to silver | 24-32 px | bottom status edge | 300-500 ms join, 800-1600 ms settle | redraw native from candidate direction |
| SRT snap | single side notch / two-pixel role bead | 12-20 px | next to SRT timing edge | 100-160 ms tick lock | Round 2 `srt_snap_tick_minimal` is candidate; old `srt_role_tick_stack` must be redrawn simpler |
| Line continuity | cyan line through one square node | 12-20 px | on line path or state spine | 160-240 ms pass-through pulse | Round 2 `line_continuity_node` is candidate/reference |
| Export ready | graphite bracket plus cyan terminal pixel | 16-24 px | right spine/export gutter | 160-240 ms confirm pulse | redraw native |
| Conflict / overlap | amber notch with graphite edge | 12-16 px | affected timing edge or right spine | static or one 160 ms pulse | redraw native; no warning triangle |

## Hard Bans

Do not use pixel assets when:

- the active sentence would be covered, moved, resized, or visually demoted;
- the pixel is only texture, wallpaper, confetti, sparkle, nostalgia, or retro dressing;
- the mark reads as mascot, anime face, cyber/neon UI, debug axis, reticle, crosshair, toolbar icon, or notification badge;
- the token includes readable letters, pixel body text, fake UI copy, or black game-console panels;
- transparency is baked, color-keyed, checkerboarded, or hiding matte/fringe pixels;
- more than one state token competes for attention in the same local area;
- the cue cannot be understood at 1x UI scale.

## Candidate Handling

Round 1 and Round 2 Rika outputs can be shown on boards as direction candidates only. They are not production-pass sprites because they still require local transparent RGBA redraw, hidden-RGB cleanup, exact sizing, and by-eye QA. The current production board labels each reused Rika example as `CANDIDATE / redraw transparent`.

Candidate decisions carried forward:

- Keep `capture_glint` as the main save/capture direction.
- Keep `recovery_thread` / `recover_margin_thread_refined` as recovery direction.
- Use `cursor_awaken_bit` only as a cautious experiment; redraw to avoid crosshair reading.
- Do not carry `srt_role_tick_stack` forward; replace with a single restrained timing notch or two-pixel role bead.
- Use `srt_snap_tick_minimal` and `line_continuity_node` as Round 2 candidates, pending transparent production redraw.

## Board Composition

The PNG board is a visual production token board with four working zones:

1. Header rule and production constants.
2. State mapping rows with drawn production-token examples.
3. Candidate strip showing real Round 1/2 Rika examples clearly marked as candidate/reference.
4. Prohibited examples showing pixel wallpaper, crosshair/debug axis, notification badge, and active-sentence overlap.

The board is intended to be executable by UI, motion, and asset-production agents: each state has a token shape, size, color role, location, duration, and ban rule.
