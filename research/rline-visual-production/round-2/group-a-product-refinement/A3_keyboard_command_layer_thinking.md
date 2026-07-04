# A3 Keyboard Command Layer Refinement

Agent: A3, Group A - Product Refinement  
Round: R!line Visual Production Round 2  
Output board: `A3_keyboard_command_layer_board.png`

## Director Review Response

Round 1 A5 had the right keyboard hierarchy but carried it inside a dark, heavy HUD. This refinement keeps the command logic and removes the game-console feeling. The board returns to the Round 2 master route: cream field, graphite structure, cyan motion marks, and a command layer that never covers the active sentence.

## Board Intent

The board shows R!line as a keyboard-first writing instrument rather than a shortcut tutorial. Shortcuts are visible because the UI is in those states:

- `Ctrl+1..9` owns the left type-slot rail.
- `Ctrl+Up` and `Ctrl+Down` step between page blocks.
- `Ctrl+Enter` creates or enters the focused page.
- `Ctrl+Del` opens a second confirmation state beside the target, not over the sentence.
- `Ctrl+R` renames the SRT role inline.
- The command layer stays on the right edge and below the editor baseline, leaving the current sentence untouched.

## Visual Decisions

The current sentence is the largest and clearest object. It has a caret, a thin cyan line, and enough surrounding air to remain readable even while command focus is active.

The type slots use a quiet left rail. Each slot has a number, label, and type, with slot `3 SRT` focused to prove `Ctrl+1..9` behavior without turning the rail into a dashboard.

The command layer is a pale side sheet with compact command rows. It does not float across the editor. Its selected row uses a cyan edge and a tiny square cursor, keeping the focus visible but subordinate to the sentence.

Destructive confirmation is shown as a two-step inline state near the command row. The confirmation asks for a second `Ctrl+Del` and displays the page affected. It is deliberately small and local.

The SRT role rename is shown as an inline field in the SRT strip. `Ctrl+R` changes the role label in place, so the shortcut reads as direct manipulation rather than a modal form.

## Palette And Tone

Cream is the primary writing field. Graphite defines rails, separators, and text. Cyan marks motion or active keyboard focus. Amber is reserved for destructive confirmation. Green appears only as a small saved/ready state.

The board avoids dark neon, heavy terminal panels, and decorative pixel texture. Small square pixels appear only as state evidence beside focus edges.

## Implementation Notes

- Command layers should be drawn in a non-content overlay region or reserved side column.
- Focus rings must not affect layout.
- The current sentence line-height and position must not change when command focus is active.
- Shortcut labels should be available but secondary; the UI state should carry the meaning first.
- Delete confirmation should be tied to the selected target and require a repeated command.

## Rika / API Note

This board was generated locally. It does not call Rika and does not read or write any API key.
