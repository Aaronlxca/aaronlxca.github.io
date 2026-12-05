# Phase 3 — Low-Fidelity Wireframes

| Field | Value |
|---|---|
| **Phase** | 3 — Low-Fidelity Wireframes (MASTER-DIRECTIVE §17 Phase 3; Impeccable `new-work` established-world refinement path + `layout` workflow) |
| **Wave** | A + B delivered — Wave A: Home · About · Experience (2026-12-05); Wave B: Projects · Resources · Contact (2026-12-05, same authorization) |
| **Created** | 2026-12-05 |
| **Approval status** | **DRAFT — pending owner approval** (approval boundary #4, §18) |
| **Sources** | Phase 2 [SYNTHESIS.md](../phase-2-research/SYNTHESIS.md) (approved — chapter recommendations, gallery guidance, motion observations); [BRIEF.md](../phase-1-brief/BRIEF.md) (approved identity baseline, chapter intents, real content ranges, §13.3 bento-intensity spectrum); current `index.html` (exact copy, re-read from disk 2026-12-05); original artistic authority commit `489b79d` (retained Phase 1 context) |
| **Artifact** | [wireframes-a.html](wireframes-a.html) — self-contained grayscale boards, owner-openable in any browser |
| **Write scope** | `docs/design/` only; no production files, DESIGN.md, tests, or `.opencode/` touched |

---

## 1. Wireframe conventions

- **Grayscale only** — neutral grays, system fonts, inline CSS, zero external assets. The established visual world (palette, typefaces, materials, artwork) is deliberately absent: these boards resolve content distribution, reading order, grouping, alignment, proportions, and environmental corridors only.
- **Scales** — desktop boards are 1440px wide rendered at 60%; mobile boards are 390px wide rendered at 80%. A dashed line marks the first-viewport fold (900px) on boards taller than one viewport — matching the incumbent behavior where a chapter may scroll internally within the desktop cascade.
- **Placeholder vocabulary** — light-gray dotted fields = **environment corridor** (reserved visibility for the evolving valley; artwork is Phase 6); dotted outlines = **image/media regions**; dashed outlines = **reserved portrait** (honest placeholder until the owner supplies an asset); 1px hairlines and the "rule + end-tick" device = grouping devices (per Phase 2 T2); dotted outlines on regions = **contained modules**; solid dark pills = primary actions; mono uppercase labels everywhere = the IBM Plex Mono annotation voice (Phase 2 T1).
- **Real content only** — all copy is the exact approved text from `index.html`, shortened only on mobile boards where the full text already appears on the paired desktop board (marked with "…"). No invented facts anywhere; the 65 / 35 / 25 funnel keeps its exact wording and its "venture-evaluation workflow — not investment results" annotation.
- **What is deliberately excluded** — final colors, decorative textures, environmental artwork, shadows beyond hairlines, production animation, and any typographic styling beyond proportional grayscale hierarchy.
- **Workflow note** — per the Impeccable new-work reference, a whole-surface structural exploration inside an established world keeps the visual system fixed and deals structures only; the alternatives below are the HTML-sketch equivalents. The interactive methodology selector (radios) and chapter-footers are structural retentions from the incumbent, shown statically.

## 2. Navigation structure (shared across chapters)

**Proposal (Nav N1/N2 in wireframes-a.html):**

- **Desktop:** one persistent solid band (the Navigation Blue `#10264F` slot — gray in wireframe) across all chapters and the résumé: wordmark + brand mark left; six chapter links with a current-state underline; **Pause scene** control and **Résumé** action right. A six-dot **chapter rail** at the left viewport edge (current filled, labels on hover/focus) and the per-chapter **Next** links in each chapter footer complete three wayfinding layers: header links, rail, footer Next.
- **Mobile:** the band holds wordmark + **Menu**; the menu opens a full-height overlay panel — chapters as hairline-ruled rows with mono chapter numbers, Résumé and Pause scene at the bottom, Escape-closes behavior retained. The six-segment **progress bar** stays fixed at the bottom edge.

**Rationale:** every §15.4 requirement is preserved — existing brand identity, clear chapter navigation, résumé access, accessible mobile navigation, scene-pause functionality. The changes are refinements only: the menu becomes a full overlay panel instead of the incumbent's dropdown bar (better tap targets and a calmer close state), the current-chapter underline becomes the single desktop state marker, and the mobile menu gains the Pause control it previously lacked. The chapter rail's *retention* is an open decision (see §6): the header links and footer Next links already provide two layers, so the rail is either kept as a positional aid during cascade transitions or retired for cleanliness.

## 3. Wave A — per-alternative descriptions

### 3.1 Home — bento influence: restrained

| Alt | Structural thesis | Reading order & grouping | Open vs contained | Environmental corridor | Responsive logic (mobile) |
|---|---|---|---|---|---|
| **A** | **Open stage, left-anchored reading** — incumbent recovery; everything open over the environment | Identity → statement → lead → actions → disciplines, one left column; portrait inside the corridor; footer rule closes | 100% open; zero containers; grouping by alignment + one bottom rule | Entire stage behind and right of the reading column (headwaters) | Reading stacks at top; portrait drops to a small reserved block below the actions; corridor becomes the stage behind text |
| **B** | **Bottom-anchored statement** — anti-centered hero (Chemistry precedent): the world is seen first, the claim pinned second | Corridor + portrait first (upper two-thirds) → identity → statement → lead → actions pinned to a bottom rule; disciplines as an annotated tick column beside the actions | 100% open; the bottom band is a rule, not a panel | Upper two-thirds of the viewport | Corridor becomes an upper band (~45%); the statement block stacks below it; portrait inside the band |
| **C** | **Reading column + annotated rail** — structure from a single vertical hairline; two registers (claim vs metadata) | Left: identity → statement → lead → actions. Right rail: portrait → disciplines → chapter mark, as rule-tick entries | Reading fully open; rail entries are transparent annotations — rules, not boxes | Flows behind the entire rail; visible in the central gap and lower-left | Rail collapses to a metadata strip (disciplines tick + portrait block) inside the stacked flow |

### 3.2 About — bento influence: moderate

| Alt | Structural thesis | Reading order & grouping | Open vs contained | Environmental corridor | Responsive logic (mobile) |
|---|---|---|---|---|---|
| **A** | **Editorial split, rules only** — DCVC-style two regions divided by one hairline | Left region: heading → opening biography → rule → continuation paragraphs (full text). Right region: methodology (tick header → selector chips → terrain figure → three hairline step rows) | Everything open; methodology grouped by annotated rules; zero containers | Outer right edge, full height (watershed traces) | Single flow: heading → opening → corridor band → methodology (chips, figure, stacked steps) → continuation paragraphs |
| **B** | **Interleaved narrative stream** — methodology as the chapter's middle movement, full-width | Heading + opening → full-width methodology band (tick header + selector; terrain figure left, three steps as hairline-separated columns) → continuation split across a central corridor | All open; the band is rhythm, not containment | Central vertical strip between the two continuation columns; the band's figure region is the only media slot | Linear stacking: heading → opening → band (figure then stacked steps) → corridor band → continuation paragraphs |
| **C** | **Bento field** — the contained end of "moderate": methodology as a dotted mosaic beside open text | Top-left: heading + opening (open). Right: methodology mosaic (tall figure region + three step regions). Below: continuation as two open columns split by a corridor | Biography fully open; methodology regions contained (dotted); both share one alignment grid | Central split between continuation columns | Heading → opening → mosaic (figure tile, then step tiles in a 2+1 arrangement) → corridor band → continuation |

**Retained in all three:** the incumbent's interactive three-step selector (Break it down / Connect / Take action) and its legend — placement changes, behavior does not.

### 3.3 Experience — bento influence: strong

| Alt | Structural thesis | Reading order & grouping | Open vs contained | Environmental corridor | Responsive logic (mobile) |
|---|---|---|---|---|---|
| **A** | **Chronology spine + monument region** — quiet-monument evidence (Phase 2 T7a) | Left: heading → lead → résumé action → four hairline chronology rows (mono dates). Right: tick annotation → three large open numerals 65 / 35 / 25 over the corridor | Everything open; the numerals are monument figures, not stat-cards | Right column, full height (foundations, pathways, bridges); numerals stand directly over it | Heading → lead → action → horizontal monument strip (three figures) → corridor band → single-column chronology |
| **B** | **Funnel band + asymmetric role grid** — the counts read left→right as one annotated band; strongest bento | Heading + lead with right-aligned résumé action → tick-annotated funnel band (65 — 35 — 25) → full-width corridor band → role grid 7/5 then 5/7 with hairline column rules | Open rows in a coded asymmetric grid (Phase 2 T3); spans vary by role weight | Full-width horizontal band between evidence and history — a deliberate pause between proof and story | Heading → lead → action → compact three-figure strip → corridor band → stacked roles |
| **C** | **Evidence integrated in the chronology** — data in context (Phase 2 T7b, Alethia-derived) | Heading + lead → one open chronology; the SVX PM row expands to carry its evidence inline — a tick-annotated row of three medium numerals beside the role text | Everything open along a single rule; the evidence row is nested, not boxed | Outer right edge, full height | Heading → lead → action → corridor band → stacked roles; the SVX row's nested evidence stacks under its description |

**Preserved in all three:** exact role names, dates, and one-sentence descriptions from `index.html`; the funnel's exact labels ("ventures entered the evaluation workflow / received deeper assessments / vetted ventures published") and its honesty annotation.

## 4. Wave B — Projects · Resources · Contact

Artifacts: [wireframes-b.html](wireframes-b.html), same conventions as Wave A. Bento intensity per §13.3: Projects strongest, Resources strong, Contact restrained.

### 4.1 Projects — bento influence: strongest

All three alternatives implement the Phase 1 amendment (forward-looking platform; no permanent flagship) and the Phase 2 slot-based gallery guidance (SYNTHESIS.md §4): only the three real projects carry content — Sustainable Investments Navigator (Professional project · Completed), Carbon-market research in Mexico (Research contribution · Completed), Utility-scale solar investment analysis (Theoretical portfolio exercise · In progress) — while future work appears solely as dashed reserved slots labeled with the owner's scope examples ("e.g., Onalli · financial model · web application · analytical tool · research · THE BRIEF"), never as published work. Every alternative provides: featured-span slots, standard slots, category/status distinction in the mono voice, a curated-selection note with a **"View all work ↗"** secondary-experience access point (top of the gallery or as a closing access row — placement varies by alternative), and environmental corridor integration.

| Alt | Structural thesis | Reading order & grouping | Open vs contained | Environmental corridor | Responsive logic (mobile) |
|---|---|---|---|---|---|
| **A** | **Slot rhythm field** — Microdose-led: slots hold the rhythm, cards bring the content; adding a project changes content, never composition | Open heading + lead → curated-selection tick (top right) → feature row (Navigator slot 8 + offset supporting carbon slot 4) → standard row (solar slot + dashed future slot) → validation note tick → footer | Image regions as dotted media slots; copy fully open; future slot dashed within the same rhythm | Header band + a full-height strip along the gallery's left/inner edge; valley visible through the slot gaps | Single column: heading → curated tick → each slot stacked with its image region → dashed future slot → note; corridor as a band between feature and supporting work |
| **B** | **Coded span grid** — Circle-led: one 12-column grid with explicit span rules (featured 8 / supporting 4 / standard 5+7 / future 4s); featured rotation is a data change, not a redesign | Heading + lead with a "View all work" action right → grid rows by span → "All work" access cell closes the grid → note tick | Image regions inside grid cells; a right corridor column is held out of the grid entirely | Right column reserved outside the grid for the full chapter height | Spans stack: featured image slot, then supporting, then standard, then dashed future slot; access cell full-width; corridor band before the access cell |
| **C** | **Editorial evidence ledger** — DCVC-led: each project as an asymmetric 3/9 row (mono category/status column left; image + text right, image position alternating); future work as dashed ruled rows; the contained minimum of "strongest" | Open heading + lead → curated tick (top right) → ruled rows: Navigator (featured, largest image) → carbon (image right) → solar (image left) → dashed future row → "All work" access row → note tick | No tiles at all; hierarchy by row height and image scale; every row hairline-ruled | Outer right edge strip, full height | Ruled rows stack with image regions beneath each title; dashed future row; access cell; corridor band above the access cell |

### 4.2 Resources — bento influence: strong

Real content only: the two external references (Global Solar Atlas — Public data · Third party; IRENA publications — Research · Third party) and the planned original material ("Models, notes & guides — Original material · Planned — Not yet published"), which is dashed and non-interactive in every alternative. Analytical/environmental imagery appears as dotted reserved regions only.

| Alt | Structural thesis | Reading order & grouping | Open vs contained | Environmental corridor | Responsive logic (mobile) |
|---|---|---|---|---|---|
| **A** | **Mixed-span shelf** — importance by span, honesty by treatment: Solar Atlas tile wide, IRENA tile compact, planned material spans widest but dashed and inert | Open heading + lead → external tiles (span 7 + 5) → dashed planned band → footer | Two contained tiles (with imagery regions) + one dashed planned band | Header band behind the open heading; footer-adjacent space | Tiles stack; planned band full-width dashed; corridor band before footer |
| **B** | **Hairline index rows** — the calm register: each reference as a ruled row (label left, title + description center, destination right); planned material as a dashed inert row | Open heading + lead → "External references" tick → two ruled rows → "Original material · Planned" tick → dashed row | Nothing contained; rows only; small imagery thumbs per row | Full-stage light corridor behind open rows (lowest density) | Rows stack; dashed planned row; corridor band before footer |
| **C** | **External / original split** — two collections divided spatially: external references left, planned original material right as one tall dashed region with a reserved imagery area | Open heading + lead → left: "External references" tick + two imagery tiles → right: "Original material · Planned" tick + tall dashed region → footer | External tiles contained; planned region dashed; the divide is a corridor, not a rule | A vertical corridor strip as the literal divide between the two collections; outer right edge strip | Stacked: heading → external tiles → corridor band → dashed planned region |

### 4.3 Contact — bento influence: restrained

Real content only: the closing heading, the lead, the disciplines line, "Find me online" with its paragraph (including the forthcoming-email sentence exactly as worded), the three individual actions (LinkedIn · GitHub · Full résumé), and the copyright footer. No email address, phone, or form anywhere.

| Alt | Structural thesis | Reading order & grouping | Open vs contained | Environmental corridor | Responsive logic (mobile) |
|---|---|---|---|---|---|
| **A** | **Open invitation over the city** — zero containment; the world has the last word | Heading → lead → disciplines tick (open, upper left) → closing rule with "Find me online" tick and three hairline-separated action entries → email sentence as open text → footer | 100% open; actions are ruled entries, not buttons-in-a-panel | Full stage; the solarpunk city owns the composition | Heading → lead → tick; the closing rule becomes stacked ruled entries |
| **B** | **Closing band under the skyline** — the structural sibling of Home B: city upper two-thirds, the close pinned to a bottom rule (invitation left, "Find me online" right) | Corridor first → bottom band: heading + lead + disciplines left; "Find me online" block with a three-entry rule row right | Band is a rule, not a panel; entries ruled | Upper two-thirds pure corridor — the largest city view of the three | Corridor band upper; the closing band stacks invitation then entries |
| **C** | **Invitation left, connect rail right** — the closing sibling of Home C: one hairline divides the open invitation from an annotated action rail | Heading → lead → disciplines tick (left column); rail right: "Find me online" tick → paragraph → three ruled action rows → email sentence | Fully open; the rail is rules, not boxes | Full stage behind both registers; visible through the rail and the central gap | Invitation stacks, then the rail stacks beneath as ruled entries |

## 5. How these alternatives apply the Phase 2 synthesis

- **Rules and proximity before containers** (T2): every alternative's grouping device is a hairline or annotated tick rule; contained regions exist only in About C's mosaic and nowhere in Home.
- **Coded module hierarchy** (T3): Experience B's 7/5–5/7 role grid; About C's shared alignment grid.
- **Open typography regions** (brief §13.1): every heading, lead, and biography paragraph sits on the ground directly; no board places a heading inside a box.
- **Environmental corridors as deliberate negative space**: every alternative names where the valley stays visible — full stage (Home A/B/C variants), outer edges (About A, Experience A/C), central splits (About B/C), full-width pauses (Experience B).
- **Quiet-monument / data-in-context evidence** (T7): Experience A vs C are the two Phase 2-sanctioned treatments; B renders the funnel as a left-to-right reading.
- **Reduced-motion-safe structure**: all boards are static-first; no alternative depends on animation for grouping or comprehension.

## 6. Open decisions for the owner

1. **Home statement placement** — left-anchored (A, incumbent recovery), bottom-anchored (B, world-first impression), or column+rail (C). This choice also sets Home's entrance choreography in Phase 4.
2. **Reserved portrait treatment** — inside the environmental corridor (A/B) vs an annotated rail block (C). (Still pending from Phase 1: whether the owner will supply an approved photograph; until then all three preserve the honest placeholder.)
3. **About methodology placement** — side region (A), full-width middle band (B), or contained mosaic (C). Selector interaction retained in all.
4. **Experience evidence architecture** — monument region (A), funnel band + role grid (B), or evidence-in-context (C). This is the chapter's defining choice.
5. **Desktop chapter rail** — retain (positional aid during cascade transitions) or retire (header links + footer Next may suffice).
6. **Mobile menu form** — full-height overlay panel as proposed, or the incumbent's dropdown bar retained.
7. **Internal chapter scrolling** — About and Experience exceed one viewport in every alternative (fold lines marked); confirm this is acceptable inside the desktop cascade, or instruct which content to tighten.

**Wave B additions:**

8. **Projects gallery architecture** — slot rhythm field (A), coded span grid (B), or editorial evidence ledger (C). This is the chapter's defining choice and sets the gallery's growth mechanism.
9. **Featured-slot policy** — which real project leads the curated initial view today (the Navigator is the only completed flagship-scale item but is no longer the permanent flagship), and what the documented curation rule is for rotating the featured slot as future work lands.
10. **Secondary-experience form** — what "View all work" opens: a filtered gallery view, an archive region, or a separate route. (The access point itself is present in every alternative; only its destination is undecided.)
11. **Resources register** — mixed-span shelf (A), hairline index rows (B), or the external/original spatial split (C).
12. **Contact placement** — open invitation over the city (A), closing band under the skyline (B), or invitation + connect rail (C). Pairs naturally with the Home choice: A↔Home A, B↔Home B, C↔Home C.

## 7. Comparative guidance (recommendation, not selection — the owner selects at boundary #4)

Which alternatives the synthesis evidence favors per chapter, and why. A recommendation from the Phase 2 findings and the brief's own priorities; the owner's selection governs.

- **Home — favor A.** The brief's first settled item is recovering the original identity, and A is that recovery: the original's own left-anchored open reading over the headwaters. B is the legitimate bold alternative if the owner wants a world-first impression (Chemistry's anti-centered hero is a measured precedent), but it reverses the incumbent's reading order. C is the riskiest: a rail risks over-structuring a chapter the §13.3 spectrum calls *restrained*.
- **About — favor B, with A the conservative fallback.** B matches the brief's §14.2 intent ("distinct methodology regions" as a narrative movement, not a sidebar) and keeps the complete biography together as one flow; A is the safest reading experience and the closest to DCVC's validated rule-led credibility; C is viable only if the owner wants more visual modularity at the cost of containing the methodology steps.
- **Experience — favor A.** Quiet-monument evidence (Phase 2 T7) keeps the 65/35/25 funnel as the independent analytical region the brief demands (§14.3), reads instantly under the squint test, and never risks the "dashboard stat-cards" anti-goal. B delivers the strongest bento if the owner weights §13.3 intensity over evidence monumentality. C is the most conceptually elegant (data-in-context) but couples the funnel to a single role row — acceptable only if the owner confirms the funnel should read as Navigator *history* rather than as chapter-level evidence.
- **Projects — favor A.** The slot-based mechanism is the Phase 2 synthesis's strongest measured answer to the extensible-gallery requirement: fixed slots hold the rhythm, so the collection stays coherent as work is added, and the future-slot reservations make the platform's forward-looking purpose visible without inventing anything. B is the strong alternative if the owner prefers featured rotation as a pure data change (coded spans). C is the best reading experience per project but grows least gracefully — a ledger of many rows ages into a list.
- **Resources — favor A or C.** Both deliver "modular but approachable" (§14.5) with varied tiles; C additionally makes the existing-vs-planned distinction spatial rather than stylistic, which serves the honesty requirement. B is the calmest and most scannable but reads as an index rather than a collection — defensible, less on-brief.
- **Contact — favor A.** §14.6 asks for open closing typography, minimal foreground containment, and substantial environmental visibility; A is the only alternative with zero containment and the largest city corridor. B is the right choice if the owner selects Home B, so entrance and exit share one grammar. C is the most contained and the least aligned with the "atmospheric conclusion" intent, though it pairs cleanly with Home C.

## 8. Limitations

- Wireframes are structural only; **no visual fidelity is implied** — type scale, spacing, and proportion are proportional placeholders pending Phase 5 (typography and color) and Phase 7 (high-fidelity compositions).
- The boards are hand-set approximations rendered at fixed scales; exact production proportions come from Phase 7 measured compositions, not from these boards.
- No interaction prototypes are included (the cascade, the methodology selector's live behavior, menu animation) — motion and interaction are Phase 4's deliverable.
- The 54 Phase 2 screenshot captures remain unviewed by any agent in this project so far (Phase 2's disclosed limitation); a vision-capable pass is still recommended before Phase 7 comps, though it does not block wireframe approval.

---

*End of Waves A + B. Present wireframes-a.html, wireframes-b.html, and this document for owner review — approval boundary #4. The open-decision list (items 1–12) and the comparative guidance in §7 frame the selection; the owner may select per chapter, request structural revisions, or return to any chapter's alternatives. No styling, motion, artwork, or production implementation has begun.*
