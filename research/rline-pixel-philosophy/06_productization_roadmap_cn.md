# R!line Pixel Productization Roadmap

## 1. Immediate UI Polish

These can be explored inside the current HTML / pywebview build.

### A. Pixel Status Dot System

Replace or complement current plain status dots with tiny pixel-state marks:

- saved: quiet archive pixel
- saving: dim-to-bright pulse
- local-only: small solid graphite tile
- exporting: two-step block transfer
- needs confirmation: Bianchi Blue hinge pixel

Rule:
No animation longer than 700ms unless it is a background writing-depth state.

### B. SRT Timeline Pixel Grammar

Use the SRT breath tick as the first functional pixel language.

Possible states:

- ordinary timestamp: Silver tick
- selected timestamp: Halo Cyan bead
- snap point: Bianchi Blue center pixel
- speaker shift: split-pillar marker
- overlap: offset shadow bead

This is the safest place to introduce pixel art because it carries information, not decoration.

### C. Writing-Depth Micro Field

Instead of visible illustrations, use very small pixel clusters behind or near the active line:

- idle: no cluster
- writing: one low-opacity cyan pixel bead near cursor lane
- deep writing: a few rectangular clusters in the margin
- paused: clusters dim and settle

Rule:
Never move text. Never change line height. Never create flicker.

## 2. Near-Term Asset Work

### A. Hand-Authored Production Candidates

The Rika outputs should be used as references for hand-authored transparent RGBA pixel masters:

- `companion_breath_64`
- `srt_tick_24x48`
- `save_settle_64`

Each should have:

- source Aseprite or layered PNG
- 8-frame preview GIF
- transparent RGBA
- fixed palette
- nearest-neighbor scaling
- no black background
- QA manifest

### B. Moment Capsule Prototype

Design a static visual stamp generated after a session:

Inputs:

- document type
- session duration
- words / blocks written
- local save status
- export status

Output:

- one 96x96 or 160x90 pixel stamp

Meaning:
Not a badge. Not a streak. A small pressed-flower trace of one writing session.

## 3. Later Product Directions

### A. Document Map

Represent a project as a low-resolution map:

- chapters as rooms
- paragraphs as blocks
- unresolved notes as dim pixels
- exported pieces as sealed tiles

This should wait until project/library structure exists.

### B. Format Material Badges

Each document type can become a material:

- MD: paper line
- TXT: blank draft tile
- JSON: structured lattice
- SRT: time rail
- ink: branching line
- DOCX: page stack
- BBCode: forum strip

These should be used in navigation, export panels, and Steam screenshots.

### C. Steam Capsule Language

Steam visuals should show:

- real UI
- local files
- multiple formats
- quiet workbench feeling
- restrained pixel support art

Avoid:

- over-cute mascot
- big marketing text
- fake gameplay vibe
- full cyber pixel city

## 4. What To Do Next In Code

Recommended first implementation pass:

1. Add a small pixel state icon slot in the status bar.
2. Use static hand-authored 16/24px SVG/CSS pixel glyphs first, not image sprites.
3. Add SRT selected snap marker as CSS pixel blocks.
4. Add `image-rendering: pixelated` for pixel assets.
5. Add a reduced-motion fallback.
6. Keep all pixel features behind simple CSS classes so they can be removed if they distract.

Do not integrate the Rika output directly into the editor yet.

## 5. R!line Pixel Principle

Pixel art should make the invisible material of writing visible:

- a saved line
- a held thought
- a timestamp
- a pause
- a finished session
- a local trace

If a pixel element does not clarify one of these, it is probably decoration.

