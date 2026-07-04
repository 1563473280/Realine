# B5 Accessibility / Reduced Motion Final Thinking

Agent: R!line Round 3 / Group B / Agent B5  
Role: Final Accessibility / Reduced Motion  
Board: `B5_accessibility_reduced_motion_final_board.png`  
Canvas: 1920 x 1400

## Inputs Read

- `round-2/group-b-pixel-motion-refinement/B5_pixel_production_rules_thinking.md`
- `round-2/group-c-brand-steam-refinement/C5_brand_qa_gate_refined_thinking.md`
- `round-3/group-b-final-motion-pixel/B1_motion_contract_final_thinking.md`
- `round-3/group-b-final-motion-pixel/B2_srt_snap_interaction_final_thinking.md`
- `round-3/group-b-final-motion-pixel/B3_pixel_token_sheet_final_thinking.md`

No Rika call was made. No API key was read or written.

## Final Gate Purpose

This board is the final accessibility gate for the Round 3 motion and pixel system. It does not invent new motion. It decides whether an existing UI, SRT snap, or pixel token can ship when motion is reduced, colors are indistinguishable, keyboard focus is required, text must remain readable, and animation must not flash or loop.

The pass condition is simple: the writing surface must still communicate the same state with motion removed, color removed, and keyboard-only navigation.

## Reduced Motion Static Tokens

`prefers-reduced-motion: reduce` replaces every proof animation with the final static state token at the same event edge. It must not use transform, travel, shimmer, pulse, looping opacity, spring overshoot, or camera movement.

Static fallbacks:

- Focus: final asymmetric side-pixel wake token, outside active sentence, `4-8 px` from caret.
- Save: final graphite/silver spine cell with one cyan confirmation pixel.
- Recovery available: final margin thread in the bottom gutter with lead/rest distinction visible by shape.
- Recovery complete: final joined thread, cyan lead settled to silver or graphite.
- SRT snap: final notch/bead locked to the timing tick.
- Line continuity: final square node on the existing path.
- Export ready: final bracket and terminal ready pixel.
- Conflict: final amber notch with graphite edge, static until resolved.

The reduced-motion frame is not a blanked-out mode. It preserves state evidence without movement.

## Color-Blind And Low-Contrast Risks

Every state must be legible without relying on hue alone. Cyan, blue, amber, graphite, and silver can support recognition, but shape, position, and text-adjacent geometry carry the meaning.

Minimum gate:

- Normal UI text on cream should meet at least `4.5:1` contrast.
- Large labels and state captions should meet at least `3:1`.
- Non-text state evidence, focus outlines, timing notches, and active edges should meet at least `3:1` against the adjacent field.
- Amber conflict cannot be the only difference from save/snap. It must use a notch or broken-edge shape.
- Cyan snap/save cannot be the only difference from focus/flow. It must use the correct event-edge placement and token silhouette.
- Silver infrastructure cannot be used as the only active-state indicator on cream.

## Keyboard Focus Visibility

Keyboard focus must be visible in every interactive surface: active sentence controls, SRT block edges, timeline role lanes, command rail, export actions, and recovery affordances.

Focus rules:

- Use a stable `2 px` graphite outline plus a `1 px` cyan inner or side edge for focused writing controls.
- Keep the outline outside text glyphs and outside the active sentence body.
- Do not replace focus with a hover-only color change.
- Do not animate focus with a loop. Entry may be instant or a single `120-160 ms` opacity settle; reduced motion is instant.
- Focus remains visible when a snap token, save cell, or recovery thread appears nearby.

## SRT Snap Must Not Depend On Color

SRT snap is a boundary state, not a cyan decoration. The locked state must be recognizable in grayscale and color-blind simulations.

Required redundant cues:

- Position: the token sits on the focused timing edge, aligned to the boundary tick.
- Shape: use a notch, clamp, or two-pixel bead that physically meets the timing tick.
- Structure: the active block edge stops at the neighbor boundary; the next press release is a separate state.
- Optional label: compact time text may update, but subtitle text must not flash, recolor, or shift.

Rejected snap cues:

- A color-only cyan flash.
- A timeline glow or video-editor transport metaphor.
- A token floating away from the active edge.
- A snap mark inside subtitle text.

## Text Must Not Be Obscured By Motion

The active sentence and current subtitle text are protected zones. Pixels, focus outlines, recovery threads, command layers, and SRT snap proof cannot cover, push, blur, dim, or rewrap the text.

Protected geometry:

- Layout shift remains `0 px`.
- Event-edge tokens stay outside glyph bounds.
- Command overlays use fixed rails or prompt strips; they do not cover the active line.
- Recovery proof stays in the bottom gutter.
- Export/save proof stays in the state spine or export gutter.
- Focus outlines sit outside the text box or block edge.

If the text becomes harder to read during a state change, the candidate fails even if the token itself is attractive.

## Pixel Flicker And Loop Gate

R!line pixel motion is a proof, not ambient animation. Routine loops are rejected.

Hard limits:

- No continuous pulsing around the active sentence.
- No alternating high-contrast pixel flashes.
- No opacity cycling after the settle window.
- No shimmer, scanline, sparkle, or checkerboard animation.
- No more than three visible proof frames for routine state changes.
- No state evidence may flash faster than a conservative accessibility threshold; avoid any repeated flashing entirely.
- Recovery may have the longest proof, `300-500 ms`, but it still settles to static.

## Final Candidate Checklist

A Round 3 motion/pixel candidate passes B5 only when all answers are yes:

- Does reduced motion show the same final state as a static token?
- Does the cue remain understandable without hue?
- Is keyboard focus visible and separate from hover?
- Does SRT snap use edge position and shape, not color alone?
- Is active text never covered, shifted, dimmed, blurred, or rewrapped?
- Are all routine animations one-shot and settled, with no flicker loop?
- Are pixel tokens placed only at event edges?
- Does the result still read as a quiet R!line writing product?

If any answer is no, the candidate is **revise**. If it depends on category drift, flashing, text obstruction, or color-only meaning, it is **reject**.

## Board Construction

The PNG board is a visual accessibility specification with six gates:

1. Reduced motion static tokens.
2. Hue-removed / low-contrast risk checks.
3. Keyboard focus visibility.
4. SRT snap redundant cues.
5. Text protected from motion.
6. Pixel flicker and loop rejection.

Each gate shows a pass example and a fail example. The bottom rail converts the board into implementation checks: static fallback, non-color cue, visible focus, no text obstruction, and no loops.
