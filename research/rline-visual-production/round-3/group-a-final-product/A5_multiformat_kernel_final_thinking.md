# A5 Multiformat Kernel Final Thinking

Agent: R!line Round 3 / Group A / A5  
Role: Multiformat Kernel Final Candidate  
Output board: `A5_multiformat_kernel_final_board.png`  
Canvas: 1920 x 1200

## Inputs Read

- `round-2/director_round2_review.md`
- `round-2/group-a-product-refinement/A5_multiformat_page_management_thinking.md`
- Round 2 A5 board was visually checked for composition, hierarchy, and whether the type controls felt too much like a settings surface.

No Rika call was made. No API key was read or written.

## Final Candidate Position

This board makes multiformat writing feel like a native part of the writing tool, not a preferences screen. MD, TXT, JSON, and SRT are shown as usable now. Future bindings are present as quiet in-place slots: docx, ink, BBCode, txt variant, and custom.

The product read is:

**separate document pages; one continuous writing kernel.**

## Board Decisions

### Lightweight Type Management

The top of the editor uses compact document-type chips and `Ctrl+1..9` slots inside the writing chrome. The active controls look like local writing targets, not admin configuration. Future slots are ghosted and labeled as later bindings, so the board shows configurability without claiming those formats are complete.

### Page Types Are Separate

The left rail groups pages by document type. Each page keeps its own local rules and visible status:

- MD keeps outline and markdown hints.
- TXT keeps plain prose flow.
- JSON keeps structure and validation.
- SRT keeps timing and caption blocks.

The current page is selected in the stack, but the page type does not take over the whole application as a separate mode.

### Shared Kernel Is Explicit

The center editor shows one active writing buffer with the current sentence first. The same kernel strip carries buffer, undo, snapshot, export, recovery, and cursor continuity. These are drawn as shared rails and state tokens that cross the format cards rather than repeating as four unrelated apps.

### Format Examples Stay Product-Like

The board includes small MD, TXT, JSON, and SRT working regions. They are evidence of page behavior, not a feature gallery. The SRT area uses timing as attached metadata while keeping caption text larger than the controls. JSON validation appears as a quiet margin state, not a modal warning.

### Cursor Continuity

A cyan continuity line runs from the current sentence through the document tabs and down the shared kernel evidence. It is deliberately thin and functional. It proves that switching pages or formats does not break the cursor, undo stack, snapshot chain, recovery state, or export path.

## Visual Tone

- Cream-led product surface.
- Graphite hierarchy and restrained borders.
- Muted type colors only for local labels.
- Cyan only for cursor and continuity evidence.
- No modal, no mascot, no wallpaper pixels, no AI chat, no video editor drift, no settings-backend layout.

## QA Against Round 3 Gate

- Cream main product surface: yes
- Current sentence remains visible and primary: yes
- MD/TXT/JSON/SRT shown as available now: yes
- docx/ink/BBCode/txt/custom shown as future configurable slots: yes
- Different document types have separate page management: yes
- Buffer, undo, snapshot, export, recovery, and cursor continuity are shared: yes
- Type management is inside the writing tool, not a settings screen: yes
- No Rika call or API key use: yes
- Readable text, no mojibake or placeholders: yes

## Implementation Note For Later Agents

The multiformat kernel should treat document type as page-local behavior over a shared editor core. Switching types must preserve cursor continuity where possible, keep undo and snapshots coherent, and route export/recovery through the same quiet margin states rather than separate format-specific dialogs.
