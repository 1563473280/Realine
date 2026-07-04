# B1 Round 2 Rika Asset QA Thinking

Date: 2026-07-02

Source review: `research/rline-visual-production/round-1/director_round1_review.md`

Asset source: `research/rline-visual-production/assets/round2_rika_batch`

QA frame: Round 1 established that R!line pixels should be quiet state evidence, not retro decoration. This board therefore judges each Rika output inside a product moment: SRT snap, uninterrupted writing line, small identity fallback, and margin recovery.

## Batch Technical Read

- All four required assets are present: `srt_snap_tick_minimal`, `line_continuity_node`, `icon_exclamation_fallback`, `recover_margin_thread_refined`.
- Each asset has a raw `rika_output_1.png` sheet at `512x256`, RGB, with eight extracted `128x128` frames.
- The frames embed cream backgrounds and do not provide production-ready transparent alpha. They are acceptable for Round 2 visual QA boards and direction selection, not final app sprites.
- Motion is very subtle across the batch. For R!line this is not automatically bad, because most of these marks should appear at event edges and settle. It does mean that final implementation can often use a static or two-state sprite rather than carrying a full idle animation.

## Verdicts

### srt_snap_tick_minimal - KEEP

Product context: SRT vertical timeline beside the selected subtitle block, appearing when keyboard timing snaps by 0.1s.

State evidence read: Strong. The asset shows one graphite time line, one cyan snap notch, and a tiny role bead. It explains timing alignment without becoming a tutorial overlay.

Why keep: It is much simpler than the Round 1 concern about a stacked/decorative SRT tick. It supports the director note that SRT should feel like writing with time attached.

Production caveat: The cross shape can start to feel like a target/crosshair at larger scale. Keep it small and vertical-lane-bound. Rebuild or clean to transparent alpha before production use.

### line_continuity_node - KEEP

Product context: A small node on the uninterrupted cyan writing line, used when a sentence/caret/state path stays connected across the surface.

State evidence read: Strongest in the batch. It is literally one cyan line passing through one small pixel joint. It does not read as wallpaper, badge, or mascot.

Why keep: This directly supports the Steam-facing and product-facing idea of "do not lose the line" without slogan text.

Production caveat: The animation adds little beyond static confirmation. Final product can likely use a static sprite, or a two-frame pulse only when a continuity event is confirmed.

### icon_exclamation_fallback - REFINE

Product context: 16px/32px app, Steam, or small UI identity fallback where the full companion glyph is too detailed.

State evidence read: Mixed. As a brand fallback it has a valid job, but it is less state-evidence-like than the other three. The exclamation survives; the halo fragment becomes ambiguous at small scale.

Why refine: At 16px the mark risks reading like a question mark, umbrella, or decorative cyan ornament. Round 1 asked for an exclamation mark plus one cyan line as small-size identity; this output is close but still too halo-led.

Revision target: Make the vertical exclamation dominant, reduce the arc to a short line fragment, and test as a static 16px and 32px mark before any motion.

### recover_margin_thread_refined - REFINE

Product context: Margin recovery cue after undo/restore, showing a thread of text being restored without modal interruption.

State evidence read: Good direction, not fully clear yet. It is calm and margin-bound, and the cyan confirmation pixel helps it read as recovery rather than celebration. However, the relation between the bracket/path and restored inline text is still abstract.

Why refine: Round 1 asked for a calmer recovery thread with more readable inline restoration. This output is calmer, but the "thread restores text" meaning needs to be more explicit.

Revision target: Keep the margin anchor and cyan confirmation pixel, but show a clearer before/after text fragment or rejoining line segment. Keep it sparse; do not turn it into a decorative flourish.

## Board Output

`B1_round2_rika_asset_qa_board.png` embeds real Rika frame thumbnails for all four assets and places each in a product-use context. The board uses KEEP for the two strongest state-evidence candidates and REFINE for the two assets that need clearer small-size/state semantics.

No assets are REJECT in this batch. The blocking issue is production readiness, not direction: all four need transparent asset cleanup or redraw before final app integration.
