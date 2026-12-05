# Phase 4 — Independent motion review

**Status:** Ready for independent creative review. Owner approval remains pending at boundary #5.

## Review materials

Open [storyboard.html](storyboard.html) in a browser. The board is self-contained: its CSS, JavaScript, illustrations, and filmstrips are embedded. It needs no server, dependencies, or network connection. Read [STORYBOARD.md](STORYBOARD.md) alongside it for the motion intent, draft timing ranges, interruption rules, and accessibility alternatives.

| Study | Compare on the board | Recording |
|---|---|---|
| About methodology | [Hybrid, Analytical, and Landscape](storyboard.html#method). Select a treatment, then choose any of the three methodology steps. Try going from 01 directly to 03, then back to 02. Use **Show stills only** to compare the same states without motion. | [Hybrid About · live demo, 6 s](recordings/hybrid-about.webm). Shows forward, reverse, direct selection, and the instant stills mode. |
| Desktop chapter cascade | [Anchored handoff vs. Held seam](storyboard.html#travel). Compare a single vertical handoff with the alternative that gives the seam more time. | [Anchored handoff · filmstrip playback, 4 s](recordings/anchored-handoff-filmstrip.webm). |
| Contact reveal | [Cumulative reveal vs. Single handoff](storyboard.html#close). Compare near-then-far skyline detail with a single resolve, both within Contact B. | [Horizon resolves · filmstrip playback, 4 s](recordings/horizon-resolves-filmstrip.webm). |

The silent WebM clips were recorded in Chromium at 960×540. The two filmstrip clips play the existing start, middle, and end frames with viewing holds. They show sequencing, not proposed duration, easing, interruption behavior, or performance. The live About clip records the actual review prototype, not a production animation.

## Existing evidence

- [Source filmstrips and observations](STORYBOARD.md#evidence-actually-inspected) link directly to the inspected Stripe, Chemistry, New Ventures, and Alethia captures and distinguish still-image observations from code-level findings.
- [Storyboard interaction checks](STORYBOARD.md#verification-and-approval) cover 1440px, 390px, and 320px Chromium viewports, the About treatment controls, direct and reverse navigation, keyboard, and reduced motion.
- [Approved Phase 3 structural evidence](../phase-3-wireframes/CONSOLIDATED.md#rendered-review-evidence) includes the underlying role, gallery, carousel, navigation, and responsive states. The [About state captures](../phase-3-wireframes/CONSOLIDATED.md#targeted-about-refinement--three-states) separately show the approved static layout.
- The review clips were decoded in Chromium and checked at sampled points. No new reference research or production performance testing was performed.

## Questions for the independent reviewer

1. Does the Hybrid treatment make the shift from parts to relationships to a practical direction clearer than Analytical or Landscape, without stealing attention from the explanation?
2. Does Anchored handoff communicate continuity more clearly than Held seam while keeping the destination easy to reach?
3. Does Horizon resolves make the city feel earned, or would Single handoff make for a more confident conclusion?

Recommend a treatment for each study and flag any revisions needed before approval. Exact implementation timing, artwork, and rendering architecture are outside this review.
