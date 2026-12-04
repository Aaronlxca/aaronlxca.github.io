# Reference Specification — New Ventures

| Field | Value |
|---|---|
| **Reference** | New Ventures (NV Group) — accelerator for social entrepreneurs in México and Latin America (nvgroup.org, Webflow-published site) |
| **URL** | https://nvgroup.org/ |
| **Extracted** | 2026-12-03 |
| **Method** | webfetch of rendered homepage HTML (full, including all inline `<style>`/`<script>` blocks) + the public Webflow stylesheet `nvgroup-cd67ce-….webflow.shared.c3f4b73f3.css` (251 KB minified, brace-parsed) + probe of the four Webflow runtime chunks for interaction data. |
| **Limitations** | No browser rendering or screenshot capture was available (shell denied in this session). All "visual" claims derive from DOM/CSS text; rendered appearance, compositing, and image treatment are inferred and marked as interpretation. Webflow IX2 interaction durations were **not extractable** — the IX2 engine was located in a runtime chunk, but the page-level interaction JSON is not present in the rendered HTML; entrance choreography below is measured from the head's pre-animation CSS (initial states) plus Webflow widget attributes, with playback unverified. Mobile behavior derived from media queries (991/767/479 + 1280/1440/1920), not device inspection. |
| **GradientDeck usage** | No GradientDeck spec exists for this reference; custom extraction only. Domain verified: this is the nvgroup.org Webflow site, not an unrelated "New Ventures" organization. |
| **Facts policy** | Only NV Group's own published site content is referenced. Nothing imported into Luminous Intelligence. |

## 1. Artistic identity

*Interpretation, grounded in measured code.* New Ventures is a **flat color-blocked poster collage**: full-surface color sections (deep navy `#011944`, turquoise `#0dbab4`, yellow `#f7d350`, coral `#fd7062`/`#f96c60`) separated not by whitespace but by saturated color changes, with an all-over texture background PNG on the base sections, cartoon-style cutout PNG illustrations, and organic animated "blob" shapes everywhere. Headlines are bold condensed display type; a typewriter line ("Are you *an investor / an entrepreneur / a mentor / a disruptor*?") targets each audience role directly. Emotional temperature: energetic, activist, optimistic, informal — purpose-driven storytelling in the literal sense: every section names its purpose area (Acceleration, Financing, Network Intelligence, Innovative Finance) and speaks to what the visitor can do. Distinctive characteristics: (a) the blob-morph system (border-radius keyframe morphing); (b) color-blocking as the structural rhythm of the page; (c) imagery as playful collage, not evidence. Visual sophistication is **moderate** — expressive but cluttered; textures and multiple tracking pixels weigh it down.

## 2. Spatial composition

Measured:

- **Full-width color sections** stacked vertically (`nv_section` blocks with per-variant `background-color` / `background-image`), no unified container grid; content sits in `nv_container` wrappers with `flex-flow: wrap` and variants (`vertical`, `reverse`, `center`, `grid` 3-col / `grid_2` 2-col, 16px gaps).
- **Hero**: `hero_nv` centered, `max-width: 1070px`, `height: 100vh`, with text block left and an area slider right; large pale-mint blob (`s10-bg-blob-1`, 520×520px, `#dffdf9`) behind imagery.
- **"Verbs" area section**: a vertical stack of four area links, each pairing an `h3` label ("Scaling Impact Ventures") with a large lowercase `h2` verb ("acceleration") and an illustration — a repeated editorial unit with size contrast between label and verb.
- **Footer**: 4 Webflow columns (`w-col-3` / `w-col-medium-6`), coral `#f96c60` ground, SVG wave along the top edge (a single `path` fill `#f96c60`), contact form inline.
- Density is **high**: overlapping blobs, texture PNGs, cutout images and rotating shapes share the same surfaces; negative space is limited to section paddings (32px typical).

*Interpretation*: composition-by-color rather than composition-by-grid. Where DCVC groups with hairlines and Circle with card spans, New Ventures groups with saturated color fields. This is the light/dark chapter-rhythm idea taken to a poster extreme — instructive as a *rhythm* precedent, not as layout.

## 3. Typography

Measured (from the stylesheet; webfont loader lists **Oswald 200–700, Lato 100–900, Quicksand 300–700**; Avenir Next referenced as a system-family in CSS):

| Role | Family | Weight | Size | Line height |
|---|---|---|---|---|
| `.heading-42` (hero H1 "Disrupting business as usual.") | Oswald (inferred from loader set; family not repeated in the measured rule — **unverified**) | — | — | — |
| `.heading-26` ("Are you …?") | Avenir Next, sans-serif | 700 | 24px | 27px |
| `.heading-27` (hero subline, `max-width: 29ch`) | — | 400 | 18px | 21px |
| `.heading-28` (large lowercase verbs, "values" heading) | — | — | — | — |
| `.text-block-62` (kicker labels) | — | 600 | 18px | 26px, `#333` |
| `.paragraph-6/.paragraph-7` (body) | — | — | — | — |

- Exact font sizes for `.heading-42/.heading-28/.heading-29/.heading-30/.heading-46` were not individually captured in this pass (the stylesheet is organized per-class without a token scale); they are Webflow-authored fixed px per class, and **not measured here**.
- Two-voice contrast: heavy condensed display vs. small semibold kickers; no mono/metadata voice.

## 4. Color

Measured hex-frequency from the public stylesheet (top values):

| Color | HEX | Role (measured usage) |
|---|---|---|
| White | `#fff` (×160) | Base surfaces, text on color, buttons |
| Coral | `#f96c60` / `#fd7062` / `#f6a27d` | Footer ground (+`e3` alpha gradient), blobs, manifesto section, borders |
| Turquoise | `#0dbab4` / `#0ebab4` / `#00bcb4` / `#06bcb4` | CTA sections, form borders, `green_header` headings, SVG shapes |
| Deep navy | `#011944`/`#011945` | Colectiva section ground |
| Yellow | `#f7d350` | Entrepreneurs section ground |
| Pale mint | `#dffdf9` | Hero blobs, light surfaces |
| Ink | `#212121` / `#333` / `#222` | Body text |
| Magenta | `#ed388c` | Accents (limited) |

- **Light/dark relationship**: no global dark mode; "dark" is a *saturated color section* (navy/turquoise/coral fields) between white-based sections. The palette is flat — no gradients except alpha scrims (`#ffffff59`, `#ffffff91`, `#f96c60e3`).
- Contrast between adjacent sections is created by hue, not value, which weakens reading rhythm; the coral footer with white text is the strongest value-contrast block.

## 5. Materials

Measured/derived:

- **Everything is flat**: no shadows on content surfaces, no blur, no glass. Depth comes from overlapping opaque shapes and the texture PNGs (`tramas.png` corner patterns per section).
- **Blob system** (inline CSS, measured): `border-radius` keyframe morphing — hero blob `morph 15s ease-in-out infinite alternate` through 4 border-radius states; `blob-1…blob-7` variants morph `4s ease-in-out infinite alternate`; `transition: border-radius 1s ease-out`. Shapes: 520px filled mint circle, 120px 1px-coral-bordered circles (with rotation variants), 32px coral rounded squares as label backings. One `mix-blend-mode: lighten` image treatment.
- **Clip-path shapes** (inline CSS, measured): buttons and images use polygon clip paths producing skewed parallelogram cuts (e.g. `clip-path: polygon(0% 0%, 100% 0, 100% 45px, 0% 196px)` — angled bottom edges rather than rounded corners).
- Buttons: `nv_btn` filled white/black variants; form fields white with 1px `#fa6b5f` coral border, radius 20px.
- Imagery: cartoon cutout PNGs, `filter: grayscale()` on hero area images (measured on `.image-26`) with one blended rotated instance.

## 6. Components

Measured structure:

- **Navigation**: white bar; logo left; center dropdown ("Areas" with 4 links); right links (Careers, Team, ColectivaNV, Contact, Donataria) + social icon row; hamburger below 992px with `over-right` slide-in (measured `data-animation="over-right" data-duration="400" data-easing="ease-out"`). Dropdown list is a simple white panel (`w-dropdown-list`).
- **Hero area slider**: Webflow slider (`slider-4`: 4 slides, arrows hidden, no autoplay, `data-duration="500"`, easing "ease", infinite) — each slide pairs a cutout illustration with a blob-backed category label linking to its area page.
- **Story/blog slider** (`slider-3`) and **values carousel** (`slider-2`: 5 value slides, autoplay true, `data-delay="8000"`, duration 500) — the values unit pairs two stacked images with `h3` + short paragraph.
- **Kicker + verb area list** (the "verbs" section) as described in §2 — closest thing to a modular bento row on the site.
- **Newsletter/contact forms** (native Webflow forms + an embedded legacy Mailchimp form).
- **Footer**: coral ground, 4 columns (logo+social / sitemap / contact form / address+email), SVG wave top edge, form with privacy link.
- **Project/gallery presentation**: none — the homepage has no portfolio; stories surface as a CMS slider. Category distinctions are made by *color + blob label* on area links. No image-led project grid, no status treatment.

## 7. Responsiveness

Measured from media queries:

- Webflow breakpoints: `991px`, `767px`, `479px` (down) and `1280px`, `1440px`, `1920px` (up; 25 rules at 1920).
- Columns collapse `w-col-3 → w-col-medium-6 →` stacked; `hero_nv` 100vh retained on smaller widths; several blob/hero elements get `hidden` variants at small widths (measured `hidden` classes and per-breakpoint rule counts 323/282/339).
- Mobile nav: hamburger + `over-right` menu; dropdowns flatten.
- *Observed-behavior caveat*: no device inspection; fluidity beyond breakpoint swaps unverified.

## 8. Motion (§11.2)

**Method note**: Webflow IX2 carries the entrance choreography. The IX2 *engine* was located (runtime chunk, 212 `eventTypeId` references) but the site's IX2 *data* (events/actionLists JSON) is not present in the rendered HTML or the fetched chunks — **durations and easings of IX2 entrances are unverified**. What *is* measured: the pre-animation states Webflow writes into the head CSS for 53 `data-w-id` targets, widget-native timing attributes, and all authored keyframes.

| # | Interaction | Trigger | Initial state → final state (measured) | Duration / easing | Stagger / sequence | Scroll | Interruption | Mobile | Reduced motion |
|---|---|---|---|---|---|---|---|---|---|
| N1 | Page loader | Page load | `.loader` overlay with Lottie SVG animation (`data-default-duration: 1.92`, loop) | Loop 1.92s (**observed playback unverified**; the overlay's own dismissal is IX2 — unverified) | — | — | — | — | None found |
| N2 | Hero area images entrance | Load/IX2 (unverified trigger) | `translate3d(500px,0,0) scale3d(1.4,1.4,1)` + `opacity:0` → identity (measured initial states in head CSS) | **Unverified** (IX2 data not extractable) | Per-image (`data-w-id` per slide) | No | — | Same initial states gated `@media (min-width:992px)` | None found |
| N3 | Kicker/verb entrances | IX2 (unverified) | `opacity:0` (+ for some `translate3d(500px,0,0)`) → visible | **Unverified** | — | Presumed scroll (IX2 "while scrolling into view" is typical; unverified) | — | — | None found |
| N4 | Typewriter audience line | `window.onload` loop | Text builds char-by-char, then deletes | Type delta `300 − random×100` ms; delete at half speed; full word holds `data-period: 2000` ms; 500ms pause at empty (measured JS) | — | No | Re-loop indefinitely | Same | None |
| N5 | Blob morphs | Ambient, always running | `border-radius` through 4-key morph states | Hero `morph 15s ease-in-out infinite alternate`; background blobs `4s ease-in-out infinite alternate`; hover `transition: border-radius 1s ease-out` (all measured keyframes) | Independent per blob | No | Continuous; not interruptible by design | Same | None found |
| N6 | SVG line drawing | Ambient loop | `#light-blue` stroke `dasharray:200, dashoffset:800 → 0` (`draw 4s` infinite, ease-in-out); `#red/#blue` opacity pulse `0.15→0.2→0.15` (`show 4s`); small dashes `dash 1s linear infinite` | 4s / 1s loops (measured keyframes) | — | No | Continuous | Same | None found |
| N7 | Hero area slider | User arrows (autoplay off) | Slide, `data-duration="500"`, easing "ease", infinite | 500ms (measured attribute) | — | No | Native slider | Swipe enabled | None |
| N8 | Values carousel | Autoplay | `data-delay="8000"`, duration 500, not infinite | 500ms per slide (measured) | — | No | — | — | None |
| N9 | Mobile menu | Hamburger | Over-right panel, 400ms ease-out in / ease-in out (measured attributes) | 400ms | — | No | — | ≤992px | None |
| N10 | Hero heading | IX2 (unverified) | `data-w-id="Heading"` identity transform in head CSS (reverse-engineered "already at rest" state) | Unverified | — | — | — | — | None found |

**Measured absence**: zero `prefers-reduced-motion` rules in the 251 KB stylesheet and zero in the page's inline CSS. All ambient loops (blobs, dash draws, typewriter) run unconditionally — a gap against our brief's mandatory reduced-motion path.

## Unavailable / unverified information

- Webflow IX2 event/actionList JSON (entrance durations, easings, scroll offsets) — not present in rendered HTML or fetched chunks; marked unverified throughout §8.
- Exact font-family/size of `.heading-42` and several heading classes (not captured in this pass).
- Rendered appearance of texture PNGs, blob layering, and clip-path shapes — inferred from code.
- Slider/autoplay behavior in a live browser; Lottie loader playback feel.
- Any behavior on viewports not covered by the six measured breakpoints.

## Transferable principles for Luminous Intelligence (judged against BRIEF.md)

1. **Color as structural rhythm (transfer — scaled to our discipline).** NV proves sections can be distinguished by *atmosphere change* rather than containers — exactly the §15.2 "color variation must shape the overall composition" requirement. What transfers is the *principle* (full-surface light/dark/warm shifts between chapters); what does **not** transfer is the saturation poster palette (coral/turquoise/yellow) — our established blue-violet/near-neutral palette governs (BRIEF §3).
2. **Ambient organic geometry (transfer, re-authored).** The border-radius blob morph is a cheap, GPU-friendly ambient device for the environmental world's atmosphere; our version would morph environmental elements (cloud/light shapes), not decorate content, and must include a reduced-motion still path.
3. **Purpose-driven audience addressing (transfer as concept).** The typewriter "Are you an investor/entrepreneur…?" pattern — naming the visitor's role and routing them — is a strong precedent for our Home/Contact audience framing, but ours would use the established type system, not a typing effect unless Phase 4 selects it.
4. **Category = color + shape label (transfer for Projects/Resources).** Blob-backed category labels show how a gallery marks categories without card chrome; our Projects module categories/statuses (§14.4, brief 3a) can use restrained tonal chips rather than coral blobs.
5. **Full-bleed closing color surface (transfer).** The coral footer as a single saturated concluding field parallels our dark Contact chapter — a complete tonal shift for the finale.
6. **Not transferable**: the cartoon cutout collage language, all-over texture PNGs, Oswald/Lato/Quicksand type, no-reduced-motion posture, clip-path skewed buttons, the high script/pixel payload, and entrance animations without stated durations (our motion must be specified and interruptible per §17 Phase 4).
