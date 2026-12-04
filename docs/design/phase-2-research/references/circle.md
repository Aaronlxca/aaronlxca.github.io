# Reference Specification — Circle.com (financial technology)

| Field | Value |
|---|---|
| **Reference** | Circle — the financial technology company, Circle Internet Group (NYSE: CRCL); stablecoin and onchain financial infrastructure. **NOT Circle.so** (the community platform — its GradientDeck spec was deliberately not fetched). |
| **URL** | https://www.circle.com/ |
| **Extracted** | 2026-12-03 |
| **Method** | webfetch of rendered homepage HTML (Webflow markup, inline interaction styles, custom-code style blocks) + public stylesheet `circledev.shared.6c9e36e89.min.css` (design-token `:root` block, type scale, component utilities parsed from text). |
| **Limitations** | No browser rendering or screenshots available this session (shell execution denied). The minified CSS fetch truncated before page-specific component rules (hero markup classes were only partially resolvable against CSS); rendered atmosphere (gradient art, imagery) inferred from markup/preload directives and marked as interpretation. Motion values from Webflow inline interaction CSS (`data-w-id` initial states) and keyframes in the custom-code block — playback unverified. |
| **GradientDeck usage** | **None.** GradientDeck's "Circle" spec is Circle.so and was explicitly excluded per DECISIONS.md item 7 and the Phase 1 brief anti-goals. This document is entirely custom extraction. |
| **Facts policy** | Only Circle's own published site content referenced. |

## 1. Artistic identity

*Interpretation grounded in measured tokens.* Circle's homepage aesthetic is **fintech-sophisticated with a soft atmospheric register**: a pale ice-blue ground (`theme-color: #EDF1FC`; token `--colors--website--bg: #e1dfe8`) with near-black plum ink (licorice scale, `#1f1a30` body-dark), one confident violet action color (jelly scale, `#8656ef`), and a supporting constellation of mint/cyan/blue tints. It is warmer and more playful than conventional corporate fintech — pastel "gumdrop" tints, a documented "Gumdrop Frosting" gradient, big geometric display type (Circular XX, up to 90px), and bento-assembled story cards — while keeping an unmistakably financial seriousness through dense data modules, tabular metrics and green/blue market accents. Emotional temperature: optimistic, modern, credible. Distinctive characteristics: (a) measured **bento mosaic** in the "stories" grid (explicit span rules); (b) gradient pagination bullets; (c) transparent-to-white morphing navigation; (d) entrance animations authored as translateY + opacity (Webflow interactions).

## 2. Spatial composition

Measured:

- **Container**: `--spacing-layout--container-max-width: 1110px`, container padding 20px (15px ≤479px), row/col gap 30px — a compact, narrow standard for fintech credibility (vs. Stripe's 1320px).
- **Section rhythm**: `--_responsive---layout--section-padding: 96px` (large variant 6rem, small 3rem) — consistent 96px breathing.
- **Bento mosaic (measured)**: `.stories_grid .cc-stories:nth-child(1), .stories_grid .cc-stories:nth-child(4) { grid-column: span 2; }` — an explicit rule where items 1 and 4 of a story grid **span two columns while siblings span one**: a real, coded bento hierarchy (dominant modules + supporting modules) inside one grid. This is the wave's clearest precedent for "different module sizes based on informational importance."
- **Density**: card-led and modular (unlike DCVC); content grouped into rounded cards of varying spans over a soft ground; whitespace concentrated in 96px section bands.
- **Hero**: full-bleed hero image preloaded (`home-hero-img-lg.avif`, `fetchpriority="high"`) behind headline copy (rendering unverified).

*Interpretation*: Circle demonstrates how a financial brand keeps credibility while composing asymmetrically: one underlying grid, varied spans, generous consistent gaps, pastel atmosphere kept subordinate to ink and data.

## 3. Typography

Measured (`:root` type tokens; responsive sizes are the localized defaults):

| Role | Family | Weight | Size (desktop) | Line height | Letter spacing |
|---|---|---|---|---|---|
| H1 large | Circular XX | 500 | 5.625rem (90px) | 1.1 | −0.09375rem (−1.5px) |
| H1 | Circular XX | 500 | 4.875rem (78px) | 1.1 | −0.09375rem |
| H2 | Circular XX | 500 | 3.625rem (58px) | 1.1 | −0.09375rem |
| H3 | Circular XX | 500 | 2.75rem (44px) | 1.1 | −0.09375rem |
| H4 | Circular XX | 500 | 2.375rem (38px) | 1.1 | −0.03125rem |
| H5 | Circular XX | 700 | 1.75rem (28px) | — | −0.03125rem |
| H6 | Circular XX | 700 | 1.25rem (20px) | 1.1 | −0.03125em |
| Eyebrow | Circular XX | 500 | 1rem, uppercase | 1.2 | **+0.1em** |
| Subhead 1 | Circular XX | 400 | 1.5rem | 1.3 | −0.03125em |
| Body | Circular XX | 400 | 1rem | 1.5 | −0.03125rem |
| Body small | Circular XX | 400 | 0.875rem | 1.43 | 0 |
| Button | Circular XX | 700 | 16px | 1 | −0.64px |

- Available weights: 300 Light, 400, 500 Medium, 700 Bold, 900 Black — display at 500 (medium, not bold), labels at 700.
- Secondary face: Baskervville Italic (loaded, decorative/editorial accents).
- Monospace/code voice: Fira Code/Consolas in code blocks (custom-code block measured).
- Responsive: h1 localized to 67px on smaller breakpoints (measured `--_responsive---localized-type-font-size--h1: 4.1875rem`).

## 4. Color

Measured tokens (`:root` in the public stylesheet):

| Family | Values | Role (measured usage) |
|---|---|---|
| Ink (licorice) | `#1f1a30` (800), `#29233b` (700 = primary text), `#3d3652` (600), `#4e4763` (500), `#6b6580` (400), `#8a849c` (300), `#a7a3b5` (200), `#c7c5d1` (100), `#e1dfe8` (75 = site bg), `#f1f0f5` (50), `#f8f8fa` (25) | Complete neutral ink scale; selection bg = primary ink with white text (measured) |
| Jelly (violet) | `#8656ef` (400), `#9f72ff` (300), `#6a44bd` (500), `#b090f5` (200), `#ccb6fc` (100), `#f6f2ff` (50), `#e3d5fe` (90) | Primary action color; dark-bg form buttons; hover headlines |
| Icee (cyan/blue) | `#68d7fa` (300), `#83defb` (200), `#d6f4fe` (75), `#1aa3ff` (300 gumdrop), `#0073c3` (500 gumdrop) | Cyan accents, code highlighting |
| Stable blue | `#2775ca` (500 USDC brand), `#0b53bf` (600), `#5ea2ec`, `#1b2543` (900) | USDC-specific product identity |
| Apple (green) | `#26bc62` (400), `#62e2a4` (200), `#1ed67d` (300), `#7ef1b3` (100), `#e2fdf2` (75) | Market/positive accents; gradient pagination |
| Gumdrop (sky tints) | `#f8fcff`, `#f1f8ff`, `#d9efff`, `#90d2ff`, `#1894e8` | Pastel surface tints |
| Accents | bazooka pink `#ef8df8`, julius yellow `#fce7a7` | Occasional story-card theming |
| Theme color | `#EDF1FC` | Browser chrome |

- **Gradients (measured)**: pagination active bullet = `linear-gradient(90deg, #67D6F9 2.04%, #7EF0B3 100%)` over `#8656EF` — cyan→mint sweep on violet, animating a fill (`@keyframes bulletFill`, `5s linear`, width 0→100%); "Gumdrop Frosting" surface = `linear-gradient(74.58deg, #B5E1FF -30%, #F1EBFF 50.5%)` + white diagonal veil.
- **Light/dark relationship**: predominantly light (ice-blue/plum ink) with dark sections using licorice `#1f1a30` grounds and jelly buttons — light/dark banding exists at section level (custom classes like `dark-bg-form-wrapper` measured), though the fetched homepage portion shows light dominance.

## 5. Materials

Measured:

- **Radii**: buttons 8px, cards **20px** (`--_component-utility---component-card--border-radius: 20px`), inputs 8px (.5rem), checkbox 4px — soft but not pill-heavy fintech rounding.
- **Surfaces**: flat tinted cards (licorice 25/50, gumdrop tints, jelly 50) over pale ground; hover states swap fills (`resource-card:hover .resource-card_cta { background: var(--colors-all--primary) }`) rather than adding shadows.
- **Buttons**: solid primary (licorice 700 bg on light; jelly 400 on dark), bold 16px label, 12.5px/20px padding, 8px radius; hover darkens bg with **underline-scale + arrow slide** micro-motion (`.nav-cta_right::after` scaleX 0→1, `.3s ease-in-out`; arrow `translateX(4px)`).
- **Imagery**: card-led photography and product UI; hero AVIF preloaded; logos at native colors in marquees.
- **Elevation**: minimal shadows; a few utility shadows exist but the system relies on tint + radius; hover emphasis via color fills and border draws.

## 6. Components

Measured:

- **Navigation**: transparent at top → white bg on scroll (`navbar-bg u-bg-white` layers); dropdown mega-menus with icon + name + one-line description per link; hover dims sibling dropdowns via `:has(li:hover)`; back-button pattern on mobile; nav CTA with growing underline + arrow.
- **Story cards (bento)**: mixed-span cards in `.stories_grid` (span 2 for items 1 and 4), each card themed (lemon, yellow-card, etc. variants measured) with logo, title, CTA link with expanding underline.
- **Pagination**: gradient progress bullets (measured above) — progress-as-gradient.
- **Carousels**: Swiper-based with progress fill; marquee rows with `@keyframes marquee` translate loop, **paused on hover** and replaced by a wrapped static layout under `prefers-reduced-motion` (measured) — an exemplary reduced-motion alternative.
- **Forms**: HubSpot forms restyled to system (8px-radius inputs, licorice-50 fills, jelly submit).
- **Entrance animations (Webflow, measured initial states)**: elements start `translate3d(0, 80px, 0)` + `opacity: 0` (or 100px for larger modules) at all breakpoints ≥480px — measured authored values for scroll entrances; final-state timing lives in Webflow IX config (unverified).

## 7. Responsiveness

Measured:

- Webflow breakpoints at 991/767/479px (+ a 1200px "small desktop" nav-variant switch measured via `[small-desktop-item]`).
- Nav collapses ≤991px into a full-height overlay menu (`height: 100vh !important; padding-top: 64px`).
- Bento cards restack (Webflow column classes collapse ≤767px); cards presumably stack to single column (rendering unverified).
- Forms switch to full-width at 767px; type sizes step down via the localized tokens; tables collapse to stacked rows (measured policy-table rules).

## 8. Preliminary motion observations (§11.2)

| Motion | Trigger | Properties | Values (authored, measured) | Status |
|---|---|---|---|---|
| Content entrance | scroll into view | translateY 80→0px (100px for large), opacity 0→1 | initial states measured; duration/easing in Webflow IX (unverified) | playback unverified |
| Pagination fill | slide change | width 0→100% gradient fill | `5s linear forwards` | measured |
| Marquee | ambient | translateX loop | `@keyframes marquee` measured; hover pauses; **reduced-motion swaps to wrapped static layout** | measured |
| Nav CTA hover | hover | underline scaleX + arrow translateX | .3s / .2s | measured |
| Dropdown hover | hover | sibling dimming opacity .6; icon/arrow nudges | authored in CSS | measured |
| Skeleton pulse | loading | opacity pulse | `2s cubic-bezier(.4,0,.6,1) infinite` | measured |

*Interpretation*: Circle's motion thesis is **"confidence in small moves"** — entrance lifts of 80–100px, micro-arrows, progress fills; nothing ostentatious, everything interruptible. The measured reduced-motion marquee alternative is a model pattern for our mandatory reduced-motion path.

## 9. Unavailable / unverified information

- Hero visual composition, gradient art and image treatment: preload directives only; rendering unverified.
- Webflow interaction final-state durations/easings: not extractable from fetched markup.
- Dark-section visual treatment on the homepage: classes exist but homepage rendering unverified.
- No screenshots; contrast ratios not measured; mobile rendering not directly verified.

## 10. Transferable principles for Luminous Intelligence

**Should transfer:**
1. **Coded bento hierarchy.** An explicit span rule set (dominant cards span 2, siblings span 1) inside one grid — the wave's cleanest precedent for our Projects chapter's "different module sizes based on informational importance," expressed as CSS, not art direction alone.
2. **Fintech credibility cues.** A complete neutral ink scale (10 steps) + restrained violet action color + tabular data treatment — validates our own navy/ink + violet/lime role system and shows how data modules stay readable over atmospheric grounds.
3. **Entrance lift pattern.** 80–100px translateY + opacity entrances for modules — a simple, compatible baseline for our content entrances (to be retimed in Phase 4 to our easing thesis).
4. **Reduced-motion marquee alternative.** Ambient motion swapped for a static wrapped layout under `prefers-reduced-motion` — a model for our scene-pause/reduced-motion design.
5. **Gradient-as-progress accents.** Cyan→mint gradient fills used only on progress/activation micro-elements — conceptually aligned with our cyan/lime environmental signal language (recolor to our tokens if ever used).
6. **Transparent→solid nav morph.** Navigation background resolving from transparent to solid on scroll — relevant to our persistent deep-blue bar refinement (as a navy variant), pending wireframe decision.

**Should not transfer:**
- Circle's palette (pastel gumdrop family, Circular XX, jelly violet as primary action) — our palette and Jakarta/Inter/Plex are fixed; jelly-violet-as-CTA would compete with our lime-primary discipline.
- 20px-radius card-first everything — conflicts with §13.2's prohibition on excessive rounded containers and card containment; we need open regions and hairline openness (DCVC supplies that corrective).
- Circle's marketing-site density of themed promo cards — our Projects modules must stay evidence-led and honest about status, never promotional.
- Baskervville italic as a second editorial voice — we already have a three-voice system.

---
*Source attribution: https://www.circle.com/ rendered HTML and `https://cdn.prod.website-files.com/67116d0daddc92483c812e88/css/circledev.shared.6c9e36e89.min.css` (public), fetched 2026-12-03. No GradientDeck material used. Phase 2 Wave 1; compared against docs/design/phase-1-brief/BRIEF.md.*
