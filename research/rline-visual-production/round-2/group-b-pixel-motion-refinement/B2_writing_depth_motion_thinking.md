# B2 Writing Depth Motion Refinement

Agent: R!line Round 2 / Group B / B2  
Output board: `B2_writing_depth_motion_board.png`  
Canvas: 1920 x 1200

## Inputs Read

- Round 1 director review: pixel must be quiet state evidence, not decoration.
- Round 1 B4: writing depth color is a state ratio, with Blue reserved for awakening/depth.
- Round 2 A1: the writing surface is cream-led, sentence-first, and edge-state-last.
- Grand design B2: writing-depth motion must never move the text layout.

## Refinement Choice

This board turns B4's five color states into A1's product surface. The five frames are:

`idle -> sentence -> flow -> deep flow -> rest`

All frames keep the same document rectangle, text baseline, paragraph width, caret zone, side margin, and status rail. The visual change is limited to opacity, sparse pixel bits, and edge color. This makes the board a layout-stability test as much as a color/motion proposal.

## State Logic

### Idle

The writing field is almost entirely cream and graphite. The edge spine is visible only as a quiet affordance. No Blue is active.

### Sentence

First committed input wakes the cursor area. `cursor_awaken_bit` appears as a small focus proof near the caret, with Blue allowed only because this is a wake event. The sentence itself does not change color, size, weight, or position.

### Flow

The right spine receives `line_continuity_node` and cyan continuity ticks. Chrome becomes lighter. The effect says "the line is being protected" without becoming a progress bar.

### Deep Flow

The interface gets quieter, not louder. Blue appears only as a small depth accent on the stable spine and near the awaken bit. There is no achievement, scoring, glow field, or central animation.

### Rest

After input stops, the board keeps the last writing context briefly and then falls back toward idle. Cyan recedes; Blue disappears from active state. The state is rest/afterglow, not away.

## Asset Use

Embedded local candidates only:

- `assets/round1_rika_batch/cursor_awaken_bit/frames/frame_04.png`
- `assets/round2_rika_batch/line_continuity_node/frames/frame_04.png`
- `assets/round2_rika_batch/icon_exclamation_fallback/frames/frame_04.png`

The exclamation fallback is shown only as a tiny identity/reference mark in the board note, not as a writing-depth decoration.

No Rika generation call was made. No API key was read or written.

## Production Rules Captured By The Board

- Body text color, line height, wrapping, and caret geometry stay fixed.
- Color changes must not trigger layout movement.
- Cyan marks motion and continuity.
- Blue appears only at wake/deep-flow evidence, then falls back after rest.
- Pixel assets remain sparse and functional.
- The screen stays light, quiet, and product-facing.

## QA Notes

- At least five state frames are present.
- The board uses a fixed alignment rail to make layout stability visible.
- The composition avoids dark UI, game HUD treatment, and pixel wallpaper.
- Motion is described as opacity/edge-state change rather than transform or reflow.
