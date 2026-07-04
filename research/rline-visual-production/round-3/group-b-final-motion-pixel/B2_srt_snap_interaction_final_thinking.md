# B2 SRT Snap Interaction Final Thinking

Role: R!line Round 3 / Group B / Agent B2  
Output board: `B2_srt_snap_interaction_final_board.png`  
Canvas: 1920 x 1200

## Inputs Read

- Round 2 director review: Round 3 motion boards must define an implementation contract, not explore. Keep `srt_snap_tick_minimal`, use 0 layout shift, 120-240ms proof then settle, reduced motion as a static final token, and pixel evidence only at event edges.
- Round 3 A2: SRT is a writing surface with time attached. Current block text stays primary, right-side timeline and role lanes remain visible, and snap evidence must not turn the surface into a video editor.
- Round 2 B3: one left/right press equals `0.1s`; fast repeated press escalates to `+1s`; snap lock stops at a boundary; the next press releases and continues; overlaps keep the current block foremost while neighbors offset and fade.

## Final Contract

The snap interaction is a small state machine attached to the focused SRT edge.

1. `idle`: selected block and focused edge are stable.
2. `nudge_0_1`: a left or right key press moves the focused edge by exactly `0.1s`.
3. `rapid_plus_1`: fast repeat compresses the visible motion into a `+1s` step, still shown as proof on the same edge.
4. `snap_locked`: when the edge reaches the neighbor boundary, motion stops and a static snap token appears.
5. `next_press_release`: the next discrete key press releases the lock and continues beyond the boundary.
6. `overlap_offset`: if blocks overlap after release, the active block stays in front; other blocks offset down/right and reduce opacity.

The lock is not a modal and does not steal focus. It is a boundary state on the active edge. The user keeps writing in the same block.

## Board Composition

The PNG uses six visual frames on a cream product field:

- Frame 01: rest state with selected Rika block and quiet neighboring roles.
- Frame 02: left/right press shows a single `0.1s` grid step and a short cyan trace.
- Frame 03: fast press shows `+1s` as a wider jump with compressed key cadence.
- Frame 04: snap lock shows the moving edge stopped on the boundary with embedded `srt_snap_tick_minimal` evidence.
- Frame 05: next press release shows the edge continuing after a new key-down event.
- Frame 06: overlap offset shows collision handling: current block front, neighbor lower contrast and staggered position.

Below the frames, a compact state machine confirms the allowed transitions. This makes the board usable for implementation without adding a poster-like explanation layer.

## Visual Rules

- Cream remains the dominant long-writing color.
- Graphite carries labels, timeline ticks, and block text.
- Cyan appears only on the focused edge, motion trace, snap token, and state-machine active path.
- Role colors are muted local lane chips, not a theme.
- The embedded Rika/tick asset appears only in the snap-lock frame as event-edge proof.
- No constant pulse, wallpaper pixels, crosshair cursor, modal, or pixel over the active sentence.

## Implementation Notes

- Timing proof should complete in `120-240ms`, then settle to a static final token.
- Reduced motion uses the final edge position plus the static snap token; traces are omitted.
- Layout dimensions must be stable across all states. Edge movement changes only the block's time extent, not surrounding chrome.
- Fast press threshold can be tuned, but the visible result must read as two quick presses collapsing into a clear `+1s` step.
- Snap lock requires an additional discrete key press to continue past the boundary; holding the same press does not tunnel through.

## QA

- PNG contains at least five frames: yes, six frames.
- Left/right `0.1s` nudge is explicit: yes.
- Fast press `+1s` is explicit: yes.
- Snap lock and next press release are separate states: yes.
- Overlap offset is explicit and keeps the current block foremost: yes.
- Board uses existing `srt_snap_tick_minimal` asset and does not call Rika: yes.
- Pixel evidence appears only at event edge: yes.
- Product surface remains light, writing-first, and non-poster: yes.
