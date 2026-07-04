# A4 Save / Recovery Margin Thinking

Agent: A4  
Round: R!line Round 2 / Group A  
Artifact: `A4_save_recovery_margin_board.png`

## Intent

This refinement combines Round 1 B2's save/recovery motion logic with A4's empty-capture product surface. The goal is a production-facing save and recovery pattern where the app proves continuity without interrupting the writer.

The active sentence remains sacred. Autosave does not create a toast. Recovery is docked to the right margin/spine and never covers the current sentence. Restoration returns content quietly while preserving the current caret position. Pixel state appears only at event edges, then collapses back into the UI chrome.

## Product Rule

Save and recovery are edge behaviors:

- **Idle**: the spine is present but nearly silent.
- **Saved**: a small `capture_glint` appears at the lower writing edge, then fades.
- **Recoverable**: a recovery entry opens from the right margin, not from the center of the page.
- **Restored**: recovered text lands inline as a faint insertion trace while the live caret stays in the current sentence.

There are no success modals, warning dialogs, centered banners, or tutorial overlays.

## Board Composition

The board is a single R!line editor screenshot, not a four-panel explainer. The four states are embedded as visible product moments along the editor's edge:

1. Idle lives in the normal writing surface and quiet pixel spine.
2. Saved is shown as a tiny cyan glint at the lower edge of the page, near existing chrome.
3. Recoverable is shown as a docked right-margin shelf with a short preview and "Restore beside cursor" action.
4. Restored is shown as a slim recovered line returning above the active sentence, while the caret remains in the current sentence.

This makes the state model reviewable without making the product feel like onboarding.

## Interaction Detail

Autosave updates the top status text and the spine cell, but does not move layout or demand attention. The saved state should be visible peripherally for less than a second in motion.

The recoverable state uses the right spine as the entry point. The shelf can preview a fragment, but it sits outside the text column. It should never push over the current sentence or dim the page.

On restore, R!line inserts the recovered fragment into the document flow at a stable restoration target. The live caret remains where the writer was typing; it does not jump to the inserted fragment. A cyan recovery thread marks the edge of the inserted line and then decays.

## Asset Use

Embedded local assets:

- `round1_rika_batch/capture_glint/frames/frame_04.png`
- `round2_rika_batch/recover_margin_thread_refined/end.png`
- `round2_rika_batch/line_continuity_node/frames/frame_04.png`

No Rika call was made. No API key was read or written.

## Visual System

Cream remains the primary field. Graphite defines text and structure. Cyan appears only on save/recovery motion edges. Blue is limited to a small focus/caret accent. Pixel elements are sparse and functional, never texture.

The final board should read as an implementable product screenshot: quiet, desktop-like, and trustworthy.
