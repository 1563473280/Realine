# C2 Final MVP / Later / Godot Phasing

Agent: C2  
Group: C - Positioning, Governance, and Validation  
Round: R!line Grand Design Round 3  
Decision target: define the first shippable product boundary and later expansion order.

## 1. Final Recommendation

R!line should ship its first MVP as one product only:

**Quiet Writing Instrument with Pixel Spine / 带像素状态脊线的静默写作器具**

The MVP is not a pixel-art writing app, not an AI editor, not a screenplay production suite, and not a Godot motion prototype. It is a desktop writing instrument whose first responsibility is to keep the current sentence writable, stable, recoverable, and exportable.

The first version should implement the smallest system that proves trust:

- The first screen is writable.
- The current sentence and text layout do not move because of UI, save, sync, export, mode change, or animation.
- Keyboard-first writing respects common text-editing muscle memory.
- Pixel marks appear only as minimal technical evidence for focus, save, recovery, export, timeline, and processing.
- MD/TXT/JSON/SRT are handled as practical writing surfaces with clear format boundaries.
- SRT is a writing timeline for dialogue and timing, not a video editor.
- AI remains future-facing and margin-only.
- Godot remains a later rendering and motion refactor path.
- Steam / Motion Presentation Variant remains a marketing presentation layer and does not change the real product surface.

The product should freeze around a conservative MVP and put every seductive extension behind a later-phase gate. The guiding rule is:

**If a feature does not help the user trust that the cursor is still present, the sentence is not lost, and the system has caught the work, it should not enter the MVP.**

## 2. Phase Model

### Phase 0 - Design Freeze Gate

Purpose: close Round 3 with implementation-ready boundaries.

Deliverables:

- Final product constitution from C1 as the decision ruler.
- Final main-surface, keyboard, color, motion, and accessibility rules from Group A.
- Final pixel status, SRT timeline, save/recovery/export, and asset QA rules from Group B.
- This C2 phasing document as the implementation scope gate.

Exit criteria:

- MVP scope is small enough to build without Godot, AI, marketplace, or complex document conversion dependencies.
- Every later feature has a named phase and a reason for exclusion.
- No public-facing claim promises AI, Godot rendering, .docx production, .ink authoring, or decorative pixel customization in the first version.

### Phase 1 - MVP: Trustworthy Writing Core

Purpose: make R!line usable as a quiet desktop writing instrument.

The MVP includes:

1. Default writable editor
   - Open directly into a writable document or capture surface.
   - Preserve the current sentence position during UI, save, export, focus, and mode changes.
   - Support keyboard-first writing, selection, navigation, copy, paste, undo, redo, and common editing shortcuts without hijacking muscle memory.

2. Minimal document model
   - Maintain a small block graph only for document ordering, format boundary, recovery, undo/redo snapshots, and export snapshots.
   - Avoid a generalized knowledge graph, semantic graph, visual node editor, or plugin-style block architecture.
   - Keep the internal model invisible unless recovery or export requires it.

3. MVP formats
   - TXT: plain writing import/export.
   - MD: writing-first Markdown import/export with predictable preservation.
   - JSON: structured snapshot/export for recovery, migration, and test fixtures.
   - SRT: writing timeline surface for dialogue timing, speaker/line review, overlaps, jump navigation, and simple timing adjustment.

4. SRT writing timeline
   - Use a vertical timeline or rail as a navigational writing aid.
   - Support click-to-jump, simple timing edits, overlap visibility, and constrained snap behavior.
   - Forbid waveform editing, clip trimming, subtitle burn-in, media rendering, track mixing, and video-editor metaphors.

5. Quiet Commit trust loop
   - Provide visible but low-noise states for unsaved, saving, saved, sync pending, export complete, error, and recoverable draft.
   - Use pixel marks as evidence, not decoration.
   - Include recovery entry points for crash, failed save, failed export, and interrupted session.

6. Pixel spine
   - Implement a restrained edge or margin state layer.
   - Use pixel marks for focus, save, processing, timeline, recovery, and errors.
   - Default to low motion intensity.
   - Provide reduce motion and static mode.

7. Basic export
   - Export clean TXT, MD, JSON snapshot, and SRT.
   - Make export status visible without moving text.
   - Preserve source text and timing boundaries.

8. MVP accessibility and comfort
   - Include reduce motion and static mode.
   - Keep status distinguishable without relying only on color.
   - Maintain stable focus indication.
   - Preserve readable contrast and predictable keyboard focus.

9. MVP validation
   - Validate against the final Group C usability scenarios, especially first-open writing, save failure, recovery, export confidence, SRT jump navigation, and reduce-motion behavior.
   - Treat layout movement of the current sentence as a blocking failure.

MVP acceptance criteria:

- A user can open R!line and begin writing within one screen, without choosing a template, account, AI mode, visual theme, or project type.
- During continuous typing, no status UI, pixel mark, export feedback, save event, or timeline update changes the current sentence layout.
- A crash or failed save leaves a recoverable draft path that is visible without panic language.
- TXT, MD, JSON, and SRT export paths can be tested with deterministic fixtures.
- SRT mode helps write and review timed text but cannot be mistaken for video editing software.
- Pixel feedback communicates system state in a quiet way and can be made static.

### Phase 2 - Later: Format and Workflow Expansion

Purpose: expand usefulness after the writing core is stable.

Later features:

1. steamBBCode export
   - Add after MVP export trust is proven.
   - Scope: convert selected writing or release notes into Steam community/store-friendly BBCode.
   - Boundary: export-only helper, not a Steam publishing client and not a marketing automation system.
   - Entry gate: TXT/MD export fixtures are stable and the product has a real release-note workflow worth supporting.

2. .ink support
   - Add after the block graph has survived real writing sessions.
   - Scope: import/export or side-by-side authoring for Ink narrative scripts.
   - Boundary: preserve R!line as a writing instrument; do not become an Ink IDE, compiler, debugger, or story graph visualizer.
   - Entry gate: format boundary rules are mature enough to prevent .ink syntax tools from invading the main writing surface.

3. .docx support
   - Add after export architecture is reliable.
   - Scope: clean export and possibly limited import for review handoff.
   - Boundary: no Word clone, no full fidelity layout engine, no complex track-changes system in the first .docx pass.
   - Entry gate: MD/TXT round trips are stable and users have a demonstrated need for handoff to editors or clients.

4. Advanced SRT workflows
   - Add after the MVP SRT surface proves useful.
   - Scope: richer validation, conflict review, speaker filtering, batch offset, and export QA.
   - Boundary: still not a video editor.
   - Entry gate: timed-writing workflows show repeated user value without media-editing pressure.

5. Cross-document recovery and migration
   - Add when users manage multiple projects.
   - Scope: project-level recovery index, migration audit, export history.
   - Boundary: no heavy project-management suite.

### Phase 3 - Later: AI-as-Margin

Purpose: introduce AI only after the product has earned trust without it.

AI should remain a margin capability:

- It may suggest, compare, summarize, or transform in the margin.
- It must never rewrite the active sentence in place without explicit user action.
- It must never move the current sentence or force a mode switch.
- It must never become the product's first-run promise.
- It must be usable as an optional assistive layer, not as the main editor.

AI in the first public MVP:

- No runtime AI feature.
- No API calls.
- No credentials, provider values, model identifiers, or hidden network promises in product docs.
- Keep only design seams: margin placement rules, consent rules, insertion rules, and disabled-state language for future capability.

AI later entry gate:

- The non-AI MVP already passes writing, recovery, export, and usability validation.
- The insertion protocol is explicit: preview first, user accepts, text enters document through normal undoable editing.
- Privacy, offline behavior, provider choice, and failure states have been specified before implementation.

### Phase 4 - Godot Rendering and Motion Refactor

Purpose: reconsider rendering and motion once the product contract is stable.

Godot should be treated as a later technical refactor, not an MVP foundation.

Godot may be used later for:

- Pixel spine rendering if native/web UI rendering cannot deliver stable, low-cost motion.
- Richer state transitions that still respect reduce motion and static mode.
- Presentation-quality motion capture for store assets if it mirrors the real product.
- A future unified rendering layer if text stability, IME behavior, accessibility, and export workflows can be preserved.

Godot must not be used in MVP to:

- Replace the core text editor before editing reliability is proven.
- Drive the document model.
- Create decorative animation pressure.
- Change keyboard, IME, accessibility, or selection behavior.
- Justify a second product version.

Godot entry gate:

- The main writing contract is already validated in a simpler implementation.
- Text editing, IME, accessibility, selection, undo/redo, export, and recovery behavior can be matched or improved.
- Motion can be disabled globally without breaking status comprehension.
- The migration plan proves that Godot does not own the document model.

## 3. Explicit MVP Non-Goals

The first version does not include:

- AI writing, chat, rewrite, summarization, or provider integration.
- Godot-based core editor.
- Decorative pixel themes, collectible pixel assets, animated mascots, skins, or cosmetic customization.
- Steam publishing automation.
- steamBBCode export.
- .ink authoring, compiling, debugging, or graph visualization.
- .docx layout fidelity, track changes, comments, or Word-style formatting.
- Plugin system.
- Multi-user collaboration.
- Cloud account system.
- Marketplace, template store, or asset browser.
- Video editing, waveform editing, subtitle burn-in, timeline tracks, media preview, or render queue.
- Full semantic block graph or knowledge graph.
- Public promise that R!line is an AI product, pixel-art product, or game-engine product.

## 4. Pixel Decoration Boundary

Pixel marks are allowed in MVP only when they carry state evidence.

Allowed:

- Focus state.
- Save/sync state.
- Export state.
- Error and recovery state.
- SRT timing and overlap state.
- Processing state.
- Low-intensity writing-depth or pause residue, if static mode can remove it.

Forbidden in MVP:

- Cosmetic pixel skins.
- Decorative animated borders.
- Pixel characters or mascots.
- Reward animations.
- Theme packs.
- Pixel particles, confetti, or ambient loops.
- Store screenshots that exaggerate pixels beyond the real product.

Later pixel expansion:

- Only after the status vocabulary is stable.
- Must remain evidence-first.
- Must pass reduce-motion and static-mode validation.
- Must not become a monetization or identity layer before the writing instrument is established.

## 5. Steam Release Preparation Boundary

Steam work should split into two lanes:

1. Product readiness
   - Stable writing core.
   - Reliable save, recovery, and export.
   - Clear first-run experience.
   - Usability validation against real writing tasks.
   - No misleading AI, Godot, or pixel-art claims.

2. Presentation readiness
   - Steam / Motion Presentation Variant for screenshots, short clips, capsule framing, and store-page narrative.
   - Presentation may stage documents, zoom timing, and capture moments, but it must depict real product behavior.
   - The first public narrative should show uninterrupted writing, recovery confidence, SRT as writing timeline, and quiet export trust.

Steam page boundaries:

- Lead with "quiet writing instrument" and "keeps writing stable and recoverable."
- Do not lead with AI.
- Do not lead with pixel art.
- Do not lead with Godot or engine technology.
- Do not imply video editing.
- Do not imply cloud sync or collaboration unless implemented.
- Do not show decorative motion that the product cannot reproduce or disable.

Steam BBCode boundary:

- steamBBCode is a later export workflow for release notes, community posts, and store text preparation.
- It is not required for Steam store-page readiness.
- It should not enter MVP unless the core export system is already complete and low risk.

## 6. Governance Rules

MVP inclusion rule:

- Include only features that protect writing continuity, state trust, recovery, or core format migration.

MVP exclusion rule:

- Exclude features whose primary value is spectacle, automation, marketing convenience, engine exploration, or future extensibility.

Text stability rule:

- If a feature can move the current sentence, it must be redesigned, delayed, or removed.

Pixel rule:

- Pixel is evidence, not decoration.

SRT rule:

- SRT is a writing timeline, not a video editor.

AI rule:

- AI belongs in the margin later, never in the active sentence by default.

Godot rule:

- Godot may improve rendering later but must not own writing semantics.

Steam rule:

- Steam presentation may clarify the product but must not change the product.

## 7. Dependencies on Other Round 3 Documents

This phasing decision depends on:

- C1 final product constitution for product-level judgment and forbidden claims.
- C3 AI-as-margin rules for future AI boundaries.
- C4 Steam screenshot narrative for presentation sequencing.
- C5 usability validation checklist for MVP acceptance.
- A1 final main-interface blueprint for layout stability.
- A2 final color, typography, and mode tokens for quiet surface implementation.
- A3 final keyboard and focus protocol for shortcut governance.
- A4 first-open, capture, and recovery specifications for trust entry points.
- A5 final multi-format and SRT surface rules for format boundaries.
- B1 final pixel status dictionary for state vocabulary.
- B2 final motion rules for low-intensity animation, reduce motion, and static mode.
- B3 final SRT timeline specification for timing behavior.
- B4 final save, recovery, and export trust loop.
- B5 final asset production and QA workflow for any generated or animated pixel materials.

## 8. Risks

1. Scope inflation risk
   - The MVP can be pulled toward AI, .docx, .ink, Steam tooling, or Godot because each sounds strategically useful.
   - Mitigation: enforce the MVP inclusion rule and require each later feature to pass an entry gate.

2. Pixel identity risk
   - Pixel marks can become decorative and make the product look like a themed toy rather than a writing instrument.
   - Mitigation: restrict pixels to state evidence and validate static mode.

3. SRT category risk
   - SRT support can drift into video editing expectations.
   - Mitigation: forbid media-editing features and describe SRT as a writing timeline.

4. AI expectation risk
   - Users may assume AI is central if it appears in early marketing or onboarding.
   - Mitigation: keep AI out of MVP claims and reserve it for later margin-only workflows.

5. Godot architecture risk
   - Early Godot adoption can make text editing, IME, accessibility, and export harder before the product contract is proven.
   - Mitigation: keep Godot as a later rendering refactor with explicit entry gates.

6. Steam narrative risk
   - Store materials may overemphasize motion, pixels, or future features.
   - Mitigation: require screenshots and clips to show real writing flow first.

7. Format reliability risk
   - Supporting too many formats too early can weaken export trust.
   - Mitigation: MVP supports TXT, MD, JSON, and SRT only; steamBBCode, .ink, and .docx wait.

8. Block graph risk
   - A generalized graph model could slow implementation and leak complexity into the UI.
   - Mitigation: keep the graph minimal and invisible, limited to ordering, recovery, undo/redo, and export snapshots.

## 9. Final Spec Snippets

MVP product sentence:

> R!line is a quiet desktop writing instrument with a minimal pixel spine that proves focus, save, recovery, timeline, and export state without interrupting the sentence being written.

MVP exclusion sentence:

> The first version intentionally excludes AI writing, Godot rendering, decorative pixel skins, steamBBCode, .ink, and .docx so the product can prove its core promise: the cursor remains, the sentence is safe, and the system catches the work.

Later expansion sentence:

> Later versions may add steamBBCode, .ink, .docx, AI-as-margin, richer pixel motion, and Godot rendering only after the writing core, recovery loop, and export trust have passed validation.

Steam sentence:

> Steam presentation should show real uninterrupted writing first, then quiet save/recovery evidence, then SRT as a writing timeline, then export confidence.

Godot sentence:

> Godot is a future rendering and motion option, not the first product architecture and not the owner of text semantics.

## 10. Self-Check

- Final recommendation included.
- MVP list included.
- Deferred feature list included.
- Godot refactor boundary included.
- Steam release preparation boundary included.
- Current first version scope and non-goals are explicit.
- steamBBCode, .ink, .docx, AI, Godot, and pixel decoration are each assigned to a phase or exclusion boundary.
- Risks included.
- Acceptance criteria and governance rules included.
- No API calls were made for this document.
- No credentials, provider values, or hidden integration details are included.
- All sections are final and complete.
