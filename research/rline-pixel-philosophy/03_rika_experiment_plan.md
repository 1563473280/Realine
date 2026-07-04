# Rika Pixel Experiment Plan

## Goal

Use Rika AI as a candidate generator for R!line pixel motion ideas.

The goal is not to create final production sprites. The goal is to test whether small pixel artifacts can carry R!line's tone:

- quiet
- humane
- local-first
- Claude-like but not copied
- warm technical
- low-noise
- compatible with Cream / Graphite / Silver / Halo Cyan / Bianchi Blue

## Constraint

Rika's sample API expects one or two input images and generates animation from them. Therefore, the first experiment should use hand-authored local pixel start/end frames instead of pure text prompts.

## First Experiments

### 1. Companion Breathing Glyph

Purpose:
Small logo-adjacent companion mark. It should feel aware without becoming cute.

Input:
- start: a 128x128 pixel glyph with cream body, graphite silhouette, silver structure, one dim Bianchi Blue signal pixel.
- end: same glyph with a slightly brighter Halo Cyan rim and raised signal pixel.

Prompt:
`native pixel art companion glyph breathing animation for a calm writing app, quiet human-tech presence, cream graphite silver halo cyan bianchi blue, subtle idle motion, no face, no mascot, no neon`

Evaluation:
- Still frame reads at 32px.
- Motion does not look like a toy.
- Blue/cyan feels like a living cursor, not cyberpunk light.

### 2. Quiet Save Mark

Purpose:
Replace loud saved checkmark with a small local archive gesture.

Input:
- start: document tile above archive slot.
- end: document tile settled into slot with one cyan confirmation glint.

Prompt:
`native pixel art quiet saved feedback animation, cream document tile settling into graphite archive slot, silver structure, one bianchi blue confirmation pixel, calm reliable local-first writing software`

Evaluation:
- Expresses saved without green checkmark cliche.
- One-second animation can be read without attention capture.

### 3. SRT Timeline Breath Tick

Purpose:
Make SRT time anchors feel precise and alive.

Input:
- start: vertical graphite tick with cream cap.
- end: tick with small Halo Cyan bead at anchor point.

Prompt:
`native pixel art SRT subtitle timeline marker animation, precise timestamp tick, cream cap graphite stem silver rail halo cyan anchor bead, minimal editor UI, functional not decorative`

Evaluation:
- Still usable at 16px wide.
- Does not obscure timeline content.
- Reads as time, not magic.

## Negative Prompt

`cyberpunk neon, oversaturated glow, kawaii mascot, chibi, anime face, sakura, zen circle, lotus, shrine, monk symbols, corporate 3D icon, glossy vector, soft blur, gradients, photorealism, excessive cuteness, harsh sci-fi HUD, black void background, unreadable tiny text, fake pixel filter`

## Candidate Review

Every generated output should be treated as `workflow_candidate`.

Review dimensions:

- palette discipline
- hard pixel edges
- silhouette readability
- alpha / background cleanliness
- motion quietness
- product fit
- scale fit
- does it support writing or ask to be watched?

Accepted candidates can inspire hand-authored production sprites later.

