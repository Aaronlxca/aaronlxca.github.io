# Phase 2 — Visual Research Report and Approval Request

| Field | Value |
|---|---|
| **Phase** | 2 — Design Reference Extraction (MASTER-DIRECTIVE §17 Phase 2) |
| **Created** | 2026-12-03 |
| **Approval boundary** | #3 of §18 — **this document requests that approval** |
| **Approval status** | **DRAFT — pending owner approval** |
| **For** | The owner. This document is self-contained; the full working detail, evidence labels, and per-reference citations live in [SYNTHESIS.md](SYNTHESIS.md) and the seven `references/*.md` specifications it consolidates |
| **Baseline** | The original Luminous Intelligence implementation (commit `489b79d`) and the approved Phase 1 brief (including the Projects-platform amendment). Nothing below overrides either |

---

## Executive summary

We extracted the design essence of the seven owner-selected references — DCVC, Chemistry, Stripe, Circle.com, New Ventures, Microdose Studio, and Alethia — through two economical extraction waves plus 54 rendered captures, and synthesized them comparatively against the original Luminous Intelligence identity. The headline finding is **reassuring and concrete**: the references do not ask us to become something else; they triangulate three capabilities our identity already requires, and each group supplies a measured, plain-CSS mechanism for it. **Structure and evidence** (Microdose's asymmetric image-led gallery with a slot-based extensibility mechanism, DCVC's rule-led credibility, Circle's coded span hierarchy) answer the Phase 1 amendment's forward-looking Projects platform. **Atmosphere and narrative** (Alethia's environment-as-page, Stripe's moving-environment-calm-interface thesis, New Ventures' color-as-structure rhythm) validate and discipline our evolving valley, including mandatory per-breakpoint fallbacks and pause controls. **Expressive composition and entrances** (Chemistry's visible bento board, masked sweep entrances, highlight-bloom emphasis) give Atmospheric Bento its compositional grammar and our Phase 4 storyboard its entrance vocabulary. Equally important is what we measured and rejected: every reference's palette and typefaces (ours are settled and, notably, our three-voice Jakarta/Inter/Plex system matches the pattern *all seven* references use), card-first density, square-tile uniformity, preloader scroll-locks, motion without reduced-motion paths (New Ventures' measured zero coverage), and every vendor runtime (Framer, GSAP stacks) — the patterns transfer, the dependencies do not. One limitation is disclosed plainly: the 54 captures could not be viewed by this synthesis agent (no image input), so visual-character claims remain code-grounded interpretation pending a vision-capable verification pass; the code-level evidence is rich, consistently labeled, and was never upgraded.

## What the references collectively teach (condensed matrix)

Each reference's strongest lesson, in the synthesis's recommended order:

| Reference | Strongest lesson for us | Verdict on transfer |
|---|---|---|
| **Microdose Studio** | Asymmetric, image-led gallery architecture whose *slots* (not cards) hold the rhythm — each project brings its own media master; the slot decides the crop; one shared responsive asset ladder | **Transfer directly** — the mechanism for the extensible Projects platform |
| **Alethia** | The environment *is* the page: full-viewport stages, named story stages, data surfacing inside the scene, re-edited per device | **Transfer as thesis** — our six-stage valley at production quality; not its Framer runtime or video weight |
| **Chemistry** | The visible bento board: a hairline alignment grid behind a hand-placed mosaic that re-composes per breakpoint; masked sweep entrances; highlight-bloom emphasis | **Transfer the grammar** — not its violet-ink brand or square-only tiles |
| **Stripe** | Environment moves, interface stays calm; art-directed static fallbacks per breakpoint; quiet-monument metrics | **Transfer the calm and the fallback discipline** — not the type weight, palette, or columnar layout |
| **DCVC** | Rule-led credibility: hairlines and proximity instead of cards; a mono evidence voice everywhere; accent color only at activation | **Transfer wholeheartedly for our reading chapters and evidence** |
| **Circle.com** | Bento hierarchy as *code* (dominant cards span 2 in one grid); complete neutral ink scale; a reduced-motion alternative that is a different *composition*, not stopped animation | **Transfer the mechanism and the ink discipline** — not the card-first density or pastel brand |
| **New Ventures** | Full-surface color change as the page's structural rhythm; audience-addressing copy; a memorable closing color field | **Transfer the rhythm principle, scaled way down** — its saturation, collage, and zero reduced-motion coverage are anti-precedents |

## Transferable principles (the twelve, abbreviated)

1. **Three-voice typographic discipline** — display / body / mono evidence; ours is already the reference-standard pattern; the mono voice carries evidence, not decoration.
2. **Proximity and rules before containers** — hairlines, annotated rules, asymmetric splits; depth by tint and rule, not shadow.
3. **Module hierarchy must be coded** — span rules (Circle), per-cell re-placement (Chemistry), measured asymmetric rhythm (Microdose); three alternative grammars for Phase 3.
4. **The environment moves; the interface stays calm** — ambient expression lives in the valley; foreground motion is functional and sparse; static fallbacks per breakpoint are mandatory.
5. **Held-scroll storytelling** — CSS-sticky + scrub (compositor-held, reversible by design) as a candidate ally for the desktop cascade and environmental development.
6. **One entrance language, small staggers** — translate+opacity±blur, 0.45–0.9s, staggers 0.02–0.15s, once per view; row-local stagger for grids.
7. **Quiet-monument evidence / data inside the environment** — the 65/35/25 funnel as open-space numerals or in-scene annotations, never dashboard stat-cards, never reinterpreted.
8. **Activation-only accent discipline** — lime at rest nowhere; actions, active states, and (Phase 4 candidate) entrance highlight-bloom only.
9. **Art-directed environments per breakpoint; separate mobile edits** — re-composed, not scaled.
10. **Reduced motion as a designed system** — per-component overrides plus alternative compositions (the measured bar: Microdose; the alternative-composition idea: Circle).
11. **Performance discipline as design constraint** — single-tween fills, off-screen pausing, measured held viewports, fallback-first environments.
12. **Color as structural rhythm without palette drift** — chapter ground shifts in *our* palette; hue variation comes from the environment's material logic.

**Top explicit rejections:** all seven references' palettes and typefaces (Stripe's weight-300 display additionally conflicts with our bold-typography principle); card-first density (Circle); square-only tiles (Chemistry); preloader scroll-locks (Alethia); ambient motion without pause controls (Alethia's measured gap); vendor runtimes (Framer, GSAP stacks); New Ventures' poster saturation, cutout collage, and measured zero reduced-motion coverage. Circle.so was never touched — all Circle findings are the fintech Circle.com.

## Chapter recommendations (summary; structure is Phase 3's)

- **Home (restrained):** open display type over the atmosphere, asymmetric placement, lime actions with CTA pairing, one entrance sequence; candidate signatures (Stripe's layered title, Chemistry's highlight-bloom) go to Phase 4/6 evaluation only.
- **About (moderate):** rule-led biography/methodology separation without panels; two-tone paragraphs inside plain text; re-composition grammar for the responsive pair.
- **Experience (strong):** the 65/35/25 evidence as quiet-monument numerals *or* in-scene environmental annotations — both preserve the funnel's exact meaning; rule-led chronology with mono dates and attribution.
- **Projects (strongest):** governed by the gallery guidance below.
- **Resources (strong):** mixed-span tiles and hairline rows; categories as restrained tonal marks; planned material stays distinct, honest, and non-interactive.
- **Contact (restrained):** full-surface concluding shift in our navy register; open typography; a gradient scrim (not a panel) for text over the city.
- **Résumé (Read-mode, separate):** DCVC's restraint register; no immersive motion behind dense content.

## Extensible project-gallery recommendations (per the Phase 1 amendment)

1. **Slot-based architecture** — stable gallery slots hold the rhythm; each project supplies its own media master; the slot decides the crop; one shared responsive asset ladder serves all cards. Adding a project changes content, never composition — coherence by construction.
2. **Coded featured hierarchy** — a span rule (dominant spans wider) makes "changing featured projects" a data change, not a redesign.
3. **Re-composition per breakpoint** — the mosaic is authored at each width, not stacked.
4. **Evidence-annotated modules** — category, status, and attribution in the mono voice on every card; statuses are first-class metadata and never invented.
5. **Curated initial view with a documented curation rule** — a secondary experience ("see all" or equivalent, form TBD in Phase 3) carries the rest.
6. **Category marks as restrained tonal chips** — vocabulary only from the owner's scope list (finance, technology, sustainability, business strategy); no invented categories before work exists.
7. **Honest-empty discipline** — future initiatives (Onalli, models, applications, tools, research, THE BRIEF) appear only as intent, never as published work.
8. **Environment between modules** — the valley shows through the gallery's gaps; the strongest-bento chapter must not become a card wall.

Phase 3 should explore at least two materially different gallery structures from these mechanisms, in grayscale, with real content lengths and honest status labels.

## Motion-language highlights (input to Phase 4)

One entrance grammar across references (translate+opacity±blur, 0.45–0.9s, staggers 0.02–0.15s, once-per-view); emphasis-as-event (Chemistry's highlight-bloom as the leading signature candidate); ambient expression in the environment, not the UI; held-scroll patterns (Microdose's sticky-hold; Alethia's named-stage method) as reversible-by-design candidates for chapter transitions; reduced motion designed per-component with alternative compositions, meeting Microdose's measured bar; performance discipline (single-tween fills, off-screen pausing, no blur on touch) carried into Phases 4/6/9. Any library proposal must first be costed against vanilla techniques (CSS sticky, IntersectionObserver, WAAPI/scroll-driven animations).

## Open items and limitations

- **Visual verification pass:** the 54 rendered captures were not viewed by the synthesis agent (no image input in this session). Recommended: a vision-capable review of the captures before or alongside the Phase 3 review, to confirm the code-grounded visual interpretations.
- **Unverified across waves (never upgraded to fact):** NV IX2 entrance timings; Alethia scroll-stage offsets (compiled in Framer's runtime); Stripe's live WebGL wave and compiled-CSS values (GradientDeck spec used as labeled supplementary); Chemistry/Circle CSS truncations; Microdose vendor internals; all playback feel and frame rates (authored values only).
- **Not extracted:** reference subpages beyond homepages; their assistive-technology behavior; their contrast ratios.
- **No deviations from the established identity:** palette, typefaces, navigation blue, brand mark, chapter rhythm, IA, and all professional content are untouched by this research; the Circle.so exclusion was enforced throughout.

## Approval request

Phase 2's deliverables are complete: seven individual reference specifications, two wave summaries, 54 captures, and this synthesis. Per MASTER-DIRECTIVE §18 (boundary #3), **the owner is asked to approve this research synthesis before Phase 3 (low-fidelity wireframes) begins.** Approving means: the twelve transferable principles and the explicit rejections stand as Phase 2's guidance; the chapter and gallery recommendations become Phase 3's input; the motion observations become Phase 4's input; and the vision-pass over the captures is scheduled as recommended. Nothing in this approval authorizes wireframing, composition, or production implementation — each later phase stops at its own boundary.

---

*End of Phase 2 report. Full detail: [SYNTHESIS.md](SYNTHESIS.md); individual evidence: `references/*.md`; captures: `screenshots/`.*
