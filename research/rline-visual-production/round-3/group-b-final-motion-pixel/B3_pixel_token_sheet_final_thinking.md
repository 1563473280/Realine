# B3 Final Pixel Token Sheet

Agent: R!line Round 3 / Group B / Agent B3  
Board: `B3_pixel_token_sheet_final_board.png`  
Canvas: 1920 x 1400

## Inputs Read

- `round-2/group-b-pixel-motion-refinement/B1_round2_rika_asset_qa_thinking.md`
- `round-2/group-b-pixel-motion-refinement/B5_pixel_production_rules_thinking.md`
- `round-3/group-b-final-motion-pixel/B1_motion_contract_final_thinking.md`

No Rika call was made. No API key was read or written.

## Final Rule

Pixel tokens are final production state evidence, not decorative assets. Round 1 and Round 2 Rika outputs may guide silhouette, timing, and meaning, but every production token must be redrawn as native transparent RGBA pixels on exact source canvases. Candidate Rika art is `REFERENCE_ONLY` until locally redrawn, alpha-cleaned, packed, and QA-approved.

## Production Constants

- Source canvases: `16x16`, `24x24`, or `32x32` px, transparent RGBA, straight alpha.
- Transparent pixels: hidden RGB cleared to zero.
- Scaling: nearest neighbor only.
- Routine display size: `8-24 px`; recovery/export maximum `32 px`.
- Layout shift: `0 px`.
- Placement: event edge only, never over active sentence glyphs.
- Motion: routine proof `100-240 ms`; recovery proof `300-500 ms`; no routine loops.
- Reduced motion: show the final static token for the same settle window.
- Banned rendering: blur, antialiasing, glow, gradient, shadow, checkerboard, baked cream background, color-key alpha, confetti, wallpaper pixels, reticles, badges.

## Palette

| Role | Hex | Use |
| --- | --- | --- |
| Transparent | `#00000000` | final token background only |
| Cream field | `#F5EEDC` | app surface only, never baked into token pixels |
| Graphite | `#2C3034` | structural stems, brackets, token bodies |
| Silver | `#9CA3A8` | restored/archived/infrastructure pixels |
| Halo cyan | `#25D6D2` | save, snap, active path, confirmation pixel |
| Flow blue | `#4A7DFF` | focus and cursor/deep-flow evidence only |
| Warm amber | `#D99A2B` | conflict/attention only |

## Final State Tokens

| State | Production token | Canvas / display | Color roles | Position | Duration | Candidate Rika asset | Production redraw | Disabled use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Focus | offset side-pixel wake plus short graphite insertion stem | `16x16` source, display `12-16 px` | graphite stem, flow blue wake pixel, optional cyan settle pixel | caret margin edge, `4-8 px` outside active sentence | `120-180 ms`, settle `400-800 ms` | Round 1 `cursor_awaken_bit` is experiment/reference only; avoid crosshair read | redraw native small token with asymmetric side pixel and no target/cross axis | do not place inside text, animate caret geometry, or use blue as ambient decoration |
| Save | cyan dot joins a graphite/silver spine cell | `16x16` source, display `8-16 px` | graphite cell, silver rest pixel, cyan commit pixel | right state spine or lower page edge | `160-240 ms`, settle `600-1200 ms` | Round 1 `capture_glint` can guide capture/save direction | redraw transparent RGBA; simplify glint into one confirmation pixel | no toast, sparkle, celebration burst, modal badge, or red/amber save color |
| Recover | margin thread with cyan lead pixel that rejoins silver/graphite line | `32x32` source, display `24-32 px` | graphite/silver thread, cyan lead; cyan settles to silver on complete | bottom recovery gutter or restore edge | `300-500 ms`, settle `800-1600 ms` | Round 1 `recovery_thread` and Round 2 `recover_margin_thread_refined` are reference/candidate | redraw thread with clearer before/after join and real alpha | no modal restore banner, page push, decorative flourish, or unreadable abstract loop |
| Snap | single side notch or two-pixel role bead locking to timing tick | `16x16` or `24x24` source, display `12-20 px` | graphite timing line, cyan notch/bead | SRT timing edge beside tick, outside subtitle text | `100-160 ms`, settle `400-800 ms` | Round 2 `srt_snap_tick_minimal` is keep/reference; old `srt_role_tick_stack` is not carried forward | redraw minimal transparent notch; keep vertical-lane-bound | no video-editor HUD, crosshair, stacked decoration, or subtitle text flash |
| Line continuity | cyan line passes through one square graphite/silver node | `24x24` source, display `12-20 px` | cyan active path, graphite/silver node | on existing cyan line path or right spine node | `160-240 ms`, settle `600-1000 ms` | Round 2 `line_continuity_node` is strongest reference candidate | redraw as static or two-frame pass-through pulse | no wallpaper line pattern, looping pulse, or node away from an event edge |
| Export | terminal bracket with one cyan ready pixel | `24x24` source, display `16-24 px` | graphite bracket, silver terminal, cyan ready pixel | right export gutter / state spine terminal | `160-240 ms`, settle `600-1200 ms` | no Rika production candidate; native redraw required | redraw from production primitives only | no download badge, modal banner, progress confetti, or file-icon illustration over document content |
| Conflict | warm amber notch with graphite edge | `16x16` source, display `12-16 px` | amber attention notch, graphite edge; no red unless destructive error | affected timing edge or right state spine | static until resolved, optional single `160 ms` pulse | no Rika production candidate; native redraw required | redraw restrained attention mark; no triangle icon | no warning triangle, red alert for normal conflict, pulsing loop, or notification badge |

## Candidate vs Production Redraw

Candidate Rika assets can be used for visual direction on research boards only:

- `srt_snap_tick_minimal`: keep as direction for the snap notch; redraw simpler if the cross shape reads as target/crosshair.
- `line_continuity_node`: keep as the clearest continuity direction; final can be static or two-frame pulse.
- `recover_margin_thread_refined`: refine as recovery direction; final must make the thread rejoin explicit.
- `capture_glint`: viable save/capture reference; final save token should be a spine-cell proof, not sparkle.
- `cursor_awaken_bit`: experiment only; final focus token must be asymmetric and outside the sentence.

Production redraw means:

- exact source canvas size;
- transparent RGBA with no baked cream field;
- no hidden RGB matte or fringe;
- native pixel shapes drawn at target size;
- event-edge placement validated at 1x UI scale;
- reduced-motion static frame available.

## Board Construction

`B3_pixel_token_sheet_final_board.png` is a visual token sheet. Each row shows one production redraw symbol, its source canvas, event placement, allowed motion window, candidate/Rika status, and disabled-use warning. The top rail states the candidate/production separation so later UI and animation agents cannot mistake Rika references for shippable sprites.
