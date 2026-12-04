# Reference Specification — DCVC

| Field | Value |
|---|---|
| **Reference** | DCVC (Data Collective) — deep-tech venture capital |
| **URL** | https://www.dcvc.com/ |
| **Extracted** | 2026-12-03 |
| **Method** | webfetch of rendered homepage HTML + public stylesheet `entry-Bg1hZAVj.css` (minified, parsed from text). |
| **Limitations** | No browser rendering or screenshot capture was available in this session (shell execution denied). All "visual" claims below derive from DOM and CSS text; rendered appearance, compositing, and photographic treatment are inferred and marked as interpretation. Motion durations/easings are measured from CSS transitions/keyframes, not from recordings — timings are authored values, observed playback unverified. Mobile behavior derived from media queries in CSS, not device inspection. |
| **GradientDeck usage** | No GradientDeck spec for DCVC was fetched or used. Custom extraction only. |
| **Facts policy** | Only DCVC's own published site content is quoted. No professional facts imported into Luminous Intelligence. |

## 1. Artistic identity

*Interpretation, grounded in measured code.* DCVC's aesthetic is **institutional-modernist with one loud signal color**: a near-white paper ground (`#f3f6f3` body, `#fff` nav), deep signal-green typographic authority (`#067d06` for headings, logo, links), and a single electric green (`#05ff00`) reserved exclusively for hover/activation moments (measured: selection background `#05ff004d`, hover fills, pagination active states). The combination reads as a scientific instrument — precise rules (1px hairlines everywhere), dense mono-spaced metadata, generous section rhythm, and imagery treated as documentary evidence rather than decoration. Professional positioning is unmistakably deep-technology: the hero headline is "We are **deep tech venture capital.**" over an ambient video, and section statements use hard-weighted emphasis inside restrained headlines ("hardest, highest-stakes problems"). Emotional temperature: dry, confident, quietly radical. Distinctive characteristics: (a) three-font editorial system — geometric sans for display, a serif (Kleukens Egyptienne) for article body, and a mono (FK Grotesk Mono) for all metadata/annotations; (b) hairline-rule composition instead of cards; (c) green used as authority, not decoration.

## 2. Spatial composition

Measured:

- **Fluid type scale**: CSS custom properties `--step--2` through `--step-8`, each a `clamp()` pair (e.g. `--step-0: clamp(.78rem, .72rem + .31vw, 1rem)`, `--step-6: clamp(2.98rem, 2.23rem + 3.76vw, 5.61rem)`). Everything (type, spacing) scales continuously between viewport widths — there are no hard pixel sizes in the core scale.
- **Fluid spacing scale**: `--space-3xs` … `--space-5xl`, all `clamp()`-based, plus paired steps (`--space-s-m`, `--space-l-xl`) for responsive gaps. Section rhythm is dominated by `--space-2xl`/`--space-3xl` paddings (≈4–6rem desktop).
- **Grid**: `.content-blocks--centered` is a 12-column grid at ≥768px; most blocks span full width, article text blocks span `4/span 6` (centered 6 of 12), small images `5/span 4`, pull quotes `1/span 9` — deliberate column-width variety inside one underlying grid.
- **Asymmetry**: the homepage "tease" rows split text (`1/span 3` at ≥1070px) against wide imagery (`4/span 9`) — a 3/9 asymmetric editorial split with a 1px hairline on the image's left edge. Footer columns are 50/50 with hairline left borders.
- **Density/rhythm**: low page density; sections separated by whitespace and 1px rules (`#d6d6d6` on paper, `rgba(169,192,169,.5)` on green), never by cards. The "basic-header" pattern (rule + 6px tick at the right end) is a signature: `border-top: 1px solid #a9c0a9; padding-top: 6px;` with an absolutely positioned 1×6px tick after it — an annotated-rule device worth noting.

*Interpretation*: the composition is rule-led rather than box-led — proximity and hairlines do the grouping work that cards do elsewhere. This is the closest of the four references to the brief's "proximity before containers" principle.

## 3. Typography

Measured:

| Role | Family | Weight | Size | Line height | Letter spacing |
|---|---|---|---|---|---|
| Display / section statements | Onsite (custom geometric sans) | 500 | `--step-5/6` (≈2.38–5.61rem fluid) | 1 | −0.04em to −0.05em |
| Sub-headlines / ledes | Onsite | 400–500 | `--step-2` | 1.2 | −0.02em |
| Block titles | Onsite | 500 | `--step-3` | 1.1 | −0.03em |
| Card headlines | Onsite | 500 | `--step-1` | 1.2 | −0.02em |
| Article body | Egyptienne (Kleukens serif) | 400 | `--step-0` | 1.6 | — |
| Metadata / annotations / nav items | FkGroteskMono | 400–500 | `--step--1` (≈0.63–0.75rem) | 1.5 | **+0.125em, uppercase** |

- Mono metadata everywhere carries `font-feature-settings:"zero" on,"ss01" on,"ss03" on,"ss05" on,"liga" off` — slashed zeros and alternate glyphs for the data voice.
- Strong contrast between the three voices: shouting-weight light display, serif reading voice, micro uppercase mono evidence voice.
- Responsive: entirely fluid via the clamp scale; no per-breakpoint font-size overrides needed.

## 4. Color

Measured values:

| Color | HEX | Role (measured usage) |
|---|---|---|
| Signal green (authority) | `#067d06` | All headings, logo, links, filter chips, footer nav; `html` background (shows through as page ground color in overscroll) |
| Electric green (activation) | `#05ff00` | Hover fills behind text (sweep), pagination active, focus ring, selection `#05ff004d`, banner accents; **never a resting state** |
| Paper | `#f3f6f3` | Body background |
| White | `#fff` | Navigation background, footer base |
| Ink | `#343434` | Neutral body text |
| Sage rule | `#a9c0a9` | Hairlines on paper and at 50% alpha on green surfaces |
| Neutral rule | `#d6d6d6` | Hairlines between content blocks |
| Dark green | `#055f05` | Scrollbar track in the filter drawer |

- **Light/dark relationship**: the site is almost entirely light; the two full-surface inversions are the full-screen green menu overlay (`#067d06`, white text) and the slide-in company-filter drawer (same green). Color-blocked full-screen surfaces are reserved for navigation states.
- GradientDeck did not provide this spec; all values above are from the public stylesheet.
- Contrast: `#067d06` on `#f3f6f3` and on `#fff` reads as the identity pairing; hover swaps to electric green behind dark green text.

## 5. Materials

Measured/derived:

- **No shadows, no radii, no fills** on content surfaces — depth comes entirely from 1px hairlines, whitespace, and full-bleed imagery. (Content blocks are visually "open".)
- **Image treatment**: lazy-loaded `object-fit: cover` images with 62.5%-padding-top (16:10) aspect placeholders; hover scales image to `transform: scale(1.02)` over `.6s cubic-bezier(.19,1,.22,1)`.
- **Full-bleed hero**: an ambient `<video>` (muted, loop, `preload="none"`, poster WebP fallback) with play/pause controls exposed in the UI (`ambient-video__pause` / `ambient-video__play` buttons) — an accessibility-first ambient-media pattern directly relevant to our scene-pause requirement.
- Buttons: borderless text-with-arrow-icon buttons (`button--primary`/`--secondary`, `--inverted` on dark), animated arrow icon; the only "filled" treatments are hover sweeps.
- The menu overlay and filter drawer are flat full-surface color with hairline dividers — no glass, no blur.

## 6. Components

Measured structure:

- **Navigation**: white bar; logo left; nav items in **two vertical mono columns** (Companies/About/DCVC Bio | Team/News & Insights/Careers) separated by hairline left borders, plus a search column. Mobile: hamburger + search icon; hamburger lines animate width on hover (`.3s`).
- **Full-screen menu**: green overlay, staggered entrance (`menu__transition` items: `opacity:0; translateY(-10px)` → open with per-child `transition-delay: .15s … 1.05s+`, 0.4s opacity/transform transitions) — a measured stagger system.
- **Hero**: ambient video + single overline headline with bold emphasis and the signature `highlighted-period` (green terminal-style period).
- **Section header block**: eyebrow link + large statement headline with `<strong>` emphasis inside + primary button.
- **Company cards** (`story-grid`): image (16:10) → name → one-sentence description → metadata footer ("First Investment: 2022" / "EXIT - Nasdaq: FRVO") — evidence-annotated cards without card chrome; filtering by sector/status via a slide-in drawer.
- **Editorial composition**: 3/9 text-image split rows with hairline separators; Splide carousel with numeric counter ("01 / 03") and arrow buttons; news teasers in hairline-ruled rows with type/date metadata.
- **Interaction states**: every link hover sweeps an electric-green underline-fill from left (`background-size 0→100%`, `.3s cubic-bezier(.19,1,.22,1)`); vertical hairline grows on card hover (`.4s`, scale transform).

## 7. Responsiveness

Measured from media queries:

- Single fluid scale does most work; breakpoints at 599/767/1070/1200px adjust structure, not type size.
- ≥768px: nav shows two item columns + search; content blocks adopt the 12-col grid; tease rows become 6/6 then 3/9 at ≥1070px.
- <768px: nav collapses to logo + hamburger/search; menu becomes the full-screen green overlay with stagger; content blocks stack full-width; cards stack image-over-text; pagination hides page numbers (`<600px`).
- Footer columns collapse; hairline borders convert from left-borders to top-borders on stack.

## 8. Preliminary motion observations (§11.2)

All below are **authored CSS values (measured)**; playback is unverified (no recording capability this session).

| Motion | Trigger | Animated properties | Duration / easing (authored) | Notes |
|---|---|---|---|---|
| Link hover sweep | hover/focus | background-size (fill), color | .3s, `cubic-bezier(.19,1,.22,1)` | signature interaction; fills from left |
| Image hover zoom | hover | transform scale 1→1.02 | .6s, same ease | gentle, evidence-scale |
| Card hairline grow | hover | transform scale (vertical bar) | .4s | rule draws in on the image edge |
| Menu open | click | opacity, translateY(-10px→0), per-child stagger | .4s each, delays .15s→1.05s+ (50ms steps) | sequential reveal, long tail |
| Filter drawer | click | transform translateX | .6s, same ease | full-surface slide |
| Lazy image fade | load | opacity 0→1 | .3s linear | — |
| Ambient hero video | autoplay loop | (video content) | — | **explicit user-facing pause/play controls** |
| Reduced motion | prefers-reduced-motion | global override: durations →1ms, delays →0 | — | measured `@media (prefers-reduced-motion)` block |

*Interpretation*: DCVC's motion thesis is "documentary restraint": hover moments are the only continuous expressive channel; entrances are confined to menu/drawer overlays; nothing loops except the hero video.

## 9. Unavailable / unverified information

- No rendered screenshots; no computed-style verification; no filmstrip for §8.
- Hero video content/visuals not inspectable (video not loaded in fetch).
- Mobile rendering not directly verified (derived from media queries).
- Actual colorimetric contrast ratios not measured.

## 10. Transferable principles for Luminous Intelligence

Judged against the approved brief (Luminous Intelligence / Atmospheric Bento; palette and typefaces fixed):

**Should transfer:**
1. **The mono annotation voice.** A small uppercase letter-spaced mono layer for metadata, dates, counts and evidence labels — maps directly to our IBM Plex Mono third voice and the Experience chapter's 65/35/25 evidence figure.
2. **Rule-led composition.** Hairline rules + the "rule with end-tick" device + asymmetric 3/9 splits instead of card chrome — the closest existing embodiment of Atmospheric Bento's "proximity before containers" and open-typography regions.
3. **Fluid clamp type/spacing scales.** Continuous scaling between breakpoints is directly reusable for our responsive type scale (§17 Phase 5).
4. **Activation-only accent color.** One loud accent reserved strictly for interactive/active states, never resting decoration — the same discipline our Signal Lime `#B7E36A` requires ("selectively for meaningful emphasis, actions and activation").
5. **Evidence-annotated cards.** Image + name + one-line description + metadata footer, without box chrome — a strong precedent for the Projects gallery modules.
6. **User-facing ambient-media pause.** Exposed play/pause controls on ambient video — precedent for our scene-pause accessibility requirement.

**Should not transfer:**
- DCVC's palette and typefaces (green instrument identity, Onsite/Egyptienne/FK Grotesk Mono) — ours are established (§15).
- The near-uniformly light page — conflicts with our required light-and-dark chapter rhythm.
- The clinical "no atmosphere at all" flatness — our identity requires environmental storytelling; DCVC is a deliberately airless surface.
- Full-screen color-blocked menu overlay as-is (a green-nav identity); useful only as a pattern for our deep-blue mobile menu.

---
*Source attribution: https://www.dcvc.com/ rendered HTML and `https://www.dcvc.com/dist/assets/entry-Bg1hZAVj.css` (public), fetched 2026-12-03. Extracted under Phase 2, Wave 1; compared against docs/design/phase-1-brief/BRIEF.md.*
