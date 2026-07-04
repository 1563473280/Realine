# A4 Save / Recovery Final Candidate Thinking

Agent: R!line Round 3 / Group A / A4  
Artifact: `A4_save_recovery_final_board.png`  
Role: final product candidate for save and recovery behavior

## Inputs Read

- `round-2/director_round2_review.md`
- `round-2/group-a-product-refinement/A4_save_recovery_margin_thinking.md`
- `round-2/group-b-pixel-motion-refinement/B5_pixel_production_rules_thinking.md`

No Rika call was made. No API key was read or written.

## Final Decision

Save and recovery remain edge behavior. The active sentence is the primary product surface and must not move, dim, resize, or become a backdrop for status UI.

This final candidate shows one stable editor screenshot with the recovery state present:

- Autosave is quiet: top status and right spine update, but there is no toast.
- The recoverable fragment lives in the right margin, outside the prose column.
- The restore command appears beside the live cursor as a small local action.
- The current sentence and caret stay in place while recovery resolves.
- Pixel evidence appears only at event edges: right spine, lower page edge, restore tether, and cursor-side action.
- Reduced motion uses the final static token instead of a pulse or path animation.

## Product Behavior

Autosave should feel like the page continuing to exist. It can update a compact status phrase and a spine cell, but it should not announce success with a banner, modal, badge, celebratory pixel, or toast. The writer should be able to keep typing without acknowledging anything.

Recoverable content belongs to the margin. The fragment preview can be visible enough to recognize the lost line, but it stays outside the text column and never pushes the current sentence. Its relationship to the editor is shown through a thin restore tether and one cyan lead pixel, not through a modal overlay.

Restore happens beside the cursor because the writer is already there. The action is available near the caret, but the caret does not jump to the recovered text. Once confirmed, the recovered line returns into document flow as a quiet restored strip above the active sentence; the live current sentence remains locked to its baseline.

## Pixel / Motion Contract

The board applies the Round 2 B5 pixel rules:

- One state, one tiny token.
- 120-240 ms proof, then settle for routine save evidence.
- 300-500 ms path proof, then settle for recovery.
- Reduced motion displays the settled token statically.
- Cyan is reserved for save/recovery path evidence.
- Blue is reserved for the caret or deep-flow focus.
- No pixel sits over active sentence glyphs.

The visual references `capture_glint`, `recover_margin_thread_refined`, and `line_continuity_node` remain direction candidates only. They would need native transparent RGBA redraw before production.

## Board Composition

The PNG is a single final product candidate board at approximately 1920x1100:

1. Cream-led R!line editor shell.
2. Quiet top autosave status marked as no-toast behavior.
3. Main prose column with restored strip above and current sentence fixed below.
4. Right margin recoverable fragment shelf.
5. Restore beside cursor local action.
6. Right spine and bottom edge tokens showing event-edge-only pixel placement.
7. Reduced-motion static equivalent in the lower margin.

The candidate should read as an implementable UI state, not marketing art, onboarding, or a generic markdown editor.
