# B3 SRT Timeline Pixel Thinking

## Target Problem

Right-side SRT review needs to become readable as a time object, not a flat list. The design board focuses on three user-visible fixes:

- A vertical time spine makes SRT position and duration legible at a glance.
- Role lanes run horizontally, so overlapping dialogue separates by speaker instead of stacking into ambiguity.
- Clicking a dialogue block foregrounds it, jumps the left page to the matching block, and exposes keyboard timing feedback.

## Board Composition

The PNG is staged as a real editor screenshot:

- Left side: page thumbnails and the current writing page, with `BLOCK 17` highlighted after a timeline click.
- Right side: the SRT timeline panel, using a vertical second scale and three horizontal role lanes.
- Current block: pulled forward above translucent background role blocks, with a click-jump arrow connecting it to the left page highlight.
- Background blocks: offset and semi-transparent to show overlapping characters without losing the active block.

## Interaction Language

The board shows the requested timing behaviors as compact UI state, not a text-heavy explainer:

- `00:12.4 -> 00:15.1` exposes the 0.1s timing unit.
- Yellow diamond marks show snap points on the time spine.
- Bottom key strip shows `left -0.1s`, `right +0.1s`, and `right right +1.0s`.
- A small pulse bubble beside the selected block shows the continuous two-fast-press feedback.

## Rika Asset Use

Embedded real Rika outputs from:

- `assets/round1_rika_batch/srt_role_tick_stack/frames/frame_06.png`
- `assets/round1_rika_batch/srt_role_tick_stack/frames/frame_02.png`
- `assets/round1_rika_batch/cursor_awaken_bit/frames/frame_07.png`

`srt_role_tick_stack` is used as the timeline tick/focus artifact so the right rail feels like a pixel-native timing surface. `cursor_awaken_bit` is used as the active focus cursor on the foreground SRT block.

## Output

- Board: `B3_srt_timeline_pixel_board.png`
- Canvas: `1800 x 1100`
- Role: Round 1 / Group B / Agent B3
