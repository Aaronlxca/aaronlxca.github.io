# Phase 5 — Typography and color studies

**Boundary #6 closed · The owner approved [refined Study B](REFINEMENTS.md).** This specification preserves the original A/B comparison and defines the type/color system inherited by the refinement. Open the [original board as A](studies.html?study=a#home) or [as B](studies.html?study=b#home); its toolbar switches styling without changing the chapter fragment. See the refinement addendum for the updated Home portrait, About controls, Experience views, desktop cascade, and verification.

## Visual authority and what the board preserves

The original `489b79d` screenshots were viewed before styling: [desktop Home](original/desktop-home.jpg), [About](original/desktop-about.jpg), [Experience](original/desktop-experience.jpg), [Projects](original/desktop-projects.jpg), [Resources](original/desktop-resources.jpg), [Contact](original/desktop-contact.jpg), and [mobile Home](original/mobile-home.jpg). In the original, strong open display sits on an ink-navy foreground; the cyan impact phrase and one lime action punctuate the blue-hour Home. About is warm and the watershed has a mineral-green undertone. Experience is light with a cooler evidence register. Projects deepens from navy toward violet; Resources restores light with a green cast; Contact brings back a quiet dark foreground under the horizon. The composition preserves that alternation rather than borrowing the earlier navy/forest audit values from `DESIGN.md`.

Other inputs: [Directive §15 and Phase 5](../../orchestration/MASTER-DIRECTIVE.md#phase-5--typography-and-color), [owner decision register](../../orchestration/DECISIONS.md#phase-4-approval-and-phase-5-authorization-2026-12-05), [approved brief](../phase-1-brief/BRIEF.md), [approved Phase 3 consolidation](../phase-3-wireframes/CONSOLIDATED.md), [Phase 4 storyboard](../phase-4-motion/STORYBOARD.md), [PRODUCT.md](../../../PRODUCT.md), [DESIGN.md](../../../DESIGN.md), and the pinned Impeccable typeset, colorize and craft-floor references. The approved geometry, responsive stacking, fragments, controls, content, attributions, and chapter structure are unchanged. `studies.html` is the orchestrator’s prepared copy of the approved board, not a new layout. Type may reflow. The study versions are static; they neither implement nor change the approved motion intent.

**Original accent recovered:** Inline hooks in the study copy restore Cyan to “environmental impact.” and “conversation.” No words or manual line breaks were added. The Home introduction returns to Warm White so that the phrase and the single lime action carry the emphasis. The shared Phase 3 wireframe remains unchanged.

## A/B chapter map

| Chapter / approved reading order | A — Original Luminous rhythm | B — Atmospheric variation |
|---|---|---|
| **01 Home:** claim → identity → lead/action pair → annotated rail → headwaters | **Midnight `#0F1728`**. Warm White open claim with a Cyan impact phrase and one lime action. The right annotation rail stays quiet. | **Indigo `#171E3A`** on the entire chapter, an earlier hint of blue hour. The headwaters reservation runs from deeper blue to cooled violet; the reading ground is wholly flat so the claim and CTA still lead. |
| **02 About:** opening biography → methodology → continuation through watershed | **Warm White `#F7F4EF`**. Ink title and prose; method selection is an analytical accent, not a second hero. Mineral undertone is bounded by the corridor. | **Ivory `#F1E9DE`**, a noticeably warmer unboxed reading ground. The watershed corridor shifts from limestone warmth to softened sage. |
| **03 Experience:** chapter title/résumé → roles → verified contribution → role-specific evidence | **Violet Paper `#F0EEF3`**, light, near-neutral. Ink chronologies and open role copy, with individual muted cobalt/violet/ink numerals. | **Lilac `#E6E7F2`** across the reading ground, appreciably cooler than About. Same numeric and qualitative hierarchy; stronger mineral blue-lilac foundations strip, not a tinted dashboard. |
| **04 Projects:** title/intro → demo and curation → featured/supporting/standard slots → secondary index | **Twilight `#111B31`**, a close navy neighbor of Home. White open title and project names; gray-blue labels hold status and attribution. | **Night Violet `#282147`** whole chapter — the most noticeable chromatic change. Renewables openings carry richer blue-violet; open text, disclosures and factual labels keep identical priority. |
| **05 Resources:** title/intent → filters/transport → variable-width entries | **Mist Paper `#EDF1EA`**, pale green-neutral return to light. Native controls and underlined reference links retain hierarchy; the planned entry remains a dashed non-link. | **Forest Mist `#DDE6DE`** across the entire chapter, a cooler/greener reading surface than About’s ivory and distinct from Experience lilac. Filters, links and planned reading order unchanged. |
| **06 Contact:** uninterrupted skyline reservation → invitation/actions → footer | **Midnight `#0F1728`** returns under the scene; the invitation and independently ruled links are open and quiet. | **Blue Night `#111C2D`** closes the sequence; a separate lighter violet horizon reservation signals the endpoint without bleeding into the link or reading zone. |

Both use the same **dark / light / light / dark / light / dark** reading rhythm. A stays close to the original in the foreground; B tests changing the undertone of the whole field while retaining readable polarity and the same foreground hierarchy. Neither treats the corridor bands as finished scene compositions.

## Typography roles (same for both)

The two existing variable sans fonts load from `../../../fonts/`; IBM Plex Mono 400 Latin loads from `fonts/` with its supplied OFL. Only upright text is specified. `font-display: swap` leaves text visible while fonts load; the sans stacks fall back to system UI and the analytical stack to system mono. Jakarta uses 750/800 within its available 200–800 range; Inter uses 400, 500, 550, 625, 650 and 750 within 100–900. Mono uses only the supplied 400; emphasis in counts comes from size, position and role rather than synthesized bold.

| Role | Size / weight and leading | Measure and responsive intent |
|---|---|---|
| Home claim | Jakarta 800; `clamp(1.95rem, 5.05vw, 4.45rem)`, `1.02`, tracking `-.04em` | Up to `11.4em`, never wider than the approved reading column. About 71px at 1440 and 32px at 390 with a 16px root. Strong, tight open type, wrapping by available measure. |
| Chapter display | Jakarta 800; `clamp(1.875rem, 3.95vw, 3.6rem)`, `1.07`, tracking `-.04em` | Up to `12em`; about 57px at 1440 and 30px at 390. Balance is progressive; no manual breaks or cross-chapter geometry changes. |
| Subhead / detail | Jakarta 750; `clamp(1.25rem, 1.9vw, 1.75rem)` / `1.16`; `clamp(1.025rem, 1.45vw, 1.25rem)` / `1.25` | Subhead for project/resource/role or methodology title; detail for verified highlights, outcomes and methodology state titles. Available wireframe column still constrains measure. |
| Introduction and reading | Inter 400; intro `clamp(1rem, 1.3vw, 1.175rem)` / `1.62` light or `1.65` dark; ordinary body `1rem` / `1.6` light or `1.65` dark | `64ch` maximum for intros, `60ch` in Home, and up to `68ch` for prose/role lists; Projects text remains bounded by its existing `65ch` cap and slot widths. These are CSS measures, not counts of characters in the rendered lines. The Home identity is separate Inter `1.05–1.375rem` / `1.35`. |
| UI and supporting text | Inter `0.9375rem` on main controls/nav links; controls 625, select 500, nav 550/current 750; notes and count captions `0.875rem` / `1.55` | Long labels may wrap. Keep the inherited 44px minimum on actions/buttons/select/summary and native control affordances. Notes remain distinct from evidence labels. Wordmark: Jakarta 800 at `1.125rem`. |
| Evidence and annotations | IBM Plex Mono 400: `0.8125rem` / `1.5` on chapter/position/category/date and placeholder annotations; counts `clamp(1.625rem, 3.9vw, 3.1rem)` / `1` with tabular figures | Project status uses Inter 650 at the same size so it stands apart from the surrounding mono label without needing a badge or color change. Status and role dates stay mixed case. Counts use body-size Inter captions directly beneath. The reserved-slot title can use Inter `0.875rem` 650 above the mono copy. |

At mobile widths, the existing board switches from compact paired columns to normal stacked reading below `42rem`, while the desktop chapter presentation stays at its existing `64rem` threshold. Do not preserve desktop lines by shrinking mobile body copy or imposing a fixed height. At 320px and zoom, confirm long career/status labels can wrap and that the resource track, not the page, owns horizontal scrolling. Lower placements from taller, naturally wrapped copy are typographic reflow, not new region boundaries.

## Color roles and contrast pairs to verify

Primary anchors are **Midnight `#0F1728`, Warm White `#F7F4EF`, Navigation Blue `#10264F`, Cobalt `#2F5BFF`, Violet `#6E59D9`, Cyan `#53C7E8`, Lime `#B7E36A`, Sage `#89A88D`, Mist `#DDE6DE`, optional Apricot `#EAB39B`**. Full-strength Cobalt is reserved for light-state marks, Cyan for dark emphasis and cues, Lime for the filled Home action. Warm White/Midnight carry headings, not saturated text. Violet and Sage inform the derived atmosphere, not small foreground text. Apricot is available but not deployed here.

| Pair / scope | Foreground, state, or boundary | Background / adjacent grounds |
|---|---|---|
| Light reading; headings, links and body | Midnight `#0F1728`; copy `#263449`; notes/status `#49566A`; hovered links and first evidence numeral `#2846A4`; second numeral `#534592`; last numeral Midnight | All six light-ground assignments in the chapter map, including the most chromatic B readings |
| Dark reading; headings, links and body | Warm White `#F7F4EF`; copy `#E2E8F1`; notes `#B9CADC`; Home and Contact display phrases and dark hover accents Cyan `#53C7E8` | All dark-ground assignments in the chapter map; especially B Projects on Night Violet |
| Persistent header and mobile panel | Warm White links and labels; notes/annotation `#D1DDEE`; cyan brand dot, active underline plus heavier type, and progress fill; control edge `#9AAECC` | Navigation Blue; pressed pause interior `#273D64`; progress track `#4D627E` |
| Primary actions | Home: Midnight on Lime, `#C9EA8C` hover. About Next: Warm White on Navigation Blue, `#253E75` hover. Underline on primary link and drawn boundary; About Previous remains visibly outlined | Compare text on each fill and boundary against the surrounding chapter ground. Focus uses the *outer* contrast pair; it is not inferred from the fill |
| Secondary controls and disclosure | Chapter `--ink` on `--paper`; native select arrow, disclosure marker and radios stay enabled. Boundary `--study-edge`: light `#637286`, dark `#8799B3`. Open role title underlined; project/index/settings summaries underlined with native markers | Same chapter ground; `--ink` on `--study-selected` for pressed controls (`#DCE4FC` light, `#273D64` navigation). Chronology selection also retains the existing title underline. Project/Resource text links remain underlined |
| End states and inactive reserves | Disabled `--quiet` on `--study-reserve` plus dashed `--study-edge`; no reduced-opacity text. Planned and synthetic items stay drawn as dashed, labeled non-links; no CTA appearance | Light reserves `#EBE7E0`, `#E4E2EC`, `#E0E8E0`, `#E9E2D6`, `#DBDEEB`, `#D1DDD3`; dark reserves `#1C263A`, `#252E4D`, `#342C55` as scoped in CSS |
| Focus, rail and selection | `2px` external outline, `3px` offset: Cobalt on light, Cyan on dark/header. Rail dots `#49566A` light, `#B9CADC` dark (slate `#707B90` fallback if chapter-aware styling is unsupported); current dot fills and gains a ring. Text selection is Midnight on `#DCE4FC` light or Cyan dark | Measure the visible ring against its neighboring ground, including selectors, anchor targets, carousel track, and toolbar. No state relies on the background color change alone |
| Environmental labels | `#40546B` in light fields and `#DBE6F3` in dark fields | Compare actual local composite behind letters. No foreground prose, calls to action, or images are laid on these gradients |

Light decorative rules are `#AAB3B8`, dark rules `#46556E`; neither serves as the sole indicator of a control or state. The About diagram remains the existing structural sketch. Its node/direction strokes use `#2846A4`, its secondary connections `#49566A`, on that chapter’s opaque reserve. The system high-contrast path removes decorative gradients and uses system focus/highlight colors, without overriding native control rendering.

**Corridor endpoints, start → end:** These are provisional, opaque color fields inside `.env` only (same `108deg` direction), not textures, atmosphere over content, or art references ready for reuse.

| Region | A | B |
|---|---|---|
| Headwaters | `#14213D` → `#293359` | `#203461` → `#413983` |
| Watershed | `#E9EBE2` → Mist `#DDE6DE` | `#E6DECF` → `#CDDCCD` |
| Foundations | `#E4E4F3` → `#DEE7E9` | `#D9D9EF` → `#D8E6ED` |
| Renewables (includes gallery corridor) | `#192848` → `#2C345B` | `#293363` → `#493C79` |
| Networks | Mist `#DDE6DE` → `#DFEBE8` | `#CBDDCD` → `#D9E9E8` |
| Skyline | `#141E36` → `#292C4D` | `#18254A` → `#3E355F` |

See the [rendered review and contrast assessment](REVIEW.md) for measured pairs, limits, and independent visual findings. Verified contrast here applies to the provisional study grounds. Reassess text, controls and focus against final artwork and materials.

## Recommendation and handoff

The composition specialist initially favored **A** for its quieter, closer reproduction of the original reading grounds. The independent visual comparison recommended **B**, now approved in its refined form: its blue-hour Home, lilac Experience, violet Projects and mist-green Resources give the six chapters clearer identities without changing the original polarity or making copy harder to read. A remains historical comparison evidence, especially where actual artwork begins to feel uniformly tinted.

After approval, **Phase 6** can decide final atmospheric brightness and local readability treatments against actual stills; how the landscape, Hybrid About and Contact horizon resolve across six stages; art, lighting, photographic/illustrative direction and material treatments; and which representative rendering method delivers fidelity, accessibility, performance and a static fallback. Do not treat the placeholder fills/dashes as final materials or the reserved portrait, role artifacts, project media, resource figures or skyline as approved assets. Compare restrained foreground treatment with selective coordinated unfolding before committing production motion. The final dedicated owner content review remains separate: verify descriptions, highlights and outcomes against sources, methodology support, project descriptions/statuses, and resource information; clear or remove placeholders, never infer a portrait, public email, or publication approval.

**Stop here at boundary #6.** No production files, final artwork, material studies, animation, renderer selection, or commits are part of this delivery.
