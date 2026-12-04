# Phase 2 — Wave 1 Extraction Summary

| Field | Value |
|---|---|
| **Phase** | 2 — Design Reference Extraction (MASTER-DIRECTIVE §17 Phase 2 / §10–11) |
| **Wave** | 1 of 2 (economical extraction; comparative synthesis and stronger visual reasoning occur in Wave 2) |
| **Date** | 2026-12-03 |
| **Agent** | Design Planner subagent (extraction duty), `opencode-go/glm-5.3-flash` |
| **Write scope** | `docs/design/phase-2-research/` only. No production files, DESIGN.md, tests, or `.opencode/` configuration touched. |
| **Compared against** | docs/design/phase-1-brief/BRIEF.md (approved identity baseline: Luminous Intelligence / Atmospheric Bento) |

## Deliverables

| File | Status |
|---|---|
| `references/dcvc.md` | **Extracted** — HTML + full public stylesheet parsed |
| `references/chemistry.md` | **Extracted** — HTML + design-token/utility CSS layers parsed (utility body partially truncated) |
| `references/stripe.md` | **Partially extracted** — HTML structure + GradientDeck supplementary spec; compiled CSS bundles and live WebGL wave unverified |
| `references/circle.md` | **Extracted** — HTML + design-token `:root` and component CSS parsed (minified CSS truncated before page-specific rules) |

## Key findings per reference (for Wave 2 synthesis)

- **DCVC** — rule-led composition, fluid clamp type/spacing scales, three-voice typography (display sans / serif body / mono metadata), one activation-only accent color, evidence-annotated cards without chrome, exposed ambient-video pause controls, measured reduced-motion override. Closest to "proximity before containers."
- **Chemistry** — strongest Atmospheric Bento precedent: visible 12-column hairline board behind a hand-placed asymmetric square-tile mosaic with per-breakpoint cell re-composition; masked sweep-in entrances with staggered cascades; lime highlight-bloom emphasis; `@property`-driven hover bloom; measured `data-traversal` reduced-motion kill-switch. Single-hue violet-ink identity does **not** transfer.
- **Stripe** — "environment moves, interface stays calm": pre-rendered per-breakpoint atmospheric fallbacks with a static fallback path (measured), whisper-weight display with tight tracking, quiet-monument metrics, tint-band depth without shadows, paired CTAs. Layered hero title pattern (background/foreground duplicated `<h1>`) measured in DOM. Compiled CSS + live wave behavior unverified.
- **Circle.com (fintech)** — coded bento span hierarchy (`:nth-child(1)/(4) span 2`), 10-step neutral ink scale + single violet action color, 8px/20px radius system, 96px section rhythm, 80–100px translateY entrances, gradient progress bullets, **measured prefers-reduced-motion marquee alternative** (static wrapped layout). Card-first density does **not** transfer.

## Cross-wave notes

1. **GradientDeck** used only for Stripe, clearly labeled per-value in `stripe.md`; the Circle.so spec was **not fetched** — Circle.com extraction is fully custom, as required.
2. **Common measured patterns** worth synthesis in Wave 2: (a) every reference separates an *evidence/metadata voice* (mono or small caps) from display and body — matches our Inter/Plex/Jakarta three-voice system; (b) entrance motion is consistently translate+opacity or mask-sweep with 35–90ms stagger; (c) all four reduce or disable motion under `prefers-reduced-motion`; (d) depth is achieved via tint/rules/imagery rather than shadows in three of four references.
3. **Nothing in these extractions overrides** the established palette, typefaces, navigation blue, brand mark, light/dark chapter rhythm, or professional content. Each file ends with a "should transfer / should not transfer" judgment against the approved brief.

## Tool limitations encountered

- **No browser rendering / screenshots**: shell execution was denied in this session, so Playwright capture, computed-style inspection, and motion recording were unavailable. All visual claims are labeled as measured (code), observed-behavior (marked), or interpretation. §11.4's annotated screenshots and motion filmstrips could not be produced in Wave 1 — Wave 2 (or a session with shell access) should capture them.
- **CSS truncation**: minified/compiled stylesheets truncated mid-file in fetch previews; full outputs are retained in session tool-output storage. Stripe's multiple compiled bundles were not fetched individually (covered by GradientDeck + DOM).
- **Motion**: all §8 sections record authored CSS/JS values; actual playback, easing feel, and performance were unverifiable. Stripe's animated wave is documented as unverified with its static fallback measured.

## For the Wave 2 agent

- Read the four `references/*.md` files; each contains measured values with source labels — reuse them rather than re-fetching (tool-output copies exist for DCVC, Chemistry, Circle CSS and all HTML).
- Open items needing browser verification (best done with Playwright if shell access exists): Stripe live wave + compiled-CSS values; Chemistry hero film blending and reveal-trigger thresholds; Circle Webflow IX durations; DCVC menu stagger feel; all four at mobile widths; screenshots for annotation.
- Wave 2 should then perform the §11.3 comparative synthesis (eight principles + bento suitability) and produce the comparative design matrix and transferable-principles synthesis for the Phase 2 approval boundary.
