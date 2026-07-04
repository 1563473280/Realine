# B1 Final Motion Contract

Agent: R!line Round 3 / Group B / Agent B1  
Board: `B1_motion_contract_final_board.png`  
Canvas: 1920 x 1200

## Inputs Read

- `round-2/director_round2_review.md`
- `round-2/group-b-pixel-motion-refinement/B2_writing_depth_motion_thinking.md`
- `round-2/group-b-pixel-motion-refinement/B5_pixel_production_rules_thinking.md`

No Rika call was made. No API key was read or written.

## Contract Purpose

This board freezes the Round 3 motion contract for writing depth, save, recovery, SRT snap, export, and command layer behavior. The rule is that R!line motion proves a writing event without asking for attention. It must never move the active sentence, resize chrome, open a modal over the line, or turn pixel tokens into decoration.

## Global Motion Constants

- Layout shift: `0 px`. Text column, active baseline, caret zone, margin rail, right spine, SRT timing edge, command layer anchor, and export gutter keep fixed coordinates.
- Routine proof window: `120-240 ms`, then settle.
- Recovery path window: `300-500 ms`, then longer settle.
- Reduced motion: no transform, no pulse, no looping opacity. Show the final static token for the same settle window.
- Pixel appearance: only at the event edge, never in the sentence body.
- Blue use: cursor awakening and deep-flow evidence only.
- Looping: prohibited for all routine states.
- Easing: `out-quad` for proof, `linear` only for SRT tick alignment, no spring overshoot.

## Anchors And No-Shift Geometry

The active writing rectangle is fixed at the center-left page surface. The sentence baseline, paragraph width, and caret x/y coordinates do not change between idle, typing, saved, recovered, snapped, exported, or command states.

Event edges:

- Caret margin edge: 4-8 px outside the caret on the margin side.
- Right state spine: 18 px outside the page text column, fixed vertical cells.
- Bottom recovery gutter: 20 px below the page body, fixed height.
- SRT timing edge: next to the right-side vertical timeline tick, outside subtitle text.
- Export gutter: right spine terminal, outside page content.
- Command layer: top command rail or lower prompt strip, fixed overlay layer; content underneath keeps its metrics.

## State Contracts

| State | Trigger | Duration | Position | Motion Allowed | Static Settle | Reduced Motion |
| --- | --- | --- | --- | --- | --- | --- |
| Writing depth: idle | no current input | 0 ms | right state spine quiet cells | none | graphite/silver cells | same cells |
| Writing depth: sentence | first committed input | 120-180 ms | caret margin edge, 4-8 px from caret | opacity in + 1 px side-pixel reveal | 400-800 ms wake token | final wake token |
| Writing depth: flow | continued sentence continuity | 160-240 ms | right state spine / line node | cyan pass-through opacity, no transform | 600-1000 ms node | final node |
| Writing depth: deep flow | sustained focus | 180-240 ms | stable spine and tiny caret evidence | blue depth accent opacity only | 800-1200 ms depth token | final depth token |
| Save | autosave or capture commit | 160-240 ms | right state spine or lower page edge | cyan dot joins graphite cell | 600-1200 ms confirmation | final saved cell |
| Recovery available | restorable context found | 300-500 ms | bottom recovery gutter / restore edge | cyan lead pixel travels along fixed thread | 800-1600 ms thread | final thread |
| Recovery complete | restore applied | 300-500 ms | bottom recovery gutter | thread joins line; cyan settles to silver | 800-1600 ms joined thread | final joined thread |
| SRT snap | timing tick locks | 100-160 ms | SRT timing edge beside tick | one notch locks to fixed tick | 400-800 ms notch | final notch |
| Export ready | export prepared | 160-240 ms | right export gutter | terminal cyan pixel appears in fixed bracket | 600-1200 ms bracket | final bracket |
| Command layer | shortcut or command invoked | 120-200 ms in, 120 ms out | fixed top rail or lower prompt strip | overlay opacity and 1 px edge reveal only | static until command resolved | instant static layer |

## Per-Feature Notes

### Writing Depth

The B2 sequence remains `idle -> sentence -> flow -> deep flow -> rest`, but Round 3 makes it executable: only opacity, edge-color, and tiny token state may change. Body text color, line height, caret geometry, wrapping, and paragraph position are invariant. Blue appears only in `sentence` wake and `deep flow`; it recedes in rest.

### Save

Save is a spine proof, not a toast. A cyan dot joins a graphite/silver spine cell for 160-240 ms, then rests as a small saved state. It may also appear at the lower page edge for capture, but never over the writing line.

### Recovery

Recovery uses a bottom-thread proof. The thread path is preallocated in the gutter, so availability and completion cannot push the page upward. Recovery has the longest allowed motion because it describes returning context, but it still resolves quickly and quietly.

### SRT Snap

SRT snap uses `srt_snap_tick_minimal`: a single notch or two-pixel role bead at the timing edge. It locks in 100-160 ms. Subtitle text never shifts, scales, flashes, or gains decorative pixels.

### Export

Export uses a fixed right-gutter terminal bracket. The cyan terminal pixel confirms readiness; the export queue or file state must not create a modal badge or cover document content.

### Command Layer

The command layer is an overlay contract, not layout. It can fade in on a fixed top rail or lower prompt strip. It may reveal a 1 px cyan edge for 120-200 ms, but it cannot reflow the page, move the active line, or introduce a chat-like panel over the sentence.

## Hard Rejections

- Any layout shift above `0 px`.
- Any pixel token over active sentence glyphs.
- Wallpaper pixels, decorative sparkles, confetti, constant pulses, or ambient loops.
- Crosshair-like cursor marks, debug axes, reticles, or notification badges.
- Blue outside cursor/deep-flow evidence.
- Modal save/recovery/export banners over the line.
- SRT snap that behaves like a video-editor HUD.
- Reduced motion that still animates transform, shimmer, or pulse.

## Board Construction

The PNG is an executable motion spec board, not a poster. It contains:

1. A fixed writing surface with visible no-shift baselines and event-edge anchors.
2. Six feature strips showing frame timing, token position, and allowed property changes.
3. A reduced-motion fallback column with final static tokens.
4. A bottom QA rail showing forbidden cases and the `0 layout shift / event edge only` gate.

## Production Handoff

UI, animation, and asset agents should treat this board as the contract. If a later motion needs more room, it must use an existing edge anchor or be rejected. If a pixel appears away from an event edge, it is wallpaper and fails the Round 3 gate.
