# FA4 Implementation Governance & Risk

Agent: Final Analysis Agent 4  
Focus: implementation governance, MVP boundary, scope control, refactor risk

## 1. Executive Judgment

R!line should enter implementation as one conservative product:

**Quiet Writing Instrument with Pixel Spine / 带像素状态脊线的静默写作器具**

The implementation risk is not that the design is unclear. The risk is that the design is attractive in too many directions: AI writing, pixel identity, SRT tooling, document graph infrastructure, Godot motion, Steam presentation, and format expansion all sound strategically useful. The governance job is therefore to keep Version 1 small enough to ship while preserving the product promise:

**打开，落字，继续。**

The MVP should prove trust before power. If the first version lets the user open the app, write immediately, keep the current sentence stable, recover from failure, move across MD/TXT/JSON/SRT, adjust SRT timing without becoming video software, and understand quiet save/export state through restrained pixel evidence, it succeeds. Everything else is a later gate.

## 2. Landing Priority

### P0: Freeze The Product Contract

Implementation begins only after the team accepts these blocking rules:

- The current sentence, caret, line height, column width, and scroll anchor must not move because of save, sync, export, error, mode change, SRT timeline update, pixel motion, or future AI processing.
- Text focus preserves common editor muscle memory. App shortcuts activate only in explicit app focus layers such as rail, command, confirmation, or SRT block focus.
- Pixel is state evidence, not decoration.
- SRT is a writing timeline, not editing software.
- Block graph is internal infrastructure, not a visible document platform.
- AI is deferred and margin-only.
- Godot is deferred and cannot own text semantics.
- Steam presentation may clarify the product, but must depict reproducible real UI.

### P1: Build The Trustworthy Writing Core

The first engineering target is a narrow vertical slice:

- Default writable editor with no onboarding gate.
- Left rail pages and keyboard-first navigation.
- `Ctrl+Enter` new page behavior.
- Configurable `Ctrl+1..9` type slots, without hijacking normal text editing shortcuts.
- Recoverable delete and visible recovery path.
- Local save, save failure, export snapshot, and crash recovery.
- MD/TXT/JSON/SRT writing surfaces sharing a minimal internal model.
- SRT block selection, Up/Down navigation, Left/Right duration adjustment in explicit SRT focus, 0.1s base unit, snap points, and fast +1s adjustment.
- Click-to-jump from SRT timeline block to source page/block.
- Pixel state dictionary for focus, save, sync, error, recovery, export, processing, and SRT tick.
- Reduce motion and static mode.
- Steam-ready screenshots generated from real product states.

### P2: Harden Before Expanding

After the vertical slice works, harden:

- Deterministic export fixtures for TXT, MD, JSON snapshot, and SRT.
- Failure fixtures for save failure, corrupt snapshot, invalid SRT timecode, JSON parse failure, and export target failure.
- Keyboard regression tests for common editing shortcuts.
- Layout stability checks that assert no current-sentence movement across state changes.
- Accessibility checks for high contrast, non-color-only state meaning, reduced motion, static mode, and keyboard-only recovery.

### P3: Gate Later Work

Only after P1 and P2 pass should the team evaluate format expansion, AI-as-margin, Godot rendering, stronger motion assets, and Steam-specific workflow helpers.

## 3. MVP Boundary

MVP includes only features that protect writing continuity, state trust, recovery, or core format migration.

Included:

- Writing-first desktop editor.
- MD, TXT, JSON, and SRT surfaces.
- Minimal local document model.
- Page rail and keyboard-first page/type navigation.
- Recoverable delete, autosave, manual save, crash recovery, failed save state, and export snapshot.
- SRT writing timeline with cue navigation, timing adjustment, overlap visibility, jump behavior, and export.
- Pixel spine for technical status evidence.
- Reduced motion and static mode.
- Real UI screenshot states for Steam presentation.

Excluded from MVP:

- Runtime AI writing, chat, rewrite, summarization, completion, or provider integration.
- Godot-based core editor or rendering dependency.
- Decorative pixel themes, characters, mascots, companions, skins, collectible assets, or reward animations.
- steamBBCode, `.ink`, `.docx`, PDF, ASS, VTT, or deeper format ecosystem.
- Plugin system, marketplace, template store, asset browser, cloud account system, or multi-user collaboration.
- Full semantic block graph, knowledge graph, visual node graph, CRDT, or block database platform.
- Video preview, audio waveform, multi-track timeline, keyframes, subtitle burn-in, render queue, or clip editing.
- Marketing screenshots or motion clips that cannot be reproduced in the real product.

MVP rejection test:

If a feature does not directly help the user keep writing, trust save/recovery/export, navigate core formats, or understand non-intrusive state, it is outside MVP.

## 4. Deferred Items And Entry Gates

### AI-as-Margin

Status: deferred.

Allowed now:

- Preserve design rules for future margin placement.
- Define consent, preview, insertion, undo, privacy, and failure principles.
- Show at most a disabled or future-state margin presence in internal prototypes.

Forbidden now:

- Runtime API calls.
- Provider configuration.
- Credentials or hidden integration assumptions.
- Permanent AI chat panel.
- AI as first-run promise, primary CTA, or main writing workflow.
- Automatic rewriting or completion in the active sentence.

Later entry gate:

- Non-AI writing core passes writing, save, recovery, export, and usability validation.
- AI insertion is preview-first, explicit-accept, undoable, and never default.
- Privacy, offline behavior, provider choice, and failure states are specified before implementation.

### Godot Refactor

Status: deferred technical option.

Godot may be considered later for:

- Pixel spine rendering if simpler UI rendering cannot meet motion and transparency needs.
- Richer but still quiet state transitions.
- Presentation-quality motion capture that mirrors real product behavior.
- A rendering layer that does not compromise text editing.

Forbidden now:

- Using Godot as the MVP core editor.
- Letting Godot own document state, block graph, keyboard semantics, IME, undo/redo, selection, recovery, or export.
- Introducing decorative motion pressure to justify engine adoption.
- Creating a second product version.

Later entry gate:

- Core text editing, IME, accessibility, selection, undo/redo, save, recovery, and export are already validated in a simpler implementation.
- Motion can be disabled globally without losing state meaning.
- Migration plan proves document semantics remain outside Godot.

### Format Expansion

Status: deferred after export trust.

Later candidates:

- steamBBCode as export-only helper for release notes and community/store text.
- `.ink` import/export or side-by-side authoring without becoming an Ink IDE.
- `.docx` clean export and limited import without becoming a Word clone.
- Advanced SRT validation without becoming video editing software.

Entry gate:

- TXT/MD/JSON/SRT export fixtures are stable.
- The feature is constrained to import/export or review handoff.
- It does not alter the default writing surface or keyboard contract.

### Pixel Expansion

Status: deferred beyond state evidence.

Allowed now:

- Focus, save, sync, export, error, recovery, processing, SRT tick, writing-depth residue.

Forbidden now:

- Pixel fonts in body text.
- Decorative backgrounds.
- Companions, avatars, mascots, badges, confetti, arcade borders, theme packs, particles, or collectible pixel identity.

Entry gate:

- State dictionary is stable.
- Static mode preserves meaning.
- Users do not describe pixels as the main product after normal writing sessions.

## 5. Block Graph Governance

The block graph is necessary, but dangerous. It should be treated as a small internal reliability model, not a product platform.

MVP block graph scope:

- `Document`, `Block`, `Edge`, `Snapshot`, and `ExportRecipe` concepts.
- Block types limited to paragraph, heading, blank, code, cue, and raw.
- Edge types limited to next, child_of, derived_from, and time_next.
- Snapshot support for autosave, manual save, crash recovery, pre-import, pre-transform, pre-export, and pre-recovery.
- Export recipes for MD, TXT, JSON snapshot/content, and SRT.

Hard boundaries:

- No visual graph editor.
- No semantic knowledge graph.
- No plugin-style block architecture.
- No collaboration or CRDT in MVP.
- No AI block suggestions in MVP.
- No leaking internal IDs, local absolute paths, system usernames, recovery logs, or sensitive machine details into exported user-facing content.

Implementation advice:

- Keep the first graph implementation boring and local.
- Store raw text recovery paths even when structured parsing fails.
- Treat parsing failure as recoverable structure failure, not writing failure.
- Separate text undo from structural undo.
- Create export snapshots before risky output.
- Make recovery visible at the edge, not through central interruption, unless continuing would cause unrecoverable data loss.

Design debt warning:

If graph abstractions appear in the UI before recovery/export reliability is proven, the product will drift from writing instrument into document workspace. That is a category change and should require explicit product approval.

## 6. Rika And Remotion Boundaries

Rika and Remotion are production aids. They are not product identity and not runtime architecture.

### Rika Boundary

Allowed:

- Explore tiny transparent pixel-state candidates.
- Produce reference-only or fixable candidates.
- Generate negative examples that clarify what not to ship.

Required before runtime:

- Candidate grading.
- Manual redraw or repair.
- Cropping, denoising, transparent edge cleanup, pixel alignment, and size verification.
- QA at 100%, 125%, 150%, and 200% scaling.
- Real UI overlay QA.

Forbidden:

- Rika raw output directly in the main editor.
- Characters, mascots, companions, avatars, stickers, decorative borders, or backgrounds.
- Assets with hidden matte, fuzzy scaling, glow, gradients, or decorative noise.
- Filenames or metadata containing account details, credentials, private URLs, or service access strings.

### Remotion Boundary

Allowed:

- Verify motion thresholds, frame timing, alpha export, and reduced/static fallback.
- Produce stills and short clips for QA and Steam presentation.
- Test save pulse, sync step, error state, recovery mark, SRT jump, writing-depth residue, and static-mode equivalence.

Forbidden:

- Using Remotion videos as runtime UI components.
- CSS transitions, CSS animations, remote assets, runtime service calls, or hidden credentials in composition requests.
- Movie-language motion that feeds back into the default product surface.
- Steam motion variants that invent UI not present in product.

Runtime preference:

- Use transparent PNG single frames and short sprite strips for product UI.
- Keep Remotion outputs as verification artifacts or presentation assets.

Design debt warning:

If generated assets enter runtime before manual repair and real UI QA, R!line will inherit visual noise as product language. The asset pipeline must reject attractive but uncontrolled outputs.

## 7. Scope Risks And Controls

| Risk | How It Appears | Governance Control |
| --- | --- | --- |
| AI scope inflation | AI becomes first-run promise or central chat surface | AI remains deferred, explicit, margin-only, preview-first, and undoable |
| Godot architecture drag | Engine work blocks text reliability | Godot waits until core editing contract is validated |
| Block graph platform drift | Internal model becomes visible graph/workspace | Graph stays local, minimal, invisible, and recovery/export focused |
| SRT category drift | Timeline gains waveform, tracks, playhead, clip tools | SRT remains cue timing and writing navigation only |
| Pixel identity drift | Pixels become theme, mascot, or decorative skin | Pixel allowed only as state evidence |
| Remotion spectacle drift | Store motion changes product expectations | Steam variant must mirror real UI and stay outside MVP implementation |
| Rika asset contamination | Raw generated artifacts become default UI | Runtime assets require manual repair and `RUNTIME_APPROVED` QA |
| Shortcut overreach | App commands override text editing habits | Body focus preserves standard text editing shortcuts |
| Recovery anxiety | Recovery UI becomes loud and keeps users watching system state | Recovery lives in edge status with calm language and clear action |
| Format overreach | `.docx`, `.ink`, Steam tooling delay core | Later formats require stable core export fixtures |
| Accessibility debt | Motion and color carry too much meaning | Static mode, reduced motion, shape/position/text evidence required |
| Marketing mismatch | Screenshots promise future features | Public assets must be reproducible from product states |

## 8. Implementation Recommendations

1. Start with a single local document path, not a project workspace.
2. Build the editor shell around a stable text column before adding panels.
3. Reserve fixed edge/status slots early so later state feedback cannot move text.
4. Implement keyboard focus layers before adding shortcuts.
5. Create the minimal block graph only after the plain writing buffer and save loop are reliable.
6. Treat MD/TXT as first export fixtures, then JSON snapshot, then SRT.
7. Implement SRT in explicit block focus so Left/Right timing shortcuts never collide with body text editing.
8. Add pixel spine only after the status model exists; pixels should display real state, not drive state.
9. Add reduce motion and static mode with the first motion implementation, not as a later accessibility patch.
10. Keep Steam screenshot states as test scenarios against the real app.
11. Use asset ingress states: request, candidate grade, manual repair, pixel QA, Remotion check, alpha export QA, real UI overlay QA, runtime approval.
12. Require a scope review for every feature that mentions AI, Godot, graph, collaboration, marketplace, Steam automation, or new file formats.

## 9. Design Debt Warnings

The following are early signs the implementation is accumulating product debt:

- The default first screen asks the user to choose a mode, template, project type, AI provider, theme, or visual identity before writing.
- Save/export/recovery status causes text layout movement.
- Pixel assets become larger than the status they explain.
- SRT screens visually resemble a video editor.
- The block graph requires users to understand blocks before they can write.
- Keyboard shortcuts feel powerful in demos but break common editing behavior.
- AI appears in navigation before the non-AI product is trustworthy.
- Godot prototypes become a reason to postpone editor reliability.
- Steam materials show interactions that are not implemented.
- Accessibility is treated as a final pass instead of a core contract.

When any of these appears, the team should stop feature work and run a product-contract review.

## 10. Governance Rules

### MVP Inclusion Rule

Include a feature only if it protects writing continuity, state trust, recovery, or core format migration.

### MVP Exclusion Rule

Exclude features whose primary value is spectacle, automation, marketing convenience, engine exploration, future extensibility, or identity decoration.

### Text Stability Rule

If a feature can move the current sentence, redesign it, delay it, or remove it.

### Keyboard Rule

Body text focus owns normal editing behavior. App commands must live in explicit non-body focus layers.

### Pixel Rule

Pixel is evidence, not decoration.

### Motion Rule

Motion may prove continuity, but must not reward speed, distract from text, or carry meaning that static mode cannot preserve.

### SRT Rule

SRT is a writing timeline for timed text. It is not a video editor.

### AI Rule

AI belongs in the margin later, never in the active sentence by default.

### Godot Rule

Godot may improve rendering later, but must not own writing semantics.

### Block Graph Rule

The graph exists to save, recover, undo, and export. It does not become the interface.

### Steam Rule

Steam presentation may stage clarity, not fiction.

## 11. Final Self-Check

- MVP boundary is explicit.
- Deferred items and entry gates are explicit.
- Godot is defined as a later refactor, not MVP architecture.
- AI-as-margin is deferred and bounded.
- Block graph is minimal, internal, and risk-governed.
- Rika and Remotion are bounded as production and verification aids.
- Scope risks, governance rules, implementation advice, and design debt warnings are included.
- No external API call is requested or described as part of this analysis.
- No credentials, provider values, private URLs, access tokens, or sensitive strings are included.
- No unfinished markers are present.
