# A1 Main Surface Thinking

Agent: A1  
Group: A - Product Surface Mockups  
Round: Visual Production Round 1  
Artifact: `A1_main_surface_mockup.png`

## Direction Name

**Edge Ledger Surface**

This mockup treats R!line as a quiet writing instrument with a narrow technical ledger at the edge of attention. The central promise is simple: the sentence stays still, while the product proves that save, sync, recovery, export, and SRT timing are alive through small pixel evidence.

## Source Constraints Read

- Final direction is **Quiet Writing Instrument with Pixel Spine**.
- Main writing must be calm, keyboard-first, and direct.
- Pixel marks should express state, not become decoration.
- Body text must not use pixel fonts.
- Recovery and save trust are product-level features, not secondary status copy.
- SRT should be visible as a proving ground without turning the main screen into a video editor.

## Visual Decisions

### 1. Writing Surface First

The largest area is an uninterrupted writing plane. The current sentence receives only a small cyan cursor block and a tiny pixel echo in the margin. There is no floating assistant, no modal, no toolbar near the sentence, and no state panel crossing the writing flow.

The editor uses a readable CJK UI font rather than a pixel font. The tone is quiet but not empty: the surface has a slight paper grain, faint focus corner ticks, and restrained divider lines so it still feels like a designed instrument.

### 2. Left Rail as Keyboard Page Slots

The left rail shows numbered page slots as stable keyboard destinations. The active page is page 2, marked by a tiny cyan pixel. Other pages keep muted state marks. This supports the MVP idea of predictable keyboard page switching without making the rail visually dominant.

### 3. Pixel Spine as State Ledger

The right side replaces a status card with a vertical pixel spine. It is not a decorative border; each cluster has a terse state label:

- `LOCAL` / saved time
- `SYNC` / idle
- `SNAPSHOT` / ready count
- `SRT` / snap amount
- `EXPORT` / clean
- `RECOVER` / quiet

The pixels are deliberately square, small, and aligned to a vertical rule. Their role is evidence: something happened, nothing interrupted the writer.

### 4. SRT Preview Without Mode Theft

The mockup includes a slim SRT timing preview near the editor edge. It shows the product can respect time-coded writing, but it remains secondary. The active timing row has a small cyan tick and a hairline bar, suggesting click-to-jump and 0.1s adjustment without presenting a full timeline editor.

### 5. Recovery as Quiet Trust

Snapshots appear as a small bar sequence under the spine, with recent save and restore slot status. This avoids a modal-heavy recovery story. The writer can know recovery exists without being forced to stop writing to inspect it.

## Color and Typography

The palette avoids a pure beige-only minimalism. It uses warm paper, cool green-gray rails, graphite text, and restrained technical accents:

- Cyan: active cursor, local save, current timing snap
- Moss: sync stability
- Amber/clay: snapshot and recovery
- Blue-gray: SRT technical state
- Pale neutral: export and idle states

Typography is intentionally non-pixel for body content. Pixel language is reserved for state marks only.

## What This Mockup Tests

This direction tests whether R!line can feel technically trustworthy without becoming a dashboard. The visual answer is: keep the writing plane still, and move machine state into a thin edge ledger.

The screenshot also tests whether SRT, snapshots, export, and mode switching can coexist on the main surface without stealing identity from writing. They can, if each is reduced to a precise state mark and only expands when explicitly requested.

## Risks

- The right spine may need even stronger hierarchy in later rounds so that critical recovery states are legible at smaller screenshot sizes.
- The SRT preview is intentionally subtle; Round 2 should produce a dedicated SRT-focused mockup to validate timeline editing and overlap states.
- The paper grain should stay extremely low contrast in implementation to avoid feeling decorative.

## Round 2 Suggestions

- Make a state matrix for the pixel spine: idle, saving, saved, conflict, recoverable, exporting, export failed, SRT overlap.
- Produce one focused SRT surface based on the same spine language.
- Produce one save/recovery state board showing the same layout before, during, and after a recoverable interruption.
- Define exact pixel sizes, spacing, and reduce-motion/static equivalents.
