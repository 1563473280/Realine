# C1 Steam Hero Screenshot Final Thinking

## Deliverable

- Board: `C1_steam_hero_final_board.png`
- Size: 1920 x 1080 PNG
- Role: Steam store first screenshot / hero screenshot

## Design Intent

This board treats Steam's first impression as a real product view, not a poster. The main read is the R!line writing surface: left pages rail, central writing pane, active sentence, edge state panel, local recovery fragment, and small command/status affordances.

The Steam-facing copy is intentionally short and plain: "Keyboard-first writing. Recover without breaking flow." and "Write steady. Stay in the sentence." These lines explain the product promise without turning the interface into a marketing page.

## Visual Decisions

- Cream remains the dominant field, with graphite text and silver structure so the image feels quiet and instrument-like.
- Halo Cyan is used only for selected state, state proof, and pixel evidence.
- Bianchi Blue appears only as the active cursor / flow evidence, not as ambient decoration.
- The active sentence is visually heavier than all controls. Recovery and save details stay beside the writing edge instead of covering the sentence.
- The product window fills most of the frame so the viewer immediately understands this is a writing tool.

## Tradeoffs

- I did not use a dramatic key-art composition. That would be more capsule-like, but it would risk violating the Round 3 rule that Steam should first see the actual writing surface.
- I kept the right edge state visible rather than hiding it for a cleaner screenshot, because recoverability is one of the product's clearest differentiators.
- I avoided large decorative pixel motifs. The pixel marks are small, asymmetric event evidence, matching the product philosophy that pixels are bit/code proof rather than ornament.
- I used a composed product screenshot instead of an abstract marketing line so the board can stand as a realistic first screenshot candidate.

## Elements Carried From Earlier Rounds

- From A1: cream-led main writing surface, current sentence first, left pages rail, right edge state, recoverable fragment card, no modal over the active line.
- From A2: readable product behavior language around local save / timing without letting timing controls dominate the writing.
- From B3: production pixel restraint: cyan + graphite + rare blue, event-edge placement, no crosshair, no wallpaper pixels, no routine loop.
- From the Round 2 director review: product UI must be visible, Steam first sees a real writing surface, pixels appear only at the event edge, and R!line should feel like software that proves softly that the line is still there.

## Online Risks

- This is a final design mockup, not an actual captured build. If the shipped UI differs materially, the screenshot should be recaptured or the implementation should align before store submission.
- At small Steam thumbnail size, the interface reads clearly but secondary copy may become too subtle. The first line and active sentence should remain the priority.
- The cyan and blue token placement should stay tied to real state changes in implementation. If these become static decorations, the core brand rule weakens.
- The right recovery card is clear in 1920 x 1080, but localization or longer copy could overflow unless the live UI has fixed constraints.

## Production Notes

- No API key was read or written.
- No Rika call was made.
- The PNG was drawn locally and written only to the assigned C1 output path.
