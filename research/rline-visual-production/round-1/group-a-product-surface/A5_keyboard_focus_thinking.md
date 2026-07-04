# A5 Keyboard Focus / Command Panel / Rail Focus / SRT Block Focus

Agent: A5, Group A - Product Surface Mockups  
Round: R!line Visual Production Round 1  
Output board: `A5_keyboard_focus_board.png`

## Reading Summary

The production brief asks this round to produce visible design work, not only method. For this A5 board, the relevant constraints are:

- R!line is a quiet, keyboard-first desktop writing instrument.
- Pixel marks should express technical state: focus, save, recovery, SRT timing, processing.
- Pixel must not become decorative skin.
- The main surface must stay writable and plausible to implement.
- Body text must not use a pixel font.
- Marketing or visual boards should come from real UI states, not invented screens.

The director synthesis adds the important behavioral rule: the current sentence is sacred. Focus states, command layers, rail shifts, and SRT timing controls must not move or cover the sentence being written.

## Board Intent

This board is a product-internal visual state board. It is not a flowchart and it does not describe a user journey with arrows. The composition shows one believable R!line desktop surface with four simultaneously inspectable focus states:

1. Keyboard focus in the editor.
2. Command panel focus.
3. Left rail focus.
4. SRT block focus.

The board should feel like an engineer/designer could lift the focus rules from it and implement them as UI states.

## Visual Thesis

Keyboard-first does not mean invisible. It means the app has trustworthy focus layers.

The visual language uses three levels:

- **Caret focus:** a small, warm focus bracket around the current line or block. This is closest to writing and therefore quietest.
- **Control focus:** a cool outline on rail items, command rows, or SRT timing handles. This says keyboard control has moved to a UI surface without pretending it is content.
- **State evidence:** tiny square pixels in the spine and near focused controls. These show save, timing, warning, or active layer state without becoming decoration.

## Board Layout

The PNG board uses a single dark desktop frame:

- Left rail with page/type slots and a visible rail-focus item.
- Center editor with MD prose and the current sentence focus.
- Top-center command panel with one selected row and keyboard hints.
- Right edge pixel spine, showing save/focus/timing state as small square cells.
- Lower SRT surface with active subtitle block, timing chips, nudge handles, and overlap evidence.
- A small state token strip for implementation reference.

The board avoids a full-screen marketing hero. It remains a working product surface.

## Focus State Decisions

### 1. Keyboard Focus

The active writing line gets a thin amber bracket and a subtle local glow. The line does not move, resize, or receive a modal overlay. The cursor remains the strongest writing signal.

Implementation note: this should be drawn as a non-layout-affecting pseudo element or overlay layer.

### 2. Command Panel Focus

The command panel appears as a compact floating layer near the top center. It should not cover the active sentence. The selected command row uses a left pixel bracket, not a large filled button. Keyboard hints are present but secondary.

Allowed commands shown on the board:

- Jump to SRT block
- Switch surface: MD / TXT / JSON / SRT
- Export current surface
- Recover previous snapshot

The palette is a keyboard layer, not a chat box and not an AI prompt.

### 3. Rail Focus

Rail focus shows that keyboard control has moved to page/type slots. The focused rail item receives a cool outline and a vertical pixel cursor. Adjacent items remain quiet.

This supports the director requirement for configurable `Ctrl+1..9` type slots while keeping ordinary text-editing shortcuts trustworthy.

### 4. SRT Block Focus

The active SRT block is treated like text with time attached. The block has a double focus state:

- Text body focus: readable subtitle content.
- Timing focus: start/end chips and nudge handles.

The visible board includes `-0.1s`, `+0.1s`, `+1s`, snap, and overlap offset cues because SRT is the proving ground for R!line's keyboard logic.

Overlap warnings are tiny state pixels near the affected timing edge, not large modal errors.

## Color And Type

The palette is deliberately mixed-neutral rather than a one-hue theme:

- Ink background: near-black blue gray.
- Writing surface: soft charcoal.
- Body text: warm off-white.
- Keyboard focus: muted amber.
- Control focus: cyan blue.
- Save/ready state: soft green.
- Warning/overlap state: restrained red.
- Inactive structure: gray and slate.

Body text uses a normal sans/serif system font. Pixel language appears only as square cells, brackets, and status ticks.

## Accessibility And Motion

- Focus rings must meet visible contrast on dark and light surfaces.
- Every focused surface has both color and shape evidence.
- Reduced-motion mode can freeze pixel spine animation into static state cells.
- No focus state may shift text layout.
- No command panel state should steal the editor selection unless the user explicitly enters that layer.

## Implementation Tokens Suggested

```text
focus.editor.color      = #d8a24a
focus.control.color     = #4ea3c9
focus.warning.color     = #c65a52
state.save.color        = #6fa884
surface.editor          = #20252a
surface.panel           = #252b31
surface.rail            = #181d22
text.primary            = #ede7dc
text.secondary          = #9fa7ad
radius.panel            = 6px
focus.ring.width        = 2px
pixel.cell              = 5px
pixel.gap               = 4px
```

## Rika / Asset Note

This A5 task intentionally does not call Rika and does not write any API key. The board is generated locally as a PNG mockup using simple UI drawing primitives.

