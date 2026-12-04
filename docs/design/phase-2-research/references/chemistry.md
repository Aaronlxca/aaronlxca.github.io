# Reference Specification — Chemistry

| Field | Value |
|---|---|
| **Reference** | Chemistry — early-stage venture firm (chemistry.vc) |
| **URL** | https://www.chemistry.vc/ |
| **Extracted** | 2026-12-03 |
| **Method** | webfetch of rendered homepage HTML + public Tailwind-compiled stylesheet `/_next/static/immutable/chunks/33_iqwb0ucpfp.css` (design-token layer, keyframes and component classes parsed from text). |
| **Limitations** | No browser rendering or screenshots available this session (shell execution denied). The stylesheet's utility-class body was truncated in fetch; component-level values for later page sections are partially unavailable. Visual rendering (photo treatment, blending of the hero "film" layer) is inferred from CSS and marked as interpretation. Motion values below are authored CSS (`@keyframes`, `@property`, transition classes) — playback unverified. |
| **GradientDeck usage** | No GradientDeck spec fetched or used for Chemistry. Custom extraction only. |
| **Facts policy** | Only Chemistry's published site content referenced; nothing imported as fact into the portfolio. |

## 1. Artistic identity

*Interpretation grounded in measured tokens.* Chemistry's aesthetic is **electric-violet print-shop**: a warm light-gray paper ground (`--background: #dedede`) where **the accent color is also the text color** — headlines, nav, and body ink are all violet `#4b1aff` — punctuated by a screaming lime `#a6ff15` (logo dots, highlights, neon glow shadows) and lilac `#a994ff`. The emotional temperature is hot, witty, and unapologetically expressive while remaining typographically disciplined (weight 400 everywhere, tight tracking, strict baselines). Distinctive characteristics: (a) letter-by-letter hover animations on nav; (b) a visible 12-column bento "board" with hairline grid lines rendered behind portfolio tiles; (c) ink-bloom hover effects driven by registered custom properties; (d) grain textures over every section; (e) violet full-bleed inversion for the portfolio section. It is the strongest of the four references for **expressive composition and content entrances** — the brief's stated emphasis for this reference.

## 2. Spatial composition

Measured:

- **Container scale**: `--site-max: 87.5rem` (1400px), `--page-max: 67.5rem` (1080px), `--read-max: 50rem` (800px) — three concentric widths for wide board / page content / reading measure.
- **Hero**: `height: 100svh; min-height: 560px; background: var(--mist)` with a full-bleed canvas "film" layer (`mix-blend-mode: hard-light`) behind the type. The statement sits **bottom-left** (`bottom: max(15svh, 72px)`, `left: 20px` → `left: max(40px, 50% - 560px)` at desktop) — strongly asymmetric, anti-centered composition.
- **Bento board**: a 12-column visible grid (`bgrid--closed`, `--cols:12`, hairlines `--grid-line:#ffffff1f`, lilac variant `#a994ff33`) sits behind a tile grid laid out with **per-cell coordinates**: each tile carries `--col/--row` for mobile (2-col, `gap:8px`), `--md-col/--md-row` (3-col), `--lg-col/--lg-row` (4-col) — i.e., a hand-composed asymmetrical mosaic where cells occupy different columns/rows per breakpoint (measured example: a cell at `--lg-col:3; --lg-row:1` next to one at `--lg-col:1; --lg-row:2`). All tiles are square (`aspect-ratio: 1`), but the *placement*, not the size, carries the asymmetry.
- **Negative space**: hero is 100svh of essentially empty atmosphere + one text block; portfolio section padding is `185px 0 120px` at ≥64rem — very generous.
- **Rhythm**: section separation is via full-surface color inversion (paper hero → violet portfolio section) rather than dividers.

*Interpretation*: this is the purest "atmospheric bento" reference of the wave: visible underlying grid, asymmetric cell placement, square modules, and huge open regions where type stands directly on the atmosphere.

## 3. Typography

Measured:

| Role | Family | Weight | Size | Line height | Tracking |
|---|---|---|---|---|---|
| Display statement (hero) | Sequel Sans Headline (custom geometric sans) | 400 | 60px (min(60px, 8.06452vw−3.22581px) mobile fluid) | 1.04 | −1.2px (desktop), −0.02em (mobile) |
| Section titles (display) | Sequel Sans Headline | 400 | `--heading-display`: 2.5rem → **4rem** (64px) ≥64rem | 1.04 | `--tracking-headline: -0.01em` |
| Heading xl / section / lg | Sequel Sans Headline | 400 | 3.5rem / 2.625rem / 2rem (lg) | 1.04 / 1.24 / 1.3 | −0.01em |
| Body / intro | Sequel Sans (Book) | 400 | 1rem; intro 0.9375rem | 1.4–1.6 | −0.15px body |
| Labels / tags / metadata | Roboto Mono | 400 | 0.875rem label; 0.75rem tag; 0.6875rem tile | 1–1.6 | −0.02em; uppercase |

- Weight discipline: **400 only for display** (measured `.home-statement{font-weight:400}`, headings weight 400); bold/medium appear only in isolated utilities. Authority comes from size + color, not weight.
- Headings use `text-wrap: balance`, body `text-wrap: pretty` (modern measured behavior).
- Responsive: fluid hero clamp; heading sizes step up at 64rem via token overrides.

## 4. Color

Measured tokens (`:root`):

| Token | Value | Role |
|---|---|---|
| `--background` | `#dedede` | Warm light-gray page canvas |
| `--foreground` | `#4b1aff` | **Primary ink AND accent** — headings, body, nav, the violet section background |
| `--violet` | `#562dff` | Deep violet variant |
| `--ink` | `#2600b2` | Ink-glow effect color (text-shadow source) |
| `--lilac` | `#a994ff` | Secondary accent (logo dots, tile tags, markers, grid-line tint) |
| `--lavender` | `#b2a8e5` | Tertiary muted violet |
| `--lime` | `#a6ff15` | Signal accent: highlight fills, neon glow (`--shadow-neon: 0 0 6px/14px lime`), skip-link, logo dots |
| `--on-dark` | `#dedede` | Text on violet surfaces |
| `--haze / --sage / --mist` | `#ddd8ee / #c7cec7 / #d4d9d7` | Atmospheric tints; hero ground |
| `--tile-focus` | `#f4f3f44f` | Focus tile wash |
| `--grid-line` | `#ffffff1f` | Bento grid hairlines on violet |

- **Light/dark relationship**: two full-surface states — light paper (hero, footer) and a saturated violet field (portfolio section, `background: var(--foreground)` with `--on-dark` text and white grid hairlines). The inversion is abrupt and confident, mirroring our light/dark chapter rhythm requirement in spirit (though with a single hue, not our navy/violet family).
- **Inversion of figure/ground**: unusual measured choice — the accent color acts as ground in one section and as ink everywhere else, keeping the brand monochrome-plus-lime.
- Grain: `noise`/`noise-light` overlays at 0.2/0.1 opacity over 215px tiling textures; footer/menu grain at 50px tile.

## 5. Materials

Measured:

- **Tiles** (`ink-card`): photographic fill images (`object-fit: cover`, square), brand logo masked over photo via CSS `mask` + `aspect-ratio` custom property; hover system = registered `@property --bloom` (0→1, transition `.3s var(--ease-out)`) driving a `color-mix` text tint, an ink fill wash (`--flat: var(--foreground)`), and a canvas "ink" layer with a radial-gradient mask that blooms from the pointer position. Depth without shadows — glow (`text-shadow: 0 0 6px ink`) and color-mix blooming instead.
- **Borders**: 1px current-color hairlines; a `card-rim` utility = inset 1px ring in violet at ~9% alpha.
- **Radii**: essentially none (squares and rectangles dominate) — the anti-glassmorphism extreme.
- **Textures**: two noise textures layered per section; a "grain" class on the mobile menu.
- **Hero film**: full-bleed canvas/video layer with `mix-blend-mode: hard-light` under display type — atmospheric integration of type and environment, directly analogous to our headline-over-environment intent.
- Team-card gradient: `linear-gradient(143deg, #cfcfcf, #c9c9c9)` — neutral photographic-field gradient.

## 6. Components

Measured:

- **Navigation**: absolute, violet text on transparent; items as mono uppercase labels separated by a 1px bottom rule; hover triggers a **per-letter wave** (`@keyframes wave`, `.6s ease-out both`, per-letter `animation-delay` steps of 40ms) plus a 1px marker line that turns lime with `--shadow-neon` glow; mobile hamburger is two animated 1px lines.
- **Mobile menu**: full-screen `bg-background bg-grain`, items in `font-display text-5xl`, entrance = `transition-reveal .5s` (opacity + `blur-lg` → clear) — blur-reveal entrance.
- **Buttons**: minimal; "bracket" utility (1px bottom border + side ticks) for annotated links.
- **Portfolio tiles**: square photo modules with masked logo, optional mono uppercase tag ("Pre-Chemistry" in lilac), and a one-line description (`text-tile` 11px) — evidence-light, image-led.
- **Footer**: a measured "tree" component — hairline-drawn branch diagram (1px lines with computed positions) connecting footer link groups: composition-as-diagram, no containers.
- **Highlight**: `background-color: var(--lime)` with `box-decoration-break: clone` for inline text highlight.

## 7. Responsiveness

Measured:

- Breakpoints at 30/40/48/64/80rem (480/640/768/1024/1280px).
- Hero: statement clamps fluidly; bottom-anchored at all sizes; nav collapses to hamburger below 48rem (mono labels hidden), replaced by the full-screen display-type menu.
- Bento grid: 2-col with 8px gaps (mobile) → 3-col zero-gap with per-cell re-placement (`--md-col/--md-row`) → 4-col (`--lg-col/--lg-row`); tiles stay square. The mosaic **re-composes**, not just reflows — explicit asymmetric re-layout per breakpoint, exactly the Phase 3 requirement of responsive reorganization.
- Section paddings scale (portfolio `120px 0 80px` → `185px 0 120px`).

## 8. Preliminary motion observations (§11.2)

Authored values measured; playback unverified.

| Motion | Trigger | Properties | Duration / easing | Notes |
|---|---|---|---|---|
| Hero line entrance | load | mask sweep (`sweep-in`: gradient mask position 100%→0, 300% mask-size) | `.9s var(--ease-fade)` (= `cubic-bezier(.37,0,.63,1)`), 2nd line delay `.7s` | text reveals by wipe, not fade |
| Statement dots | after reveal | `dot-in` (opacity+blur) then `dot-hop` (translate up) | .25s + .22s, staggered 15ms | playful punctuation choreography |
| Section title reveal | scroll (`data-reveal`) | same `sweep-in` mask; **lime highlight marks scale in** behind key phrases (`scale 0 1` → full, transform-origin left, `.45s ease-fade`, staggered `.25s` per mark) | — | entrance + emphasis fused |
| Tile grid entrance | scroll | `fade-stagger`: opacity per tile, `transition-delay: calc(var(--i) * 60ms)` (grid uses 35ms) | `.45–.6s ease-fade` | measured stagger cascade |
| Tile hover (desktop, fine pointer) | hover | `--bloom` 0→1: color-mix text tint, ink fill, radial ink-bloom mask, logo effects | `.3s var(--ease-out)` | registered-property bloom, interruptible |
| Nav per-letter wave | hover/focus | per-letter translate (wave keyframes) | `.6s ease-out both`, 40ms steps | also focus-visible |
| Logo dot hop | ambient loop | translate y | 3.2s loop, 110ms offsets | tiny ambient identity motion |
| Mobile menu | open | opacity + blur(16px→0) | `.5s` | reveal transition |
| Reduced motion | prefers-reduced-motion | sweep/stagger/hop disabled (`animation:none`, opacity restored); `data-traversal` mode kills all reveal animations | — | measured and explicit |

*Interpretation*: Chemistry's motion thesis is **"ink arriving"** — content sweeps into place via masked wipes and highlights bloom in lime, with staggered cascades across module grids. Highly aligned with our "content entering, unfolding or transitioning into position" emphasis.

## 9. Unavailable / unverified information

- No rendered screenshots; hero film (canvas) content and hard-light blend result not visually verified.
- Later-page sections (team, portfolio detail) outside homepage fetch scope.
- JS-driven scroll reveal timing offsets (IntersectionObserver thresholds) not inspectable — only CSS-authored durations.
- Utility-layer truncation: some component values (e.g., exact tile text treatment at all breakpoints) parsed only partially.

## 10. Transferable principles for Luminous Intelligence

**Should transfer (against the approved brief):**
1. **The visible bento board.** A faint underlying alignment grid (hairlines at low alpha) behind an asymmetrical, hand-placed mosaic of square modules — the strongest concrete precedent for our Projects/Experience "strongest bento influence" chapters, and it *shows* the flexible alignment grid §13.1 asks us to explore.
2. **Per-cell responsive re-composition.** Different column/row placement per breakpoint, not naive stacking — directly answers our "responsive reorganization" wireframe requirement.
3. **Masked-sweep content entrances with staggered cascades.** Sweep-in reveals + `fade-stagger` (35–60ms steps) are ideal raw material for our Phase 4 content-entrance spec; the `data-traversal`/reduced-motion off-switch pattern matches our mandatory reduced-motion path.
4. **Highlight-bloom emphasis.** A highlight block that scales in behind key phrases on entrance — a candidate signature for expressive emphasis in Home/About (as lime accents only, selectively).
5. **Type-on-atmosphere hero.** Bottom-left anchored display statement over a full-bleed blended environmental layer — mirrors our open-typography-over-environment intent and anti-centered asymmetry.
6. **Registered-property hover bloom.** CSS `@property`-driven, interruptible color/glow hover on image modules — a modern, dependency-free pattern consistent with our static-CSS architecture.

**Should not transfer:**
- Chemistry's palette and typefaces (electric violet as ink, Sequel Sans/Roboto Mono) — our palette and the Jakarta/Inter/Plex trio are fixed; the violet-ink inversion would break our blue-violet identity's hierarchy.
- The saturated full-bleed violet section inversion — our rhythm must alternate navy-dark and warm-white grounds, not a single loud hue.
- Square-only tiles everywhere — our modules must vary in size by informational importance (§13.1); uniform square modules risk the "identically sized cards" anti-goal.
- Grain/noise at Chemistry's density — ours should be atmospheric and environmental, not a print texture over everything.

---
*Source attribution: https://www.chemistry.vc/ rendered HTML and `https://www.chemistry.vc/_next/static/immutable/chunks/33_iqwb0ucpfp.css` (public), fetched 2026-12-03. Phase 2 Wave 1; compared against docs/design/phase-1-brief/BRIEF.md.*
