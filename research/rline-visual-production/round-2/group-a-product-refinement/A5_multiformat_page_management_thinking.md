# A5 Multiformat Page Management Refinement

Agent: R!line Round 2 / Group A / A5  
Focus: Multi-format page management, light product refinement

## Reading From Round 1

The director review keeps A3's multiformat direction as useful feature breadth, but rejects its dark console/game weight as a product default. The Round 2 correction is to make multiformat management feel like a quiet writing instrument: cream field, graphite structure, sparse cyan motion, and functional state pixels only where they prove that the system is awake.

This board therefore keeps A3's core idea:

- MD, TXT, JSON, and SRT are currently supported writing page types.
- Each document type has its own page rules, syntax cues, validation, and side structure.
- All types still share one quiet writing kernel: buffer, undo, snapshots, recovery, export, and cursor continuity.
- `Ctrl+1..9` type slots are configurable, but they live inside the writing tool as a light control strip, not as a settings/admin page.

## Refinement Decision

The board shifts from "four game-like modes" to "one desk with separate page trays." The page stack is the main evidence: every page belongs to a type, but the user never leaves the writing surface. Type changes are represented as small slot bindings and page-level chips, not as large mode screens.

The current support row is explicit:

- `Ctrl+1` MD
- `Ctrl+2` TXT
- `Ctrl+3` JSON
- `Ctrl+4` SRT

The future slots are shown as light placeholders:

- docx
- ink
- BBCode
- txt variant / custom plain text binding

This avoids promising a finished backend for future types while making the type-slot model legible.

## UI Composition

The mockup uses a 1920 x 1200 product-board frame.

1. Left rail: format-aware page stack  
   Pages are grouped by document type with small chips, local metadata, and subtle active selection. This shows that different document types are managed as separate pages rather than mixed into one global mode.

2. Top strip: configurable `Ctrl+1..9` type slots  
   The strip is compact and embedded in the editor chrome. Slots 1-4 are active current support; slots 5-8 show future bindings; slot 9 remains custom/empty. The label says "configure in place" to make configurability clear without turning the image into a preferences screen.

3. Center: one quiet kernel, four page rules  
   The MD, TXT, JSON, and SRT panels share the same margins, typography, cursor rhythm, save line, and calm chrome. Their differences happen only in the content rule layer: markdown structure, plain text flow, JSON validation, and SRT timing blocks.

4. Right rail: type slots and kernel evidence  
   The right side summarizes the shared kernel and shows tiny functional state pixels for save, parse, snap, recover, and export. It is deliberately quiet: evidence, not decoration.

## Visual Tone

The palette removes the Round 1 dark console field.

- Cream is the primary surface.
- Graphite defines structure and readable hierarchy.
- Warm paper tints separate page areas.
- Cyan appears only as cursor/continuity and small motion evidence.
- Type colors are muted labels, not separate themes.

No mascot, no AI chat framing, no cyber/neon, no modal settings screen, and no Rika/API asset generation are used.

## Intended Takeaway

R!line can manage several document formats without becoming several apps. The user can assign `Ctrl+1..9` to document types, open each type as its own page, and still remain inside one quiet writing kernel.
