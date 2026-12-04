# Phase 2 — Wave 2 Extraction Summary

| Field | Value |
|---|---|
| **Phase** | 2 — Design Reference Extraction (MASTER-DIRECTIVE §17 Phase 2 / §10–11) |
| **Wave** | 2 of 2 (economical extraction; the §11.3 comparative synthesis, comparative design matrix and transferable-principles consolidation are the synthesis agent's deliverable) |
| **Date** | 2026-12-03 |
| **Agent** | Design Planner subagent (extraction duty), `opencode-go/glm-5.3-flash` |
| **Write scope** | `docs/design/phase-2-research/` only. No production files, DESIGN.md, tests, or `.opencode/` configuration touched. |
| **Compared against** | docs/design/phase-1-brief/BRIEF.md (approved identity baseline: Luminous Intelligence / Atmospheric Bento), docs/design/phase-2-research/wave-1-summary.md |

## Deliverables

| File | Status |
|---|---|
| `references/new-ventures.md` | **Extracted** — full rendered HTML (incl. all inline CSS/JS) + 251 KB Webflow stylesheet parsed; IX2 interaction JSON not extractable (see limitations) |
| `references/microdose-studio.md` | **Extracted (deepest)** — full rendered HTML incl. ~1,060 lines of commented inline GSAP code + 147 KB stylesheet + unminified `shared.js` / `more-dosing-depth-collage.js` / `lenis-init.min.js` parsed |
| `references/alethia.md` | **Partially extracted** — full HTML (767 KB) + appear-animation JSON + breakpoint JSON + runtime bundle eases/durations; scroll-variant timeline values not extractable from static inspection |

## Key findings per reference (for the synthesis agent)

- **New Ventures** — color-blocked poster collage identity: full-surface section color changes as the page's structural rhythm; animated border-radius blob system (15s/4s morph keyframes, measured); SVG dash-draw loops; typewriter audience targeting (300±100ms/2000ms, measured); Webflow sliders (500ms) and `over-right` menu (400ms); clip-path skewed shapes; grayscale cutout collage imagery. **Measured absence of any `prefers-reduced-motion` rule** across the entire stylesheet. Entrances are IX2 with initial states measured (`translate3d(500px,0,0) scale 1.4 → identity`) but durations unverified. Transfer: color-rhythm principle, ambient organic geometry, category-as-label, full-bleed closing surface. Do not transfer: poster palette, cutout collage, fonts, no-reduced-motion posture.
- **Microdose Studio** — the strongest Atmospheric-Bento precedent of all seven references. Monochrome ink + single blue activation; asymmetric image-led Projects composition with measured widths (feature 79.739%, landscape 41.528% + portrait 30.694% dropped 80px, narrow feature 59.346% offset +160px, testimonial tucked at 36.6%/11.8% padding); **held-scroll storytelling via CSS sticky + ScrollTrigger scrub** (manifesto text-fill `#c8c8c8 → #0C152A`, services crossfade with phase = 0.3 hold + 0.5 transition, 350vh depth-collage with per-plane row/speed/depth/tilt data); complete measured motion inventory (preloader slide 1.2s `cubic-bezier(0,-0.18,0,1)`, EASE_REVEAL `cubic-bezier(0.43,0.98,0.87,1)`, char stagger 0.02, row-local stagger 0.15, variable-font weight hover 400→600 with radius-3 falloff, Lenis 1.2s skipped under reduced motion, velocity-reactive 35-tick scroll indicator, custom cursors, lerp 0.12). **The most complete reduced-motion system** (per-component CSS overrides + JS gates + touch-blur elimination) and documented performance engineering (held-viewport px measurement, IntersectionObserver video pausing, single-tween char fills). Its extensible gallery mechanism — "slots never move, each card brings its own 16:9 master, the slot decides the crop, `data-focal` pins portrait crops" — directly answers the brief's extensible-Projects requirement (3a).
- **Alethia** — immersive environmental film: deep green `#0f1f10` ground, lime `#c6f19d` action, warm-white `#f5f4f2` reading sections; 10 looping `<video>` surfaces (own CDN + mobile re-cuts, `preload="none"`, posters); gradient scrims for text-over-video legibility; **named scroll-stage choreography** (rock strata "Roca atras/medio/front", staged video in/out, sequenced tooltip activations with tCO₂e figures living inside the scene); preloader gate measured at 1,000 ms scroll lock; hero title entrance measured (`y 50→0, delay 2.2s, dur 0.6s, ease [0.44,0,0.33,1]`); six Framer breakpoints with **separate mobile compositions** of the environment. Scroll-variant timings unverified (compiled in Framer runtime). Transfer: environment-as-page thesis, named-stage choreography method, data-inside-environment, scrim readability, separate mobile edit, the `[0.44,0,0.33,1]` ease. Do not transfer: Framer runtime, preloader scroll lock, missing ambient-pause control, unscrutinized video payload, palette.

## Combined status — all seven references (for the synthesis handoff)

| # | Reference | Wave | Status | One-line caveat |
|---|---|---|---|---|
| 1 | DCVC | 1 | **Extraction complete** | Motion = authored CSS values; playback unverified |
| 2 | Chemistry | 1 | **Extraction complete** | Utility CSS body partially truncated; hero film blend/reveal thresholds need browser verification |
| 3 | Stripe | 1 | **Extraction partial** | Compiled CSS bundles + live WebGL wave unverified (GradientDeck spec + DOM cover the gap) |
| 4 | Circle (circle.com, fintech) | 1 | **Extraction complete** | Minified CSS truncated before page-specific rules; Webflow IX durations unverified |
| 5 | New Ventures | 2 | **Extraction complete (static)** | IX2 entrance durations unextractable; ambient loops lack any reduced-motion path |
| 6 | Microdose Studio | 2 | **Extraction complete (static, deepest)** | Authored-code values only; rendered feel/performance unverified |
| 7 | Alethia | 2 | **Extraction partial (static)** | Scroll-variant timeline values compiled in Framer runtime, not extractable; scroll sequence reconstructed from named stages |

**Overall: 5 complete, 2 partial — extraction phase complete at the code level for all seven references.**

## Cross-wave notes for the synthesis agent

1. **GradientDeck was not used at all in Wave 2** — all three references lack specs; extraction is fully custom, as required. The Circle.so spec was not touched (Wave 1 note stands).
2. **Consistent measured patterns across all seven** now available for synthesis: (a) three-voice typography everywhere (display / body / mono-or-small metadata voice) — matches our Jakarta/Inter/Plex system; (b) entrance language is consistently translate+opacity ± blur, with 0.02–0.15 stagger and `once`/scrub scroll triggers; (c) six of seven references provide explicit reduced-motion handling (New Ventures is the sole measured absence); (d) depth via tint/imagery/rules rather than heavy shadows in the majority; (e) two references (Microdose, Alethia) demonstrate *held-scroll storytelling* — the strongest direct precedent for our desktop cascade chapter transitions and environmental progression; (f) Microdose and Alethia both re-compose (not merely scale) for mobile.
3. **Wave 1 + Wave 2 judgment sections are pre-filtered**: each file ends with "should transfer / should not transfer" judgments against the approved brief; nothing in the extractions overrides the established palette, typefaces, navigation blue, brand mark, light/dark chapter rhythm, or professional content.
4. **Reference ordering suggestion for the comparative matrix**: Microdose (bento + motion discipline), Alethia (environmental film), Chemistry (bento grid + entrances), Stripe (atmosphere + calm interface), DCVC (rule-led credibility), Circle (card hierarchy + measured radii/motion), New Ventures (color rhythm + audience addressing).

## Tool limitations encountered (Wave 2)

- **No browser rendering / screenshots**: shell execution denied again in this session; Playwright capture, computed-style inspection, and motion recording unavailable. All visual claims are labeled measured (code), observed-behavior (marked), or interpretation. §11.4's annotated screenshots and motion filmstrips remain outstanding for a session with shell/browser access (orchestrator is handling rendered captures separately).
- **Code Mode `execute` + fetch worked well**: brace-parsing of minified CSS (251 KB NV, 147 KB Microdose, 767 KB Alethia inline) and targeted regex extraction; one transient script error (undeclared variable) was caught and fixed; outputs were saved to session tool-output storage and are re-derivable.
- **New Ventures IX2 data**: the IX2 engine was located in `webflow.schunk.d9830d0b6143236a.js`, but the page-level interaction JSON (events/actionLists) is not present in the rendered HTML or any fetched chunk — entrance durations/easings remain unverified. Measured instead: head pre-animation states, widget timing attributes, authored keyframes.
- **Alethia scroll choreography**: Framer compiles scroll-variant timelines into `script_main.CPsdJQ5r.mjs` (265 KB); stage *names* and runtime eases/durations were extracted, but per-stage scroll offsets and full sequences are unverified. The DOM's own component naming (`trgrs`, `video 2 in`, `rocks out`, …) is high-fidelity evidence of the intended sequence.
- **Microdose**: unminified `shared.js` (67 KB) and `more-dosing-depth-collage.js` (18 KB) plus the homepage inline script gave near-complete motion detail; `signature-animation.min.js`, `home-morph.min.js`, `overlay-stack.min.js`, `pricing-tabs.min.js` and vendor internals were not individually parsed (component behavior inferred from CSS hooks and references).

## For the synthesis agent

- Read all seven `references/*.md` files; Wave 2's three are the most motion-rich (Microdose §8 and Alethia §8 in particular) and Microdose §6/§2 carries the strongest bento-gallery mechanisms for Phase 3 wireframes and the extensible Projects requirement.
- Open items needing browser verification (best with Playwright if shell access exists): all rendered screenshots for annotation; Alethia scroll-stage playback and mobile video cuts; Microdose held-scroll feel and depth-collage planes; NV blob/entrance playback and mobile menu; Stripe live wave; Chemistry thresholds; Circle IX playback.
- Then perform §11.3 comparative synthesis (eight principles + bento suitability + palette compatibility) and produce the comparative design matrix and consolidated transferable-principles synthesis for the Phase 2 approval boundary (§18 boundary #3).
