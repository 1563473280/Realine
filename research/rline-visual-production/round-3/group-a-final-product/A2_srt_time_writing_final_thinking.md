# A2 SRT Time Writing Final Candidate Thinking

Role: R!line Round 3 / Group A / Agent A2  
Output board: `A2_srt_time_writing_final_board.png`  
Canvas: 1920 x 1200

## Inputs Read

- Round 2 director review: SRT must remain a writing surface with time attached, not a clipping or subtitle-editing console. The current sentence stays first; SRT block text must be larger than timing controls; the right side must show a vertical timeline plus role lanes.
- Round 2 A2: left role pages, large current block writing area, right timeline/lanes, click-to-jump, 0.1s nudges, fast press to +1s, snap lock at boundaries, overlap offset.
- Round 2 B3: snap is a microinteraction contract: one press is 0.1s, rapid repeat can become +1s, snap lock stops at the boundary, the next press continues, current block remains foreground while overlaps fade and offset.
- Round 2 C1: Steam/product-facing screenshots must show real usable product state first. Pixels are state evidence only, not wallpaper.

## Final Direction

This final candidate presents SRT as a prose writing mode. The user is not trimming video; they are writing the current spoken block and using time as a precise margin system.

The design hierarchy is:

1. Current block text.
2. Writing context and role/page selection.
3. Right-side time structure with clickable blocks.
4. Keyboard timing behavior and snap evidence.

## Board Composition

The board uses a cream-led full app window with three working zones:

- Left rail: role pages and the current role's block list. The selected block is `Rika / B04`, making click-jump from the right timeline legible.
- Center writing area: the current SRT block is the largest element on the screen. Time and role metadata sit above it as context rather than controls. The caret and small cyan continuity mark make the writing focus clear.
- Right timeline: vertical seconds run from `00:12` to `00:18`; horizontal lanes are Narrator, Rika, Milo, and System. Active Rika block B04 sits foremost. Overlaps are intentionally offset and lowered in contrast so the user can understand collision without losing the current block.

## Interaction Evidence

The final board shows the required timing behavior in product form:

- Clicking a timeline block jumps the left editor to the matching role page and block.
- Left/right nudge moves the focused timing edge by `0.1s`.
- Fast repeated press escalates to `+1s`.
- Snap lock stops at a boundary and requires a new press to continue.
- Overlapping blocks are still readable because they stagger in lane position and opacity.

The existing Round 2 Rika asset `srt_snap_tick_minimal/rika_output_1.png` is embedded only as a tiny snap-lock evidence mark beside the selected boundary. No Rika generation was called.

## Visual Rules

- Light cream remains the primary long-writing color.
- Graphite carries text and structure.
- Cyan is limited to caret, selected timing edge, click path, and snap state.
- Role colors are muted and local to lanes.
- The board avoids poster language, dark UI, decorative pixels, and any question-mark placeholders.

## QA

- PNG target is 1920 x 1200: yes.
- SRT reads as writing, not editing: yes.
- Current block text is largest: yes.
- Right-side timeline plus role lanes are explicit: yes.
- Click jump, 0.1s, fast +1s, snap lock, and overlap offset are visible: yes.
- Light, professional, suitable for long writing: yes.
- No mojibake or question-mark placeholder text: yes.
- Rika candidate embedded only from existing asset: yes.
