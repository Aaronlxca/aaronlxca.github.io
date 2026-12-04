# Reference Specification — Stripe

| Field | Value |
|---|---|
| **Reference** | Stripe — financial infrastructure platform |
| **URL** | https://stripe.com/ (served variant `stripe.com/en-mx`, locale MX) |
| **Extracted** | 2026-12-03 |
| **Method** | webfetch of rendered homepage HTML (Next.js SSR markup, `hds-*` design-system classes, preloaded assets, inline SVG components) + **GradientDeck Stripe spec** (`https://ui.gradientdeck.com/styles/stripe/design.md`) as supplementary research input. |
| **Limitations** | No browser rendering or screenshots available this session (shell execution denied). Stripe's compiled CSS files were not fetched individually (multiple large bundles); typography/color values for the **live site** are taken from the GradientDeck spec (labeled GD below) and cross-checked against DOM structure only. The signature animated WebGL wave background could not be observed — the DOM shows **static fallback wave images** (`wave-fallback-desktop/tablet/mobile` WebPs) served as the no-JS/no-WebGL path; live-wave behavior is unverified in this session and marked as such. |
| **GradientDeck usage** | **Used and labeled.** All values marked (GD) come from the GradientDeck spec and are treated as supplementary research — never authority over our identity. DOM-structural observations are from Stripe's own HTML. GradientDeck's "Circle" spec (Circle.so) was **not** fetched or used anywhere. |
| **Facts policy** | No Stripe content imported as fact. |

## 1. Artistic identity

*Interpretation (GD + DOM).* Stripe's homepage aesthetic is **atmospheric-financial sophistication**: a cool-white canvas (`#ffffff`, GD: canvas) with deep navy ink (`#061b31`, GD: Midnight Ink), one indigo accent (`#533afd`, GD: Indigo Ink) confined to actions, and — crucially for our brief — a **full-bleed gradient "wave" environment** behind the hero: the DOM preloads three resolutions of a wave backdrop (desktop/tablet/mobile fallback WebPs) plus a "palette" sprite asset, i.e., the atmosphere is an art-directed rendered gradient field, with a WebGL/animated layer above it at runtime (live behavior unverified here). Typography is whisper-weight: Sohne at weight 300 even at 56px (GD), authority through restraint. Emotional temperature: calm, precise, premium. Distinctive characteristics: (a) typography-as-hero with no hero image; (b) the animated gradient environment as brand signature; (c) extreme structural cleanliness — hairline rules and tint bands instead of chrome.

## 2. Spatial composition

Measured from DOM; rhythm values from GD:

- **Hero**: left-aligned text block, no hero image — two stacked `<h1>` copies (`hero-section__title--background` / `--foreground`) exist in the DOM, one `aria-hidden`: a measured layering pattern (backdrop-blurred/gradient-clipped title behind a crisp foreground title) for the wave interaction. An eyebrow "Global GDP running on Stripe:" precedes it with a per-digit animated counter (`tabular-nums`, outgoing/incoming digit spans).
- **Content max-width**: ~1320px (GD), section gap 96px (GD), base unit 8px (GD).
- **Section rhythm**: repeating pattern — small uppercase section label (smoke color, 12px, GD) → 32–48px heading → 22px slate paragraph → card grid (3-col desktop, GD) or 2-col text+visual (GD); separated by 1px `#e5edf5` hairline rules (GD), **not** background banding (GD) — though the DOM itself uses `.section--white` / `hds-mode--light` section classes, suggesting band-level control exists in the design system.
- **Asymmetry**: low — Stripe is columnar and centered in balance but left-aligned in reading; customer-logo marquee runs full-bleed under the hero.
- **Negative space**: generous; information density low despite long scroll (GD).

*Interpretation*: Stripe contributes atmosphere and restraint rhythm, not bento modularity. Its value to us is environmental treatment and hierarchy discipline, not layout structure.

## 3. Typography

From GD (supplementary), cross-checked structurally with DOM:

| Role | Family | Weight | Size | Line height | Letter spacing |
|---|---|---|---|---|---|
| Display / heading-lg | Sohne (variable) | **300** | 48–56px | 1.03 | −0.96px (48px) → −1.4px (56px) |
| Heading | Sohne | 300 | 32px | 1.1 | −0.64px |
| Subheading / lead | Sohne | 300 | 22px | 1.4 | −0.22px |
| Body | Sohne | 300 | 16px | 1.2 | −0.16px |
| Nav / buttons | Sohne | 400 | 14px | 1.4 | −0.14px |
| Caption / labels | Sohne | 300 | 12px | 1.45 | −0.12px |

- GD: tracking tightens aggressively as size grows (−0.01em ≤26px; −0.02em 32–48px; −0.025em 56px; −0.03em above); `font-feature-settings: "ss01","tnum"` for tabular metrics.
- DOM measured: mono code font (Source Code Pro) preloaded for developer sections; `tabular-nums--tight` class on the GDP counter.
- Hierarchy logic (GD): whisper-weight display + slate support paragraph — "confident headline, quiet explanation."

## 4. Color

Measured from DOM where possible; token values from GD (labeled):

| Color | Value | Source | Role |
|---|---|---|---|
| Canvas white | `#ffffff` | GD | Page ground |
| Mist band | `#f8fafd` | GD | Footer band / quiet separators |
| Frost | `#e5edf5` | GD | Hairlines, borders, hover fills |
| Lavender border | `#b9b9f9` | GD | Ghost-button border |
| Lilac border | `#d6d9fc` | GD | Tertiary ghost border |
| Periwinkle wash | `#e8e9ff` | GD | Tinted highlight surfaces |
| Indigo ink | `#533afd` | GD | Primary actions, links, icon strokes only |
| Indigo hover | `#7389ff` | GD | Link/tag accent — never the CTA |
| Midnight ink | `#061b31` | GD | Headings + body text |
| Slate / steel / smoke | `#64748d` / `#50617a` / `#839bc8` | GD | Muted support text tiers |
| Logo fill (nav) | `var(--hds-color-text-solid)` (SVG spec'd `#031323`) | measured DOM | Wordmark |
| Wave environment | gradient field art (fallback WebPs preloaded at 1x/2x, three breakpoints) | measured DOM | Full-bleed atmospheric backdrop |

- **Light/dark relationship**: essentially single-mode light with atmospheric gradient depth; no dark chapter rhythm. The design system (`hds-color-mode`, `hds-mode--light` classes in DOM) clearly supports dark modes, but the homepage uses light throughout.
- **Gradient usage**: the gradient lives in the *environment*, not in UI chrome — the key structural lesson for our environmental narrative.

## 5. Materials

GD (supplementary) + DOM:

- **Flatness as identity**: no shadows anywhere (GD); depth from background tint progression (white → `#f8fafd` → `#e5edf5` → `#e8e9ff` → indigo) and 1px rules (GD).
- **Radii**: 4px on buttons/inputs/cards; 9999px on tags (GD).
- **Buttons**: filled indigo primary + ghost outline secondary paired as a group (measured DOM: `hds-button--primary` "Contact sales" and `hds-button--secondary-on-quiet` "Sign in" in nav; hero pairs "Get started" with "Sign up with Google"); arrow icon slides on hover (`arrow-group` animated in DOM markup).
- **Environment integration**: hero background is a `section-background` layer containing the wave; full-bleed horizontal rules span above and below the wave region (`hero-section__fullbleed-line--top/--bottom` measured) — the atmosphere is framed by hairlines, i.e., environment and layout grid coexist.
- **Imagery**: documentary photography and sharp-cornered product UI in cards, no device frames (GD); logo rail shows customer marks in native colors.

## 6. Components

Measured DOM structure:

- **Navigation**: white bar with hairline border (GD); mega-menu with four trigger buttons + Pricing; CTA pair (sign-in ghost, contact-sales filled); hamburger SVG with animated line rects; mobile menu has a "Back" breadcrumb pattern and a products callout.
- **Hero**: eyebrow live counter → 56px whisper display → CTA pair; wave backdrop behind.
- **Logo marquee**: `logo-carousel__marquee` — customer logos as links in a horizontal marquee carousel (measured classes; animation authored in JS chunks, playback unverified).
- **Section cards**: product feature cards differentiated only by layout/whitespace (GD); metric/stat blocks render numbers at display size with no card ("quiet monument", GD).
- **Section dividers**: 1px full-width rules (GD).

## 7. Responsiveness

Measured DOM:

- Wave fallbacks served at three breakpoint bands: ≥1264px desktop, 640–1263px tablet, ≤639px mobile — the environment is **art-directed per breakpoint**, not scaled.
- Nav collapses to hamburger (SVG-animated) below desktop; mega-menu content moves into an overflow panel with back-button navigation; sign-in joins the mobile menu list.
- Hero title/CTAs stack; layout container narrows. (GD: type scale steps down through the same roles.)

## 8. Preliminary motion observations (§11.2)

| Motion | Trigger | Properties | Values | Status |
|---|---|---|---|---|
| Animated wave background | ambient | gradient field animation (WebGL/canvas at runtime) | — | **unverified this session**; static fallback images measured in DOM; known from prior public observation, marked observed-behavior-from-memory and needing Wave 2/recorded verification |
| GDP counter | ambient loop | per-digit roll (outgoing/incoming spans, tabular nums) | — | DOM measured; durations in JS chunks, unverified |
| Logo marquee | ambient | horizontal translate loop | — | classes measured; playback unverified |
| Button arrow slide | hover | arrow icon translate (shaft slides via `arrow-group` clip animation) | — | DOM measured; authored in CSS bundle (unfetched) |
| Nav mega-menu open | hover/click | panel reveal (`navigation-menu__background` layer) | — | unverified |
| Reduced motion | prefers-reduced-motion | not inspectable in fetched markup | — | unknown |

*Interpretation*: Stripe's motion thesis is **"living atmosphere beneath a calm surface"** — the environment moves continuously so the interface doesn't have to; foreground motion is functional (counters, marquees, micro-arrows) and restrained.

## 9. Unavailable / unverified information

- Live animated-wave behavior, durations, and performance profile: not observable in this session (fallback assets only). **Wave 2 or a recorded-browser pass should verify.**
- Compiled CSS values (exact font sizes/weights/radii on live site) — GD spec used as proxy; not independently confirmed.
- Mobile menu animation details; reduced-motion behavior; mega-menu easing.
- No screenshots captured for any viewport.

## 10. Transferable principles for Luminous Intelligence

**Should transfer:**
1. **Environment moves, interface stays calm.** Continuous atmospheric motion beneath restrained foreground UI — the exact relationship our evolving world needs (environment as brand signature; foreground motion functional and sparse).
2. **Art-directed environmental fallbacks per breakpoint.** Pre-rendered wave/gradient assets sized per band with a static fallback path — directly parallels our mandatory static-backdrop fallback and per-viewport environment treatment.
3. **Quiet-monument metrics.** Big whisper-weight numerals without cards, with tabular figures — a refined precedent for presenting the 65/35/25 Navigator evidence with IBM Plex Mono annotations instead of stat-card chrome.
4. **Tint-band depth without shadows.** Background tint progression + hairline rules as the depth system — usable for our warm-white reading chapters (About/Experience/Resources) without card chrome.
5. **CTA pairing discipline.** One filled primary + one quiet secondary, always paired — maps to our lime-primary/navy-context action system.
6. **Layered hero title pattern.** A background-clipped title layer under a crisp foreground title (measured in DOM) is a candidate technique for headline-over-environment interplay — Phase 4/6 evaluation only.

**Should not transfer:**
- Stripe's palette and Sohne typeface — our palette (§15.1) and Jakarta/Inter/Plex trio are fixed; the whisper-300 display voice is also contrary to our "bold expressive typography" principle (our display carries weight and color).
- The single-mode light page with no chapter rhythm — our light/dark rhythm is established.
- Stripe's columnar uniformity — we need asymmetric bento composition; Stripe offers little there.
- Any literal indigo usage rules — our lime/cobalt/violet role system is already decided.

---
*Source attribution: https://stripe.com/ rendered HTML (en-mx variant), fetched 2026-12-03; GradientDeck Stripe spec (https://ui.gradientdeck.com/styles/stripe/design.md), fetched 2026-12-03 — supplementary only. Phase 2 Wave 1; compared against docs/design/phase-1-brief/BRIEF.md.*
