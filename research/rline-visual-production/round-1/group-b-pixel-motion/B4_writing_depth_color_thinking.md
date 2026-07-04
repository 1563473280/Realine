# B4 Writing Depth Color Thinking

Output board:
`B4_writing_depth_color_board.png`

## Intent

This board treats writing depth as a color state, not as a decorative theme.

The interface begins from the given quiet ratio:

`Cream 55 / Graphite 25 / Silver 10 / Halo Cyan 8 / Bianchi Blue 2`

As writing continues, the screen does not become louder. Instead, the Cyan/Blue share gathers into precise UI parts:

- page background stays mostly Cream, preserving silence
- Graphite and Silver keep document structure readable
- Halo Cyan appears first as motion: cursor, status pixels, right spine
- Bianchi Blue appears only at depth, as awakening rather than neon

## Stage Ratios

| Stage | Cream | Graphite | Silver | Halo Cyan | Bianchi Blue |
| --- | ---: | ---: | ---: | ---: | ---: |
| idle | 55 | 25 | 10 | 8 | 2 |
| first sentence | 52 | 24 | 10 | 11 | 3 |
| flow | 47 | 24 | 9 | 15 | 5 |
| deep flow | 39 | 23 | 8 | 21 | 9 |
| rest | 56 | 25 | 10 | 7 | 2 |

## UI Mapping

Cream defines silence through the page field and board ground.

Gray creates structure through text lines, margin rules, and the stable document frame.

Cyan shows motion through the cursor crossbar, right-side spine activity, line-end ticks, and small status pixels.

Blue marks awakening only during sustained focus: the deep-flow spine gains blue pixels, the cursor point becomes stronger, and the ratio strip shows Blue expanding without taking over the interface.

## Asset Use

The cursor/awakening point embeds the real `cursor_awaken_bit` pixel asset from:

`assets/round1_rika_batch/cursor_awaken_bit`

No Rika generation call was made. No API key was read or written.
