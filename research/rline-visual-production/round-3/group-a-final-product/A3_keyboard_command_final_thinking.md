# A3 Keyboard Command Final Candidate

Agent: A3, Group A - Final Product Candidate  
Round: R!line Visual Production Round 3  
Output board: `A3_keyboard_command_final_board.png`

## Final Direction

This board turns the keyboard layer into a working product state, not a shortcut poster. The screen stays loyal to the Round 3 product rule: the current sentence remains first, large, and unobstructed. Commands live at the page edge and prove their function through nearby UI states.

## Required Commands Expressed

- `Ctrl+1..9` maps directly to the left type-slot rail.
- `Ctrl+Up` and `Ctrl+Down` move between the left-side page tabs.
- `Ctrl+Enter` creates or enters the focused page from the local page target.
- `Ctrl+Del` enters a second-confirmation state beside the delete target.
- `Ctrl+R` renames the SRT role inline, inside the SRT lane.
- The command layer is docked to the right edge and never covers the active sentence.

## Board Composition

The left rail contains type slots and page tabs so keyboard navigation has visible targets. The central editor is intentionally calm: page context above, active sentence in the middle, SRT lane below. The right command layer is a narrow edge sheet with compact rows, small state tokens, and one destructive confirmation panel.

The active sentence has the strongest typographic weight. No overlay, tooltip, confirmation, or command sheet crosses its line. The board leaves a physical gap between the sentence and the command layer to make the non-overlap rule visible.

## Interaction Notes

Type-slot focus uses `Ctrl+3` as the visible example while still showing the full `Ctrl+1..9` system. Page-tab focus shows `Ctrl+Down` as the active movement and keeps `Ctrl+Up` present as the inverse command.

Delete confirmation is deliberately local and two-step. The first `Ctrl+Del` selects the page deletion target; the second `Ctrl+Del` confirms it. The confirmation does not become a modal and does not interrupt the writing line.

The SRT role rename state is direct manipulation: the role label becomes an inline editable field with `Ctrl+R` attached beside it. This keeps role naming inside the subtitle workflow instead of creating a separate dialog.

## Production Rules

- Cream-led canvas, graphite text, cyan focus, amber only for deletion.
- Keyboard evidence should be compact and edge-bound.
- Focus marks must not change layout or push the sentence.
- No dark HUD, no AI-chat shape, no video-editor timeline dominance.
- No Rika call and no API key read or write.
