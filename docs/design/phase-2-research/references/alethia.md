# Reference Specification — Alethia

| Field | Value |
|---|---|
| **Reference** | Alethia — environmental intelligence / digital MRV (science + blockchain) |
| **URL** | https://www.alethia.earth/ |
| **Extracted** | 2026-12-03 |
| **Method** | webfetch of rendered homepage HTML (767 KB; includes inline Framer SSR CSS, appear-animation JSON, breakpoint JSON, and 13 inline scripts) + probe of the Framer runtime bundle `script_main.CPsdJQ5r.mjs` (265 KB) for easing/duration values. |
| **Limitations** | No browser rendering or screenshots (shell denied). Framer encodes its scroll choreography at build time in the runtime bundle; the *scroll-variant timeline values* (what fires at which scroll offset) were **not extractable** — evidence for the scroll sequence is the designer's own component naming in the DOM (§8) plus runtime eases/durations, and is marked observed/interpretation accordingly. Font-size values exist in SSR CSS but per-heading exact pairings were not individually resolved beyond the h1. Mobile behavior inferred from the six Framer breakpoints and separate mobile variants, not device inspection. |
| **GradientDeck usage** | No GradientDeck spec; custom extraction only. Domain verified: alethia.earth (Framer site), not a lookalike. |
| **Facts policy** | Only Alethia's own published content referenced; its climate figures are quoted only as evidence of its annotation pattern, never as facts for Luminous Intelligence. |

## 1. Artistic identity

*Interpretation, grounded in measured code.* Alethia is an **immersive environmental film wrapped around a professional claim**: a deep green-black ground (`#0f1f10`) with a pale lime-green accent (`#c6f19d`), warm-white inverted sections (`#f5f4f2`), looping video environments (hero `.mp4` plus `loop1`/`loop2`/`scan` webm films with dedicated mobile cuts), and a scroll-driven sequence that moves the visitor *through* layered environmental material (three named parallax rock strata) while data annotations surface within the scene. The typography is quiet Geist (400–700) with a mono voice (Geist Mono / Fragment Mono) for small technical labels ("our vision", "our solutions", "our technology"). Emotional temperature: serious, scientific, atmospheric — nature rendered as evidence. Positioning: "Know your impact—precisely." Distinctive characteristics: (a) full-viewport video environments with gradient scrims for text legibility; (b) scroll choreography as *named story stages*; (c) live data annotations appearing inside the environment (tCO₂e figures as UI); (d) a preloader gate before the film begins.

## 2. Spatial composition

Measured:

- **Fixed chrome over a scrolling world**: fixed header (70px container band) and fixed nav layer (`z-index 9`) above normal-flow sections; hero container is `height: calc(101vh)` with `overscroll-behavior: contain` — a slightly-over-one-screen scroll pocket with its own `overflow: auto`.
- **Full-viewport environmental stages**: hero cover variants (desktop "Hero c ov"/"Hero s ov", mobile "mob" variant — separate compositions per breakpoint), each built as video + gradient scrim (`linear-gradient(180deg, rgb(15,31,16) 0% → rgba(15,31,16,0) 100%)`) + centered title + CTA ("Let's Talk", lime on dark) + "Scroll to discover" affordance at the bottom edge.
- **Stacked full-screen sections** after the hero: vision → solutions ("From Data Chaos to Science-Backed, Actionable Insights") → technology ("Validating What the Ecosystem Does Naturally" / "Atmospheric-Based MRV" / blockchain traceability) → trust statement ("Scientific Rigor. Commercial Precision. Unmatched Trust.") → stats ("No Spreadsheets / No Guesswork / Just Real, Measured Insight…") — h2-led with mono-kicker labels; section headings repeat across breakpoints (SSR duplicates per breakpoint hash).
- **Environmental depth layers**: named layers "Roca atras / Roca medio / Roca front" (back/middle/front rocks) inside an "Extras c ove/s ov" cover, with a "blur" layer and tooltip/figure overlays ("Tooltip big", "Fill", "-8.3 tCO₂e", "Verified Removal …") — a 3.5-layer parallax sandwich with UI living *inside* the environment.
- Negative space is the video/image field itself; text clusters are small and placed, not boxed. Light sections (`#f5f4f2`) alternate with the dark green ground — a deliberate light/dark rhythm.

*Interpretation*: the least "layout"-driven of the seven references; composition is staging (what is in frame and when), not grids. It is the direct conceptual precedent for our environmental storytelling (§16) — the environment as the page's primary material.

## 3. Typography

Measured (families from `@font-face` blocks; sizes from SSR style data):

| Role | Family | Weight | Sizes observed | Line height | Letter spacing |
|---|---|---|---|---|---|
| Hero/section display | Geist (variable ranges 400–700; 900 seen in mono) | 400–700 | 72px (h1), 56, 48, 44, 42, 40, 36, 32, 28, 24, 20, 18px | 90–120%, 1.2em | −0.05em / −0.04em / −0.03em |
| Technical kickers / small labels | Geist Mono (400/500/600/700/900) and Fragment Mono (400) | 400–500 | 14, 15, 16, 12, 10px | 1.2em | 0–0em |
| Body | Geist; Inter loaded as fallback voice | 400 | 16px (default), 14–15px | 1.2em | — |

- Exact per-heading pairings (e.g. which h2 uses 56px vs 48px at which breakpoint) **not individually resolved** — the SSR CSS is hashed per component; sizes and families above are the measured inventory.
- Three-voice system: display (Geist), reading (Geist/Inter), technical annotation (Geist Mono/Fragment Mono) — the same three-voice separation Wave 1 found at DCVC/Circle.

## 4. Color

Measured (Framer design tokens, `:root` `--token-*`):

| Color | HEX | Role (measured usage) |
|---|---|---|
| Deep green-black | `#0f1f10` | Page/environment ground; gradient scrims start from it |
| Pale lime | `#c6f19d` | Accent/CTA surface ("green bg" button variants ×12 in the DOM) |
| Warm white | `#f5f4f2` | Light inverted sections |
| Black | `#0f0f0f` / `#000` | Dark chrome elements |
| Light grey | `#e0e0e0` / `#fff` | Light-surface text/elements |

- **Light/dark relationship**: the site alternates dark-green environmental stages with warm-white reading sections (and per-breakpoint light/dark favicons + `prefers-color-scheme` icon switching, measured). One gradient observed: the 180° scrim from `#0f1f10` to transparent over video — a readability treatment, not decoration.
- **Color-by-material**: greens (nature/data), lime (action), warm white (clarity). A second set of vivid `background-color` values (`#a6005e`, `#1b69cf`, `#3de0ad`, `#e02f2f`, ~30 hues) exists in the SSR CSS — attached to the "Extras"/tooltip exploration layer; *interpretation*: illustration/debug palette for overlay elements, not the page system. Exact application per element unverified.
- Contrast: white/`#f5f4f2` text on `#0f1f10` is the primary pairing; lime on dark is the action pairing.

## 5. Materials

Measured:

- **Video as surface**: 10 `<video>` elements — hero `.mp4` (framerusercontent, poster PNG), `loop1`/`loop2` + `-mob` variants and `scan.webm` (own CDN `r2-assets.alethia.earth`), one long-form OCI-hosted film; all `loop preload="none" muted playsinline` (posters everywhere; mobile gets dedicated cuts).
- **Gradient scrim** over video for legibility (measured above).
- Rounded media: `border-radius: 0px` on full-bleed video; card-like overlays (`Rectangle 5715/5716`, "Tooltip big") carry the UI layer; a `blur` layer inside the extras cover (backdrop blur over the scene).
- Light sections are flat `#f5f4f2` with no shadow system visible in SSR CSS (no box-shadow inventory captured; *unverified* beyond absence in the sampled rules).
- One looping GIF (icon) in the preloader/nav identity area.

## 6. Components

Measured structure (homepage):

- **Navigation**: fixed header with light/dark variants ("Light" ×many; theme-specific favicons), dropdown menus ("Solutions" with `L_Dropdown` panels), "Let's Talk" CTA; a "Menu"/"Closed" overlay state for mobile. Variant-based theme switching (light/dark nav against changing section grounds).
- **Hero**: video cover + title (per-breakpoint variants) + lime CTA + "Scroll to discover" cue; 101vh scroll pocket with `overscroll-behavior: contain`.
- **Preloader**: dedicated "Preloader"/"loading" component with an animated icon GIF and a 1,000 ms scroll-lock (`no-scroll` class, measured in the head snippet).
- **Environmental sequence** (the signature component): layered rock strata with scroll-activated tooltips and live figures ("-8.3 tCO₂e", "Verified Removal −1.2 tCO₂, −2.01 tCO₂, 0.57 tCO₂; Verified Emission 1.87 tCO₂."), an "antena" (sensor) element, staged videos ("video 2 in", "final video 1 in/out") — data presented as part of the landscape.
- **Editorial sections**: kicker + h2 + paragraph clusters on both dark and warm-white grounds.
- **Project/gallery presentation**: none — this is a narrative one-pager (no portfolio grid); Case Studies exist as a separate page (title seen in SSR data) but were not extracted.
- **Status/category distinctions**: not applicable on the homepage (no card system).

## 7. Responsiveness

Measured:

- **Six breakpoints**: 960 / 1000 / 1440 / 1920 / 2560 (Framer `--framer-breakpoint` hashes: `amky93 ≤999.98`, `1kq58x9 ≤959.98`, `1c6bc8t 1000–1439.98`, `72rtr7 1440–1919.98`, `1vysmve 1920–2559.98`, `na5ts5 ≥2560`).
- **Separate mobile compositions**: the hero and extras covers exist as distinct desktop ("c ov"/"s ov") and mobile ("mob") variants with their own videos (`loop1-mob.webm`, `loop-2-mob.webm`) — the environment is *re-edited*, not merely scaled, for phones.
- *Observed-behavior caveat*: actual mobile interaction (touch scroll through the held stages) not inspected.

## 8. Motion (§11.2)

**Method note**: Framer's entrance choreography is JSON-measurable; its *scroll* choreography is compiled into the runtime bundle — the sequence below is reconstructed from the designer's named components/variants in the DOM (high-fidelity naming) plus runtime tween values, with per-stage scroll offsets **unverified**.

| # | Interaction | Trigger | Initial → final (measured unless noted) | Duration / easing | Stagger / sequence | Scroll | Interruption | Mobile | Reduced motion |
|---|---|---|---|---|---|---|---|---|---|
| A1 | Preloader gate | Load | `no-scroll` on `<html>/<body>`; Preloader overlay ("loading" icon GIF) | **Measured: 1,000 ms** lock (head snippet); dismissal animation is Framer runtime (**unverified**) | — | — | — | Same | — |
| A2 | Hero title entrance | After preloader (timed) | `opacity 0.001, y 50 → opacity 1, y 0` (appear-animation JSON, id `tom9kt`) | **Measured: delay 2.2s, duration 0.6s, ease [0.44, 0, 0.33, 1]** (framer-motion tween) | Single element | No | — | Same JSON | Appear effects pass a `matchMedia('prefers-reduced-motion: reduce')` gate into the animator (**measured wiring**; effective behavior unverified) |
| A3 | Additional SSR-entrance elements | Runtime | 6 elements with `style="opacity:0;transform:translateY(-40px)"` (measured SSR states) | Runtime (unverified) | — | Presumed scroll/in-view | — | Per-breakpoint variants | Same gate |
| A4 | **Scroll stage sequence** | Scroll through hero → extras cover | Named stages, in DOM order: `trgrs` (triggers) → `antena in` → `step 3` → `video 2 in` → `final video 1 out` → tooltip activations `st 2 tooltip active 4→1` → `text 2 a/b in combo` → `blur final video` → `final video 1 in` → `step 2 tooltips` → `our vision out (3/2)` → `rocks out` → `our vision 3/2 in` (**observed from component names**) | Runtime eases measured in bundle: `[.65,0,.39,1]`, `[.61,0,.4,1]`, `[.44,0,.31,1]`, `[.39,0,.32,1]`, `[.44,0,.27,1]`, `[.27,0,.51,1]`; durations `.4/.5/.6/1` (not stage-mapped — **unverified mapping**) | Stage-ordered | **Scroll-driven stages** (film cut logic: `out` states precede `in` states of the next stage) | Unverified | Separate mobile edit (`mob` variant, mobile video cuts) | Unverified |
| A5 | Parallax rock strata | Scroll | "Roca atras / Roca medio / Roca front" layers move at different rates within the extras cover (**interpretation from naming**; rates unverified) | Runtime | Depth ordering | Scroll-linked | Unverified | Own mobile cover | Unverified |
| A6 | Ambient loops | Always | `loop1`/`loop2`/`scan` videos loop (`loop preload="none" muted playsinline`) | Continuous | — | No | — | Mobile cuts | Unverified (no pause control found in DOM — **gap**) |
| A7 | Nav dropdowns / menu overlay | Click | "L_Dropdown" panels, "Menu"/"Closed" states | Runtime (unverified) | — | No | — | Menu overlay variant | Unverified |

**Measured absence**: no exposed ambient-video pause control in the homepage DOM (unlike DCVC) — a gap to note, not to copy.

## Unavailable / unverified information

- Scroll-variant timeline data (which stage fires at which scroll offset; scrub vs. discrete switches) — compiled into the Framer runtime; not extractable from static inspection.
- Per-stage mapping of the measured runtime eases/durations to named stages.
- Exact font-size/line-height pairings per heading class; per-element application of the vivid secondary color set.
- Light-section shadow/depth system; Case Studies page (not extracted).
- Rendered appearance and actual touch behavior; any assistive-tech behavior of the scroll pocket.

## Transferable principles for Luminous Intelligence (judged against BRIEF.md)

1. **The environment is the page (transfer as thesis).** Alethia demonstrates exactly the brief's environmental storytelling §16 at production quality: full-bleed atmospheric stages, the visitor moved *into/through* material (the named rock strata), and the world re-edited per device. This is the strongest single precedent for our six-stage valley progression and chapter transitions.
2. **Named stage choreography (transfer as a production method).** Designing motion as a named, ordered stage list (`out` → `in`, tooltip activations sequenced) makes a scroll film specifiable, reviewable, and testable — directly applicable to our Phase 4 motion storyboard for chapter transitions and environmental development (§17 Phase 4 categories 2 and 8).
3. **Data inside the environment (transfer, ours must be honest).** Tooltips with carbon figures surfacing from the landscape show analytical evidence living in the scene rather than in dashboard cards — matching our brief's "independent analytical elements" and the Navigator 65/35/25 evidence (which must never be reinterpreted, brief §2).
4. **Gradient scrim as readability device (transfer).** A single darkening gradient between environment and text is a restrained alternative to panels — appropriate for our open-typography-over-environment regions.
5. **Separate mobile edit of the experience (transfer).** Re-cut videos and a distinct mobile variant (rather than scaled desktop art) supports our "native mobile scrolling" and responsive adaptation phases.
6. **Timed title entrance after a preloader gate (transfer with caution).** The measured `y 50 → 0, delay 2.2s, ease [0.44,0,0.33,1]` is a usable easing; but the 1s scroll-lock gate conflicts with our interruption/responsiveness requirements — any preloader we adopt must be interruptible and reduced-motion-safe (our brief's "no unnecessarily long animation locks").
7. **Not transferable**: the Framer runtime itself (we are static HTML/CSS/JS by constraint), the unverifiable scroll-variant opacity of the approach, the absence of an ambient-pause control (our scene-pause requirement is mandatory), the heavy multi-CDN video payload without measured performance evidence, and Alethia's palette (our established palette governs — though its green-as-material logic matches our §16.2 material colors).
