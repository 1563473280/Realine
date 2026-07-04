# C4 Final Usability Acceptance Checklist

## 1. Final Recommendation

R!line can only be considered ready for MVP polish when it proves one thing repeatedly:

**A writer can start, continue, adjust, recover, and export without losing the current sentence.**

This checklist is the final usability gate for the main version: Quiet Writing Instrument with Pixel Spine. Passing visual review is not enough. The product must pass keyboard, continuity, recovery, SRT, motion, and accessibility scenarios.

## 2. MVP Acceptance Principles

1. The first screen is writable without onboarding.
2. The current text layout never moves because of status, save, sync, mode change, or motion.
3. Keyboard workflows have visible focus and predictable return to writing.
4. Common text-editing shortcuts are not stolen in normal text focus.
5. SRT timing can be adjusted without mouse use.
6. Save, recovery, and export states build trust without notification noise.
7. Pixel state marks remain evidence, not decoration.
8. Reduce-motion and static-state modes preserve full functionality.
9. Errors are recoverable, locatable, and do not hide user text.
10. Steam-facing screenshots must be reproducible from real UI states.

## 3. Required Acceptance Scenarios

### Scenario 1: Open and write

Steps: Launch app, open a new workspace, type one paragraph.

Expected: Cursor is already in a writable surface. No onboarding, template picker, modal, or forced naming appears.

Failure: User must click through welcome UI or choose a format before typing.

### Scenario 2: Create a new page with keyboard

Steps: In a normal document, press `Ctrl+Enter`.

Expected: A new page is created according to the current type rule, focus lands in the new writable area, previous cursor position is recoverable.

Failure: Focus moves to toolbar, page title input, or modal dialog.

### Scenario 3: Switch document type slot

Steps: Press `Ctrl+1..9` according to configured type slots.

Expected: Type change is visible in the rail/status area only. Text position and current sentence do not move.

Failure: Main content reflows, a full settings panel opens, or focus is lost.

### Scenario 4: Preserve text-editing muscle memory

Steps: In body text, press `Ctrl+Left`, `Ctrl+Right`, and `Ctrl+Del`.

Expected: These retain text-editing semantics unless the focused object is explicitly not normal text.

Failure: App navigation steals these keys during normal writing.

### Scenario 5: Rail focus page switching

Steps: Enter rail focus, use `Ctrl+Up/Down`, confirm page, return to writing.

Expected: Focus movement is visible in the rail. Returning to writing restores cursor and scroll anchor.

Failure: User cannot tell where focus is, or returns to the wrong line.

### Scenario 6: Delete with recovery

Steps: Focus a page in rail, trigger delete, recover with undo/recovery entry.

Expected: Recoverable delete uses soft archive and status line. Destructive action requires explicit confirmation.

Failure: A normal text delete shortcut removes a page, or recovery is unclear.

### Scenario 7: Automatic save trust

Steps: Type, pause, type again, close and reopen.

Expected: Local save occurs quietly. State mark confirms protection without covering text. Reopen restores content and last useful position.

Failure: Save toast covers text, status is ambiguous, or reopen loses position.

### Scenario 8: Save failure

Steps: Simulate disk/permission save failure.

Expected: Writing can continue into protected local buffer when possible. Failure state is persistent but off the text body, with retry/export/recover action.

Failure: App blocks typing immediately or hides the failed-save risk.

### Scenario 9: Export snapshot

Steps: Export MD/TXT/JSON/SRT.

Expected: Pre-export snapshot is created. Export issues are listed by severity. Non-fatal issues do not block unnecessarily.

Failure: Export overwrites source without snapshot, or warnings appear only after data loss.

### Scenario 10: TXT writing

Steps: Create TXT document, write and switch pages.

Expected: TXT remains the simplest surface, matching MD-style quiet writing without forced structure.

Failure: TXT gains unnecessary block UI, schema warnings, or decorative mode changes.

### Scenario 11: JSON writing

Steps: Write invalid then valid JSON.

Expected: JSON validity is shown at the edge. Error location is discoverable without blocking current typing.

Failure: Error modal interrupts mid-sentence or auto-fixes meaning silently.

### Scenario 12: SRT block selection

Steps: In SRT mode, use Up/Down to select blocks.

Expected: Selection changes block focus. The focused block is foregrounded; background role tracks remain visible but subdued.

Failure: User cannot identify active block or role context.

### Scenario 13: SRT duration adjustment

Steps: Select block, press Left/Right.

Expected: Duration adjusts by 0.1s increments. Rapid repeated press can enter +1s behavior. Snap points stop movement until another key press confirms continuing.

Failure: Adjustment is continuous and overshoots snap points, or time changes are not visible.

### Scenario 14: SRT overlap

Steps: Create overlapping role dialogue.

Expected: Current writing block remains in front; other tracks offset and fade behind. Export order remains deterministic.

Failure: Blocks hide each other or export becomes ambiguous.

### Scenario 15: SRT click-to-jump

Steps: Click a block in timeline/preview.

Expected: App switches to the correct page and block, with cursor/focus restored to that block.

Failure: Click only selects the visual card but not the editable source.

### Scenario 16: Writing depth animation

Steps: Type for several minutes, pause, resume.

Expected: Color/motion depth changes only in allowed surfaces. Pause enters afterglow, not AI suggestion or tool reveal.

Failure: Text layout moves, toolbars wake during pause, or motion distracts from writing.

### Scenario 17: Reduce motion

Steps: Enable reduce motion/static mode.

Expected: All interactions remain understandable using static marks, text labels, focus rings, and state rail.

Failure: Disabling animation removes meaning.

### Scenario 18: AI-as-margin future gate

Steps: Trigger a future AI-style suggestion from command/margin.

Expected: It appears as margin intelligence, collapsible and dismissible. It never opens as a permanent chat beside active writing.

Failure: AI speaks into the main surface or changes text without explicit acceptance.

### Scenario 19: Steam screenshot reproducibility

Steps: Recreate each Steam screenshot/short video from real product states.

Expected: Screenshots show true writing flows: open-and-write, keyboard navigation, SRT timeline, quiet save, multi-format surface.

Failure: Marketing visuals depend on staged UI that does not exist in product.

### Scenario 20: Accessibility pass

Steps: Navigate using keyboard only, high contrast, screen reader labels, and reduce motion.

Expected: Core writing, navigation, SRT adjustment, recovery, and export are all reachable and understandable.

Failure: Any MVP-critical workflow requires mouse-only, color-only, or animation-only meaning.

## 4. Forbidden Launch Conditions

- Current sentence moves during save, sync, error, mode switch, or animation.
- Normal text-editing shortcuts are hijacked in body text.
- Save failure can occur without persistent visible recovery path.
- SRT time adjustment has no snap feedback or undo boundary.
- Pixel marks become decorative background or mascot-like companion.
- AI-like UI appears by default in active writing.
- Reduce-motion mode loses interaction meaning.
- Export can overwrite source without snapshot or recoverability.

## 5. Risks

- Passing checklist mechanically could still leave the app feeling too technical; final QA must include a real 20-minute writing session.
- SRT workflows may need specialized tester feedback from subtitle writers or game script writers.
- High contrast and screen reader behavior must be verified in the actual implementation, not only design docs.

## 6. Self-check

No TODO, TBD, placeholders, API keys, tokens, secrets, or credentials are included. This file is the final C4 usability acceptance checklist and does not modify other Round 3 files.
