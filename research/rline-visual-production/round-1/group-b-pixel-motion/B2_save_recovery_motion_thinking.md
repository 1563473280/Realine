# B2 Save / Recovery Motion Thinking

## Intent

This board treats R!line saving as a quiet writing companion: the user should feel that the draft is being remembered, but should not feel watched, stopped, warned, or managed. The motion language is therefore peripheral, small, and recoverable. The product shape remains visible in every frame: a cream R!line editor, writing surface, left rail, status chip, and margin recovery shelf.

Source assets used:
- `capture_glint/rika_output_1.png`
- `recovery_thread/rika_output_1.png`

No Rika call was made for this board.

## State 01: Idle

Emotion: calm readiness.

The save system is present but almost silent. A tiny capture_glint-derived pixel sits near the lower edge of the writing page as an ambient buffer. It does not animate into the text area, and it does not create a toast. The user can continue drafting without interpreting a system message.

Interruption policy: none. The interface only implies that autosave is listening.

Pixel behavior: low-contrast silver and small Halo Cyan accents. The pixel stays close to existing UI chrome so it reads as infrastructure, not a new task.

## State 02: Captured

Emotion: brief reassurance.

The capture_glint becomes visible at the document edge and expands into a small Halo Cyan ripple. This confirms that a checkpoint was captured, but it remains peripheral. The status chip says "Saved 0.2s ago" inside the top editor chrome rather than as a blocking toast.

Interruption policy: extremely low. The confirmation is visible only long enough to reassure the user, then should decay back to idle.

Pixel behavior: the glint uses crisp pixel edges from the Rika output, with thin cyan rings around it. The text body remains readable and untouched.

## State 03: Recoverable

Emotion: steady after disruption.

The recovery_thread appears as a small thread along the margin and connects to a docked "Recover draft" shelf. The recovery affordance is visible, but it does not cover the paragraph. The user is told that a prior draft can be restored without being forced to make a decision immediately.

Interruption policy: low. The offer is available in the margin, not centered in a modal.

Pixel behavior: recovery_thread keeps its blocky, mechanical feel, but is placed as a side-channel signal. The cyan line points to the shelf while avoiding the active sentence.

## State 04: Restored

Emotion: relief without ceremony.

The restored content returns inline. The recovery_thread collapses into the text rhythm and the status chip changes to "Restored quietly." There is no success modal, celebration, or heavy transition. The feeling should be: the draft is back, keep going.

Interruption policy: low. Restoration resolves in place and hands focus back to writing.

Pixel behavior: the thread becomes a short cyan highlight and then settles into normal graphite/silver text lines. The pixel effect is evidence of recovery, not decoration.

## Visual System Notes

Palette: Cream background, Graphite text, Silver rails, Halo Cyan save/recovery signal, Bianchi Blue supporting state accents.

Why this avoids interruption:
- Save and recovery appear in existing R!line UI regions: page edge, top status chip, and margin shelf.
- The strongest cyan appears only on system state changes.
- No state uses a centered modal, dark overlay, alarm color, or large game-like animation.
- Pixel elements remain small enough to be noticed peripherally, then ignored.

Delivered board:

`B2_save_recovery_motion_board.png`
