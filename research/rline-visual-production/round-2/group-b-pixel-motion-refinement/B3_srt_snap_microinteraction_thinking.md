# B3 SRT Snap Microinteraction Thinking

Role: R!line Round 2 / Group B / Agent B3

## Director Review Read

Round 1 selects SRT as "professional writing with time attached" and asks Round 2 to keep vertical time, horizontal role lanes, clickable blocks, current block in front, inactive roles translucent and offset, and a normal writing-feeling 0.1s snap. Pixel assets must stay sparse and functional: state evidence, not decoration.

## User-Confirmed Timing Logic

- Left / right adjusts the focused SRT block by exactly 0.1s per press.
- Two fast presses become a +1s step.
- When the moving edge snaps to a boundary, it stops by default.
- Another press is required to continue past the boundary.
- During overlap, the current block remains foremost while other blocks offset and fade back.

## Board Structure

The PNG is a visual microinteraction strip with five frames:

1. `rest`: selected SRT block sits in the Rika lane; overlapping context is visible but quiet.
2. `nudge 0.1`: right key moves the active edge by one grid unit, with a short cyan motion trace.
3. `double press +1s`: two rapid right presses compress into a larger jump pulse, shown without adding a heavy toolbar.
4. `snap lock`: the moving edge reaches the boundary and stops; the Round 2 Rika asset `srt_snap_tick_minimal` is embedded beside the snap point as state evidence.
5. `next press`: a fresh key press releases the lock and continues the block beyond the boundary.

## Visual Decisions

- Cream field remains primary; graphite carries structure.
- Cyan appears only on motion traces, current focus, and snap evidence.
- Role colors stay small and muted so they do not become the theme.
- The active block uses stronger contrast and foreground stacking.
- Overlapped blocks are shifted down/right and lowered in opacity, preserving clickability without competing with the current block.
- Text is kept minimal in the PNG so the board reads as interaction frames, not a documentation page.

## Asset Evidence

Embedded asset:

`research/rline-visual-production/assets/round2_rika_batch/srt_snap_tick_minimal/rika_output_1.png`

The board crops one tick from the Rika spritesheet and places it in the snap-lock frame only, matching the rule that pixel evidence appears at event edges and then settles.

## Outputs

- `B3_srt_snap_microinteraction_thinking.md`
- `B3_srt_snap_microinteraction_board.png`
