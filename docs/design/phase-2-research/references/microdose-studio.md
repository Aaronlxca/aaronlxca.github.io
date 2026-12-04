# Reference Specification — Microdose Studio

| Field | Value |
|---|---|
| **Reference** | Microdose Studio — design & development agency for startups (Warsaw) |
| **URL** | https://microdose.studio/ |
| **Extracted** | 2026-12-03 |
| **Method** | webfetch of rendered homepage HTML (full — includes an exceptionally well-commented inline motion script, ~1,060 lines) + public stylesheet `styles.min.css?v=20261007-touch-band` (147 KB, brace-parsed) + the site's motion JS: `lenis-init.min.js`, `more-dosing-depth-collage.js` (unminified), `shared.js` (unminified), plus probes of `components/btn-hover/portfolio-carousel/logo-carousel` minified files. |
| **Limitations** | No browser rendering or screenshot capture (shell denied). All motion values below are **authored code values** (GSAP timelines, CSS transitions/keyframes); playback feel and performance are unverified. Mobile behavior from media queries + explicit `isTouch` code branches, not device inspection. Vendor libraries (GSAP, ScrollTrigger, Lenis, SplitType, CustomEase) are load-bearing; their internals were not extracted. |
| **GradientDeck usage** | No GradientDeck spec; custom extraction only. |
| **Facts policy** | Only Microdose's published site content referenced. Nothing imported into Luminous Intelligence. |

## 1. Artistic identity

*Interpretation, grounded in measured code.* Microdose is a **monochrome ink editorial system with one electric-blue activation color**: near-white paper, `#19171b` ink, `#0c152a` dark-navy headings, `#6b6c71` muted secondary — and a single blue gradient reserved for the primary CTA (`--color-blue-start: #1935d9 → #354ddf`, with an engineered inset-highlight shadow system). The language is pill/chip-shaped (`--radius-pill: 100px`, `--radius-xl: 24px`), typographically extreme (72px display at −4.32px tracking, line-height 80px), and quiet everywhere else: two-tone paragraphs (muted lead-in / dark emphasis), tiny italic serif numbers (Instrument Serif) as a counter-voice in the nav pills. Emotional temperature: precise, confident, self-aware — the engineering comments in the source literally document design rationale ("Every pixel matters" is their manifesto copy). Distinctive characteristics: (a) mixed-width media cards with white matting (carousel 739/722/238px cards, radius 32px, 4px padding); (b) a scroll-held manifesto where text "fills in" as you scroll; (c) a 3D depth collage outro; (d) a velocity-reactive scroll indicator. Professional positioning: craft-led studio; presentation of work is **image-led, evidence-as-screenshot** (real product UI imagery with descriptive alt text).

## 2. Spatial composition

Measured:

- **Container**: `--content-max-width: 1530px`, `--content-padding: 195px`; sections center content within it. Hero text `max-width: 1202px`; manifesto text `max-width: 860px` right-aligned (`margin-left: auto`); founders block right-aligned — deliberate left-emptiness.
- **Hero**: badge pill → subtitle (36px, muted) → heading (72px) stacked in an 80px line-height rhythm; bottom row = body paragraph (max 787px) + client logo carousel filling right.
- **Portfolio carousel**: mixed-width cards (739 / narrow 238 / wide 722 px, all 508px tall, radius 32, white mat 4px, inner radius 28) in an overflow-hidden track — irregular rhythm inside a uniform height.
- **Projects (asymmetric image-led grid, measured widths)**: feature card `79.739%` centered; pair row `94.118%` with landscape `41.528%` left and portrait `30.694%` right **dropped 80px** (`padding-top: 80px`); narrow feature `59.346%` offset `margin-top: 160px`; testimonial tucked at `padding: 0 36.601% 0 11.765%` (asymmetric whitespace as composition). A commented-out demo-reel block reserves a full-width 1530×850 slot.
- **Manifesto/about**: `.about-track` = section + spacer (`::after` 1.5 screens tall) enabling a CSS-sticky hold while scroll scrubs the text fill.
- **More-dosing outro**: 350vh held section (`.more-dosing--depth-ready`, `height: calc(3.5 × --held-svh)`) with a sticky 100vh stage; copy centered over a 3D collage of image planes (perspective 1400px; per-plane `data-row/speed/depth/tilt` params measured in DOM: rows ±0.24…±1.22, speeds ±0.68…±0.9, depths 0.58–0.95, tilts ±2°…±7°; wide planes 23vw/380px, narrow 17vw/290px).
- Density alternates: hero and manifesto are airy; the carousel and projects are dense image walls. Reading hierarchy: badge → display heading → two-tone body → media.

*Interpretation*: this is the strongest **Asymmetric Bento** precedent of all seven references — few containers, module size following importance, negative space deliberately shaped (the 80px drop, the 160px offset, the testimonial tuck), and a scroll-held storytelling region.

## 3. Typography

Measured:

| Role | Family | Weight | Size | Line height | Letter spacing |
|---|---|---|---|---|---|
| Display (`.hero-heading`, `.cta-heading`) | Geist (variable, self-hosted woff2) | 400 (`font-variation-settings "wght" 400`, hover-animatable) | 72px | 80px | −4.32px |
| Section headings (`.section-heading`) | Geist | 400 | 56px | 68px | −3.36px |
| Services-style headings | Geist | 500 | 52px | 56px | −2.6px |
| Hero subtitle | Geist | 400 | 36px | 80px | −2.16px |
| Project titles | Geist | 500 | 24px | 40px | −0.96px |
| Body / two-tone paragraphs | Geist | 400 | 16px | 28px | −0.32px |
| Manifesto paragraphs | Geist | 400 | 1.625rem (26px) | 3rem (48px) | −0.0975rem (−1.56px) |
| Nav pill labels | Geist | **560** (variable weight) | 14px | normal | −0.28px |
| Nav pill numbers / mobile nav numbers | Instrument Serif italic | 400 | 10px (nav) / 14px (mobile) | 1.4 | — |
| Badges | Geist | 500 | 12px | normal | −0.24px |

- Char/word spans are pre-split (`SplitType`) for per-char animation; `.word` spans use `white-space: nowrap`.
- Responsive: heading drops to 56px/−3.36px ≤1200px; ≤767px a full 166-rule mobile step (root variables, type, spacing, layout) — a complete separate mobile composition, not a shrink.
- Fonts preloaded from `<head>` with viewport-gating (Instrument Serif gated to ≥768px since the nav pill hides below it) — a measured performance pattern.

## 4. Color

Measured (base `:root`):

| Token | Value | Role |
|---|---|---|
| `--color-black` | `#19171b` | Primary ink; hero/cta headings |
| `--color-dark` | `#0c152a` | Headings, dark text (also the manifesto fill target color) |
| `--color-muted` | `#6b6c71` | Secondary text, labels |
| `--color-white` | `#ffffff` | Ground, card mats |
| `--color-bg-dark` | `#121113` | Dark sections (nav `--light` flip = white-on-dark variant system) |
| `--color-blue-start` / `--color-blue-border` | `#1935d9` / `#1f34c9` | CTA gradient start / border |
| `--color-card-bg` | `#e8e8ec` | Image placeholders |
| `--color-pill-bg` | `rgba(62,44,62,0.10)` | Pill/hamburger backdrop |
| `--color-hairline` / `--color-rule` | `rgba(21,12,64,0.02)` / `rgba(20,12,64,0.1)` | 1px borders |
| `--color-ink-faq` | `#2d4869` | FAQ ink (blue-slate secondary accent) |
| Badge green | `#22c55e` (+ `0 0 12px rgba(34,197,94,.6)` glow) | Availability/status dot — the only green on the page |

- **Light/dark relationship**: the home page is light; a parallel dark surface exists (`nav--light` = white-on-dark nav variant; `[data-nav-theme="dark"]` sections detected in JS for the scroll indicator's palette flip). Dark sections are *inverted chrome*, not separate color families — a clean one-system-two-grounds model matching our chapter rhythm requirement.
- Shadows carry depth instead of color: `--shadow-card` (1px + 43px/80px far), `--shadow-photo-card` (an 8-layer cascade), `--shadow-blue-inset` (a 5-part inset highlight system for the CTA). No decorative gradients beyond the CTA and grey badge fills.

## 5. Materials

Measured:

- White cards with 2–4px mats and 16/18/24/32px radii; layered soft shadows; hairline borders at 1–2% alpha; `backdrop-filter: blur(25px)` on nav pill/hamburger/cookie/mobile-nav (restrained to chrome).
- Fixed **page background** component: a 1920×643 gradient band, `filter: blur(60px)`, opacity 0.3, `contain: strict`, plus a 1270×1321 pattern layer with an opacity variable; cross-fades (`opacity 1.2s ease`) between section-triggered states; a separate pre-painted phone band image for `(hover:none) and (pointer:coarse)`. The environment moves via background state changes while interface content stays static — the same thesis as Stripe, implemented more locally.
- Media treatment: `object-fit: cover`, aspect-ratio boxes (16/9, 3/4, 4:5 on phones), background-color placeholders (#ededed family), blurred duplicate images used as reveal underlays in the depth collage.
- Footer: canvas-drawn wordmark at opacity 0.07 (`contain: layout`).

## 6. Components

Measured structure (homepage):

- **Nav**: fixed 80px; wordmark (600/300 weight split); centered pill nav (`aria-current` state gets white fill + `--shadow-card`; hover darkens labels; item numbers in italic serif); primary CTA pill; hamburger ≤767px opening a full-bleed blurred panel (`scale 0→1` from top-right, links stagger in). A separate `nav-logo-blend` layer with `mix-blend-mode: difference` keeps the logo readable over dark sections — a measured light/dark chrome solution.
- **Status badge**: dark pill with green glowing dot ("Accepting new projects").
- **Client logo carousel**: 5 columns cycling with GSAP slot swaps (opacity/10px-y/blur), columns progressively hidden at 1640/1520/1400/1280px.
- **Portfolio carousel**: drag + auto-scroll track (touch-action pan-y; cursor: none with a custom drag puck), mixed card widths; drag state scales cards to 0.93.
- **Project presentation (image-led)**: full-bleed `project-image` (16:9 feature / 3:4 portrait), label (muted 16px) + title (24px/500) + optional dark category tag pill; per-image srcset ladders (400w→3060w) with `sizes` terms expressed responsively; `data-focal` attribute controlling `object-position` per portrait crop; hover uses a custom cursor, **no** image zoom on the homepage cards; a "see all" underlined link; a demo-reel placeholder block. Case-study destinations share the same srcset ladder ("the portal morph shows the rung the card already has").
- **Testimonial**: badge + quote + avatar row, asymmetrically inset.
- **Services**: three held slides with video art, crossfaded on scroll (see §8 S6).
- **Extensibility**: the running order is documented in comments ("the four live case studies in order of how often their readers go on to open /contact"), i.e. curated selection with an explicit rule — directly relevant to our extensible Projects gallery (brief 3a). Category distinction = dark tag pill; no "status" treatment on the homepage.
- **Footer**: brand + email + socials, legal row with top hairline, canvas wordmark; an AI-tools icon row.

## 7. Responsiveness

Measured:

- Breakpoints: 1200px (48-rule tablet step), 767px (166-rule mobile step), plus `hover/pointer` splits (`hover:none and pointer:coarse`) that swap the background band to a phone-painted variant, disable `cursor:none` patterns, and (in JS) branch every animation to touch-safe versions.
- Phones: every project preview becomes 4:5 ("as large as the portrait slot" per the source comment) with `sizes` term `calc((100vw - 48px) * 2.23)` so 16:9 masters crop without extra assets; hero CTA appears inline; nav becomes hamburger + full panel; carousel/drag cursors adapt; scroll-indicator hidden on coarse pointers.
- **Held-viewport fix (measured engineering)**: 100vh/svh are measured once into `--held-vh/--held-svh` px custom properties, re-measured only on real resizes (touch + same width + ≤25% height change filtered out) so iOS bars don't resize held sections — documented with an observed 680px-content-shift failure case in the source comments.

## 8. Motion (§11.2)

**Method note**: all values are authored code (inline script + unminified `shared.js`/`more-dosing-depth-collage.js` + CSS). Playback feel unverified. Touch devices branch at every step (`isTouch` = no `filter: blur()`, opacity+transform only).

| # | Interaction | Trigger | Initial → final (measured) | Duration / easing | Stagger / sequence | Scroll | Interruption / reversal | Mobile | Reduced motion |
|---|---|---|---|---|---|---|---|---|---|
| M1 | Preloader logo chars | Load | Per-char `opacity/y/blur → 1/0/0` | 0.45s, `cubic-bezier(0.43,0.98,0.87,1)`, stagger 0.03, delay 0.2 | Char stagger | No | — | Blur skipped | Global 4s safety timeout guarantees visibility |
| M2 | Preloader exit | Chars complete | Whole overlay `yPercent −100`; letters blur-out; dispatches `preloader-reveal` at +300ms | Slide 1.2s `cubic-bezier(0,−0.18,0,1)`; letters 0.3s `power2.in` stagger 0.02; overlay fade 0.3s `power1.in` | Slide then letters | No | — | Same minus blur | `body.is-loading` overflow hidden during |
| M3 | Nav/hero/carousel entrance | `preloader-reveal` event (once) | nav `y −20+blur6→0` (0.8s, delay .05); hero `y40+blur8→0` (0.9s, delay .1); hero chars `y8` (0.45s, delay .25, stagger 0.02); carousel `y30+blur6→0` (0.8s, delay .3) | As listed; `cubic-bezier(0.43,0.98,0.87,1)` | Sequenced by delay: nav → hero → chars → carousel | No | `overwrite: true` | Touch: opacity+y only | Safety net forces visible at 4s |
| M4 | Variable-weight heading hover | mousemove proximity | Per-char `wght 400→600` falloff radius 3 (100/70/40/15%) | In 0.2s / out 0.4s, `cubic-bezier(0.8,0.1,0.21,0.72)`, tween-per-char, kill-and-restart | Char radius | No | Fully interruptible (tween kill) | Skipped entirely | — |
| M5 | Section reveals (`.blur-fade-in`) | ScrollTrigger `top 88%`, `once:true` | `y30+blur6→0` | 0.8s; headings chars 0.45s delay 0.3 | Heading char stagger 0.02 | In-view once | once:true (no re-hide) | Touch variant | — |
| M6 | **Manifesto fill (held)** | ScrollTrigger scrub 0.3 (1 on touch), start `top top`, end = spacer height | Chars `color #c8c8c8 → #0C152A` progressively; founders `y16+blur8` stagger 0.15 (0.4s `power2.out`); signature SVG draw plays via `tl.call` | Fill over 1 timeline unit; single staggered tween (perf: 1 tween vs 400+) | Char-by-char sweep | **Held via CSS sticky** (not pin — compositor-held, measured rationale) | Scrub = inherently reversible | Touch scrub 1 | Without GSAP the hold never engages (graceful) |
| M7 | Project cards | ScrollTrigger per card `top 88%`, once | image `y40+blur8` 0.8s; label `y8+blur6` 0.5s (+0.25); title chars 0.45s stagger 0.02 (+0.35); tag with title | EASE_REVEAL | **Row-local stagger 0.15×index** (explicit perf choice in source) | In-view once | once | Touch variant | — |
| M8 | Testimonial | ScrollTrigger once | Parts `y20+blur8→0` | 0.7s stagger 0.12 | Part stagger | In-view once | — | — | — |
| M9 | **Services held crossfade** | ScrollTrigger scrub 0.4 (1.5 touch) over 3 held screens | Per phase: text `y30→y−30` crossfade (0.6×dur), video crossfade (0.7×dur), next title chars blur4→0 stagger 0.015 (0.2s, `ease:none`); phase = 0.3 hold + 0.5 transition + 0.3 hold | Timeline-scrubbed | Sequenced within phase | Held (CSS sticky track) | Scrub = reversible | Touch: heavier scrub value, no blur | Videos paused via IntersectionObserver off-screen (rootMargin 200px); poster promoted on approach (perf, measured) |
| M10 | Service video 3D tilt | Hover | `perspective(1000px) rotateX/Y` ≤ ±3° | Lerp 0.08 rAF loop | — | No | Self-settling loop | — | — |
| M11 | Custom cursor | Card hover | Lerp-follow puck (factor 0.12), scale in; `is-leaving` fade 350ms | rAF | — | No | Interruptible | Disabled (coarse pointer) | — |
| M12 | **Depth-collage outro** | ScrollTrigger over 350vh held stage | Planes pre-placed (per-plane row/speed/depth/tilt data); blur-underlay resolves to sharp; media `opacity/scale` scrubbed | Scrub-linked | Plane params per depth layer | Held sticky stage | Scrub = reversible; `transform:none` override on coarse pointers | Height auto / min 640px | **Measured**: `@media (prefers-reduced-motion: reduce)` collapses to static stage |
| M13 | Scroll indicator | Scroll + velocity rAF | 35 ticks (major every 5), active width bulge with smoothstep falloff radius 2→8 scaled by velocity (decay 0.92, lerp 0.12); palette flips light/dark by dark-section overlap | Continuous rAF | — | Progress + velocity | Always live | Hidden on coarse pointers | — |
| M14 | Page background states | ScrollTrigger scrub between section triggers | `page-bg` opacity/transform cross-fades (1.2s ease) | Scrub | — | Scrub | Reversible | Phone-painted band variant | `transition: none` under reduced motion (measured) |
| M15 | Mobile nav | Hamburger | Panel `scale 0→1` (0.6s modal ease, top-right origin), backdrop fade 0.6s; links `y18` stagger 0.06; CTA `y12`; footer fade | 0.6/0.45/0.4s | Staggered groups | No | Close reverses (scale 0, 0.5s) | ≤767px | — |
| M16 | Lenis smooth scroll | Global | Smooth wheel; `duration 1.2`, expo-style easing; virtualScroll guard while locked | 1.2s | — | Applies globally | Guarded against modal/loading states | — | **Measured**: init skipped entirely under `prefers-reduced-motion: reduce` |

**Reduced-motion posture (measured, extensive)**: separate `@media (prefers-reduced-motion: reduce)` blocks per component (page-bg, more-dosing, gt flows, labs fades, digits, shimmer, cookie banner, svc-drawer, FAQ, marquee-style alternates) plus a JS gate that skips Lenis and touch-blur entirely — the most complete reduced-motion system of the seven references.

## Unavailable / unverified information

- Rendered playback feel (easing character, perceived smoothness) and real frame rates — code-authored values only.
- Case-study pages, services page internals (drawer `svc-*` system documented in CSS but homepage-unexercised), Labs drag-gallery behavior — beyond homepage scope of this extraction.
- Exact vendor versions/behavior of GSAP, Lenis, SplitType internals.
- Physical-device testing; Safari/Comet iOS evidence is quoted from the site's own comments, not reproduced here.
- Compiled `styles.min.css` byte-exact formatting (parsed from minified text; indentation reconstructed).

## Transferable principles for Luminous Intelligence (judged against BRIEF.md)

1. **Asymmetric image-led project presentation (transfer directly).** The feature / landscape+dropped-portrait / offset-narrow-feature rhythm with a tucked testimonial is a measured precedent for our Projects chapter's "strongest bento influence" — including the extensible running-order rule ("curate by engagement, slots never move, each card brings its own 16:9 master; the slot decides the crop"), which answers our brief's extensibility requirements (brief 3a) with a concrete mechanism (shared srcset ladder + `data-focal`).
2. **One system, two grounds (transfer).** Inverted chrome (`nav--light`, dark-section detection) instead of a second palette gives exactly our §15.2 light/dark chapter rhythm without color drift.
3. **Held-scroll storytelling with CSS sticky, scrub timelines (transfer, adapt).** The sticky-hold + spacer + scrub pattern (manifesto fill, services crossfade, depth collage) is a robust, interruptible-by-design alternative to our desktop cascade for chapter storytelling — the same "hold while story develops" idea the brief's interaction intent describes. Phase 4 should evaluate the pattern, not copy the durations.
4. **Two-tone editorial paragraphs (transfer).** Muted lead-in + dark emphasis gives hierarchy inside plain text without containers — useful for our open-typography regions.
5. **Touch/performance discipline (transfer).** Blur disabled on touch, single-tween char fills, row-local stagger, IntersectionObserver video pausing, held-viewport px measurement, preload gating — a checklist of the brief's "rendered evidence and performance" requirements.
6. **Complete reduced-motion coverage (transfer as the bar).** Per-component reduced-motion overrides plus a global JS gate is the standard our scene-pause/reduced-motion path must meet.
7. **Not transferable**: the Geist/Instrument Serif typefaces (our Plus Jakarta/Inter/Plex set is established), the electric-blue CTA system (our cobalt/lime accents govern), monochrome-only restraint where our identity requires atmospheric color, and the agency-portfolio content model itself.
