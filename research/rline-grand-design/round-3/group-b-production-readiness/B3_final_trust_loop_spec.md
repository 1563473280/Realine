# R!line Grand Design / Round 3 / B3 Final Trust Loop Spec

Agent: B3, Group B - Prototype and Production Readiness  
Scope: final save / recovery / export trust loop  
Product direction: Quiet Writing Instrument with Pixel Spine

## 1. Final Recommendation

R!line should implement a local-first "Quiet Commit" trust loop: every meaningful edit is first made durable locally, then optionally synced, exported, or recovered without moving the current sentence, changing text layout, or stealing focus from writing.

The product should not ask the user to believe that work is safe. It should provide small, legible evidence:

1. Autosave confirms that the current writing state has been caught.
2. Manual save creates a named checkpoint without interrupting typing.
3. Sync communicates whether the remote copy is current, delayed, conflicted, or failed.
4. Recovery gives a visible path back to known good states.
5. Export creates an immutable snapshot and reports exactly what was included.

The pixel spine is the default evidence layer. Textual status appears only when the state affects user action, blocks a destructive operation, or needs a recovery choice.

## 2. Trust Principles

- The current sentence and text layout must never move because of save, sync, recovery, conflict, export, or error UI.
- Writing always takes priority over network, export, indexing, preview rendering, and decorative motion.
- Local durability is the first promise. Remote sync is a secondary convenience.
- Status must be true, specific, and short. Ambiguous reassurance is forbidden.
- Failure states must preserve agency: keep writing, retry, recover, export local copy, or inspect conflict.
- The product must distinguish "saved locally", "synced remotely", and "exported snapshot". These are separate claims.
- Pixel marks are evidence, not celebration. Successful states may fade; unresolved states stay visible until resolved.

## 3. System Model

### 3.1 Durable Objects

- Working draft: the current editable document state.
- Autosave commit: the latest local durable write produced by idle or interval save.
- Manual checkpoint: a user-triggered local durable write with timestamp and optional label.
- Recovery snapshot: a retained local state used after crash, failed migration, conflict, or destructive action.
- Export snapshot: a generated file package frozen at export time.
- Sync record: remote state metadata, including last successful sync time, remote revision, and conflict markers.

### 3.2 Minimum Metadata

Each durable record must store:

- Document identifier.
- Format type: MD, TXT, JSON, SRT, or mixed project container.
- Local revision id.
- Parent revision id.
- Created timestamp.
- Save trigger: autosave, manual save, recovery, import, export preparation, conflict fork.
- Content hash.
- Application version.

No private authentication material or private service connection details may be stored in design docs, export metadata, or recovery records.

## 4. Save Loop

### 4.1 Autosave

Autosave is mandatory in MVP.

Rules:

- Autosave runs after a short idle pause and at a conservative interval during continuous typing.
- Autosave writes to local durable storage before any remote sync attempt.
- Autosave must not open a modal, move the caret, reflow the editor, change scroll position, or change selection.
- Autosave may update the pixel spine and compact status text outside the writing flow.
- Autosave failure must not discard the in-memory buffer.
- If local durable write fails, the state escalates to "local save blocked" and blocks close, quit, destructive navigation, and export overwrite.

Recommended default timing:

- Idle autosave: 750-1200 ms after the last edit.
- Continuous writing safety save: every 10-20 seconds while dirty.
- Crash-recovery shadow buffer: updated more frequently than the full commit when technically feasible.

Status wording:

- Saving
- Saved locally
- Local save blocked

### 4.2 Manual Save

Manual save remains available even with autosave.

Rules:

- `Ctrl+S` creates or refreshes a manual checkpoint.
- Manual save never replaces text-editing muscle memory and must work in the main editor focus.
- Manual save confirms through a brief pixel spine pulse and a short status phrase.
- Manual save may include a checkpoint name only when the user explicitly opens checkpoint history; it must not prompt during normal writing.
- If manual save fails while autosave has a newer durable copy, show the failure as checkpoint failure, not document loss.

Status wording:

- Checkpoint saved
- Checkpoint failed; latest local draft kept

## 5. Sync Loop

Sync is optional for MVP unless the implementation already has a remote storage surface. The trust loop must still define sync states so the UI does not confuse local safety with remote safety.

Rules:

- Sync begins only after local save succeeds.
- Sync cannot block typing.
- Sync cannot claim "saved" unless local save succeeded.
- Remote sync failure must leave the document writable and locally recoverable.
- Sync retry should be automatic with backoff, but user-triggered retry must also exist in the status surface.
- If sync is unavailable, the product says offline or delayed, not failed.

Status wording:

- Synced
- Syncing
- Offline; saved locally
- Sync delayed; saved locally
- Sync failed; saved locally

## 6. Conflict Loop

Conflicts occur when the local revision and remote revision both contain edits that cannot be merged safely.

Final decision: conflict handling must preserve both sides and let writing continue in the local branch. Conflict resolution may be deferred from the main writing surface, but conflict evidence must be visible and honest.

Rules:

- On conflict, create a local conflict fork before showing resolution UI.
- The active editor remains on the user's current local draft unless the user chooses otherwise.
- Conflict UI must be opened from the margin/status surface, not forced over the current sentence.
- No automatic merge may silently rewrite current text.
- For SRT, automatic conflict resolution is forbidden when timecodes overlap, speaker labels differ, or cue ordering changes.
- Conflict state blocks remote overwrite and final export of "synced package" until reviewed.
- Conflict state does not block local export, local checkpoint, or continued writing.

Status wording:

- Conflict saved as two versions
- Review sync conflict
- Local draft kept

Minimum conflict actions:

- Keep local.
- Keep remote as copy.
- Open side-by-side review.
- Export local copy.

## 7. Offline Loop

Offline is not an error when local save is healthy.

Rules:

- Enter offline state when remote sync is unreachable or intentionally disabled.
- Continue autosave and manual checkpoints normally.
- Show remote status as delayed, not unsafe.
- Queue sync attempts without changing the writing surface.
- If offline persists across sessions, show compact status on reopen: "Offline; saved locally".

Status wording:

- Offline; saved locally
- Reconnect to sync

Offline blocks:

- Remote overwrite.
- Publish/share actions that require remote state.
- Export modes that explicitly promise remote sync inclusion.

Offline does not block:

- Writing.
- Local autosave.
- Manual checkpoint.
- Recovery.
- Local export snapshot.

## 8. Failure Loop

Failures are sorted by what promise they threaten.

### 8.1 Local Save Failure

Local save failure is the highest severity because it threatens the core trust promise.

Required behavior:

- Keep the in-memory buffer intact.
- Attempt shadow-buffer preservation.
- Show persistent pixel spine warning and short text status.
- Block close, quit, destructive navigation, project switch, format conversion, import overwrite, and export overwrite.
- Offer retry, save as new local copy, and copy all text to clipboard.

Status wording:

- Local save blocked
- Keep this window open

### 8.2 Sync Failure

Sync failure is lower severity when local save is healthy.

Required behavior:

- Keep writing enabled.
- Preserve local revision queue.
- Offer retry and export local snapshot.

Status wording:

- Sync failed; saved locally

### 8.3 Export Failure

Export failure must not imply document loss.

Required behavior:

- Keep the source document unchanged.
- Preserve the last export attempt report.
- Show whether failure happened during rendering, packaging, file permission, or destination write.
- Offer retry, choose another destination, and export simpler format when applicable.

Status wording:

- Export failed; source unchanged

### 8.4 Recovery Failure

Recovery failure must avoid destructive guesses.

Required behavior:

- Keep all readable snapshots.
- Open the safest readable version.
- Mark unreadable records without deleting them.
- Offer export of readable fragments.

Status wording:

- Recovery partial; readable draft opened

## 9. Recovery Loop

Recovery is a first-class writing feature, not an emergency-only technical page.

Entry points:

- App reopen after crash or forced quit.
- Local save failure.
- Sync conflict.
- Failed migration.
- User opens checkpoint history.
- User attempts destructive action with unsaved local state.

Rules:

- Recovery view opens beside or after the writing surface; it must not erase the current draft.
- The default recovery choice is the newest locally durable draft.
- Recovery candidates must show timestamp, trigger, format, and short content preview.
- Restoring a snapshot creates a new revision. It never deletes the current draft.
- Recovery must support MD, TXT, JSON, and SRT without converting format silently.
- SRT recovery preview must include cue count, first cue, last cue, and detected overlap count.

Status wording:

- Draft recovered
- Checkpoint restored as new version
- Recovery snapshot available

## 10. Export Snapshot Loop

Export is a snapshot, not a save operation.

Final decision: every export produces an immutable export snapshot record that can be inspected later. Export never becomes the only recovery path.

Rules:

- Export begins from the latest local durable revision by default.
- If the in-memory draft is newer than the latest local save, force a local save attempt before export.
- If local save fails, block export overwrite and offer export unsaved buffer as emergency plain text only.
- Export must report source revision, export format, destination, timestamp, and included assets.
- Export snapshot metadata must not contain private authentication material or private service connection details.
- Export must preserve format boundaries: MD as MD, TXT as TXT, JSON as JSON, SRT as SRT unless the user explicitly chooses a conversion.
- SRT export must validate cue order, timecode format, overlap warnings, and encoding before writing.

Export types in MVP:

- Plain document export: MD, TXT, JSON, or SRT.
- Project snapshot export: source document plus recovery metadata and asset references.
- Emergency text export: visible text buffer only, used when local save is blocked.

Status wording:

- Exporting snapshot
- Snapshot exported
- Export failed; source unchanged

## 11. Status Priority

Only one top-level status may own the primary status slot. Lower states can remain as secondary details in history or hover text.

Priority order, highest first:

1. Local save blocked.
2. Recovery required or recovery partial.
3. Sync conflict.
4. Export failed while user is waiting for export.
5. Manual checkpoint failed.
6. Offline with unsynced local revisions.
7. Sync failed; saved locally.
8. Exporting snapshot.
9. Saving locally.
10. Syncing.
11. Checkpoint saved.
12. Saved locally.
13. Synced.

Priority rules:

- A higher-priority unresolved state suppresses lower success messages.
- Success messages auto-fade unless they are the result of a user-triggered command.
- Failure and conflict states persist until resolved, dismissed with a safe alternative, or replaced by a higher-priority state.
- Offline never outranks local save blocked.
- Synced never appears unless both local save and remote sync are current.

## 12. Pixel Spine Mapping

The exact visual vocabulary belongs to B1, but B3 requires these semantic channels:

- Local save activity: small pulse, low intensity.
- Local saved: brief settled mark, then fade.
- Manual checkpoint: slightly stronger pulse, still non-celebratory.
- Offline saved locally: steady low-contrast broken-link mark.
- Sync conflict: persistent split mark.
- Local save blocked: persistent high-priority warning mark.
- Recovery available: persistent restore mark until reviewed.
- Exporting: small progress ticks outside the writing column.
- Export complete: brief terminal tick.
- Export failed: persistent warning until retry, alternate destination, or dismissal.

Reduce motion / static mode:

- Replace pulses with static state changes.
- Preserve priority, color, and text semantics.
- Never require motion to understand save safety.

## 13. Blocking Conditions

### 13.1 Must Block

The product must block these actions when local save is blocked and the in-memory buffer is newer than durable storage:

- Close window.
- Quit app.
- Switch project.
- Import over current document.
- Convert current document format.
- Delete current document.
- Overwrite an existing export destination.
- Apply remote overwrite.
- Clear recovery history for the active document.

### 13.2 Must Warn But Not Block

The product warns but allows the user to proceed:

- Local export while offline.
- Continued writing during sync failure.
- Continued writing during unresolved conflict on a local branch.
- Export with SRT overlap warnings when the selected format supports overlaps.
- Restore older checkpoint as a new version.

### 13.3 Must Not Block

The product must not block:

- Typing.
- Cursor movement.
- Selection.
- Copy.
- Local manual checkpoint when storage is healthy.
- Local export snapshot when local durable state is healthy.
- Opening recovery history.
- Viewing conflict copies.

## 14. MVP

Implement in MVP:

- Local-first autosave with durable revisions.
- Manual checkpoint through `Ctrl+S`.
- Status priority stack.
- Pixel spine semantic states for save, checkpoint, offline, conflict, recovery, export, and failure.
- Local save failure blocking rules.
- Recovery snapshot list and restore-as-new-version behavior.
- Local export snapshot for MD, TXT, JSON, and SRT.
- Export report with source revision, timestamp, destination, and format.
- Offline state that clearly says "saved locally".
- Sync conflict preservation model, even if full visual merge tooling is minimal.
- Reduce motion / static mode for trust-loop feedback.

## 15. Deferred

Defer:

- Full remote collaboration presence.
- Multi-user live merge.
- Rich graphical conflict resolver.
- Cloud-provider-specific sync UI.
- Automated semantic merge for prose.
- Automated SRT conflict merge.
- Scheduled export automation.
- Version graph visualization beyond a simple recovery/checkpoint list.
- Public presentation animation variants for Steam or motion capture.
- Godot-driven trust-loop rendering.
- AI-assisted recovery or conflict resolution.

## 16. Forbidden

Forbid:

- Claiming "saved" when only remote sync was attempted.
- Claiming "synced" when local save is dirty or failed.
- Blocking typing for sync, export, indexing, animation, or status updates.
- Moving the current sentence for save, sync, recovery, export, or conflict UI.
- Modal success confirmations after autosave.
- Silent remote overwrite.
- Silent format conversion during recovery or export.
- Deleting conflict branches automatically.
- Treating offline as document danger when local save is healthy.
- Export metadata containing private authentication material, private service connection details, or hidden account identifiers.
- Pixel celebration, decorative save animations, or theme-like status art.

## 17. Acceptance Criteria

Save:

- After typing, the document reaches "Saved locally" without caret movement, scroll movement, selection loss, or layout shift.
- `Ctrl+S` creates a manual checkpoint and confirms without opening a modal.
- If local storage is unavailable, the app keeps the in-memory buffer, shows "Local save blocked", and blocks close/quit/destructive navigation.

Sync:

- With network unavailable, writing continues and status reads "Offline; saved locally" after local save succeeds.
- Sync failure never overwrites local content.
- A remote conflict creates two preserved versions and keeps the active local draft writable.

Recovery:

- After simulated crash, reopening offers the newest durable draft.
- Restoring a checkpoint creates a new revision and does not delete the pre-restore draft.
- SRT recovery preview shows cue count and overlap count.

Export:

- Export uses the latest local durable revision or first attempts a local save.
- Failed export leaves source unchanged and reports the failure category.
- Export snapshot report includes source revision, format, timestamp, destination, and included assets.
- SRT export validates timecode format and warns about overlaps before writing.

Interface:

- Only one primary status appears according to the priority order.
- Reduce motion / static mode communicates the same trust states without animation.
- No trust-loop UI pushes, resizes, or overlays the current sentence.

## 18. Dependencies On Other Round 3 Docs

- A1 final main interface blueprint: placement of edge status layer and recovery entry.
- A3 final keyboard and focus protocol: `Ctrl+S`, rail focus, conflict panel focus, and status action focus.
- A5 final multi-format and SRT surface: format boundaries and SRT validation rules.
- B1 final pixel state dictionary: exact state names, colors, density, and animation/static variants.
- B2 final motion/accessibility rules: low-intensity motion and reduce motion behavior.
- B3 current document: trust-loop state model and blocking rules.
- C1 final product constitution: decision standard for whether a status protects writing or distracts from it.
- C2 final MVP/later/Godot phasing: implementation boundary for storage, recovery, and rendering.
- C5 final usability acceptance list: scenario coverage for trust and recovery.

## 19. Risks

- Overstating sync can damage trust. Mitigation: separate local, remote, and export language.
- Too many visible statuses can make the tool feel nervous. Mitigation: one primary status slot with priority suppression.
- Conflict handling can become a collaboration product. Mitigation: preserve both versions in MVP and defer rich merge.
- Recovery UI can become technical. Mitigation: show timestamp, trigger, format, and preview instead of internal graph detail.
- Export can be mistaken for save. Mitigation: always call it snapshot export and record source revision.
- SRT validation can drift into video-editor behavior. Mitigation: validate writing timeline integrity only: cue order, timecode, speaker, overlap.
- Local save failure is hard to test. Mitigation: include forced storage-denial and full disk scenarios in QA.

## 20. Final Spec Snippets

Primary status copy:

- Saving
- Saved locally
- Checkpoint saved
- Offline; saved locally
- Sync delayed; saved locally
- Sync failed; saved locally
- Conflict saved as two versions
- Local save blocked
- Keep this window open
- Recovery snapshot available
- Draft recovered
- Exporting snapshot
- Snapshot exported
- Export failed; source unchanged

Close-blocking dialog copy:

"Your latest writing is still only in this window. Keep the window open, retry local save, save as a new local copy, or export emergency text."

Conflict entry copy:

"Both versions were kept. You can keep writing in this local draft and review the sync conflict from the margin."

Export report copy:

"Snapshot exported from local revision {revision_id} as {format} at {timestamp}."

Implementation note:

The bracketed values in export report copy are runtime fields filled by the implementation.

## 21. Self-Check

- No open design questions remain in this B3 scope.
- No unresolved task markers are present.
- No undecided requirement markers are present.
- No dummy requirement fields are present.
- No API calls are specified.
- No private authentication material or private connection details are included.
- The current sentence non-movement rule is preserved across save, sync, conflict, recovery, and export.
- MVP, deferred items, forbidden items, status priority, acceptance criteria, risks, and blocking conditions are explicitly defined.
