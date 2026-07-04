# R!line Grand Design / Round 3 Director Review

## 1. Final Selection

After three rounds and 45 agent design documents, the final product direction is:

**Version 1: Quiet Writing Instrument with Pixel Spine**

This is the implementation direction. R!line should be a keyboard-first desktop writing instrument where the main surface is always ready for text, and pixel marks act only as minimal technical evidence for focus, save, sync, recovery, SRT timing, and processing.

The optional secondary version is:

**Version 2: Steam / Motion Presentation Variant**

This is not a separate product UI. It is a presentation layer for Steam screenshots, short motion clips, and public-facing explanation. It may stage the product more clearly, but it must not invent UI that the real product does not have.

## 2. Final Product Definition

R!line is not a pixel-art editor, not an AI writing assistant, and not a full document-management workspace.

R!line is a writing instrument for preserving continuity:

- Open and write.
- Switch pages without losing the current sentence.
- Adjust structured writing tasks without leaving the keyboard.
- Trust save/recovery/export without watching the system.
- Let pixel marks prove that technology is present, without letting technology take the stage.

## 3. MVP Boundary

MVP should include:

- MD, TXT, JSON, and SRT writing surfaces.
- Left rail pages and keyboard-first navigation.
- Configurable `Ctrl+1..9` type slots.
- `Ctrl+Enter` new page behavior.
- Recoverable delete and visible recovery path.
- SRT block selection with Up/Down.
- SRT duration adjustment with Left/Right, 0.1s base unit, snap points, and fast +1s behavior.
- Click-to-jump from SRT timeline block to source page/block.
- Quiet local save, save failure state, export snapshot, and basic recovery.
- Pixel state dictionary for focus/save/sync/error/recovery/SRT tick.
- Reduce motion/static mode.
- Steam-ready screenshot states based on real UI.

MVP should defer:

- AI-as-margin implementation.
- steamBBCode, `.ink`, `.docx`, and deeper format ecosystem.
- Godot rewrite.
- Decorative pixel ambience.
- Advanced cloud collaboration.
- Full block graph as a large internal platform.

MVP must forbid:

- Pixel fonts in body text.
- Permanent AI chat panel or companion character in the main writing surface.
- Central modals for recoverable actions.
- Text layout movement caused by save/sync/mode/animation.
- Hijacking normal text editing shortcuts in body focus.
- Marketing screenshots that cannot be reproduced in product.

## 4. Final Design Rules

### Main Surface

The central writing surface is the product. Toolbars, rails, timelines, status marks, and panels exist only to return the writer to text.

The current sentence must not move because of:

- Save or sync state
- Mode switch
- SRT timeline update
- Pixel animation
- Future AI processing
- Error state
- Export status

### Keyboard

Keyboard-first means stable layers, not shortcut abundance.

Text focus keeps familiar editing behavior. App navigation becomes active only in rail, command, confirm, or SRT block focus. SRT duration uses Left/Right only when a subtitle block has explicit block focus.

### Pixel

Pixel is a state bit.

Allowed: focus point, save mark, sync tick, SRT tick, recovery mark, processing pulse.

Forbidden: pixel body font, decorative background, mascot, arcade border, celebration animation, AI face.

### Motion

Motion must prove continuity, not reward speed.

Writing depth can move from silence to flow through subtle edge/color changes, but stop typing enters afterglow. Pause is thinking, not abandonment.

### SRT

SRT is a writing timeline, not editing software.

The right-side vertical timeline is the primary overview. Blocks are clickable, role-colored, keyboard-adjustable, and exportable. Overlaps are represented by foreground/current block and offset background blocks.

### AI

AI is future-facing and margin-only.

It may explain, validate, summarize, or assist only after explicit invocation or in review contexts. It must not speak into active writing by default.

## 5. Final Acceptance Gate

Before implementation is considered polished, the product must pass:

- Open-and-write without onboarding.
- Keyboard-only page creation, switching, deletion, recovery.
- MD/TXT/JSON/SRT type switching without text anchor loss.
- SRT block selection, duration adjustment, snap, overlap, and export.
- Save failure and recovery without hidden data loss.
- Export snapshot before risky output.
- Reduce motion with no loss of meaning.
- High contrast and non-color-only status comprehension.
- Steam screenshots reproduced from real product states.

## 6. Director Synthesis

R!line's strongest version is not louder than Typora, not more animated than Claude, and not more feature-heavy than a writing suite.

Its strongest version is more trustworthy at the exact moment a thought is forming.

The philosophy can be expressed as:

**Cream defines silence. Gray defines structure. Cyan defines motion. Blue defines awakening.**

But the product promise should be simpler:

**打开，落字，继续。**

That is the final direction.
