# Phase 6 — Materials and environmental artwork review

**Boundary #7 is open.** These are the early master-landscape and material decisions, with a six-stage projection, Contact skyline alternatives and a rendering comparison. The art plates are directional studies. They establish geography and placement; they do not yet match the original’s atmospheric and architectural fidelity. No master, material treatment, or renderer is approved here.

| Review item | Evidence |
|---|---|
| Master landscape | [A · Blue-hour relief / B · Mineral survey](evidence/master-valley.jpg) · [Vector source](art/master-valley.svg) |
| Environmental progression | [Six registered states and both Contact skyline crops](evidence/cumulative.jpg) · [Vector source](art/cumulative.svg) |
| Materials in Study B | [Home](evidence/home-materials.jpg) · [Experience](evidence/experience-materials.jpg) · [Projects](evidence/projects-materials.jpg) · [390px mobile](evidence/mobile-materials.jpg) |
| About | [Terrain Survey / Watershed Ledger, three stills each](evidence/about-studies.jpg) · [Vector source](about-studies.svg) |
| Contact B | [Paired desktop compositions](evidence/contact-compositions.jpg) · [Paired mobile compositions](evidence/contact-mobile.jpg) |
| Rendering | [Interactive A/B/C/D experiment](rendering/probe.html) · [Measurements, comparison, and limitations](rendering/REPORT.md) |
| Generation | [Reference images, prompts and provenance handoff](GENERATION-HANDOFF.md) |
| Independent visual QA | [Initial and refreshed image review](../../reviews/phase-6-art-studies.md): same-geography integration confirmed; fidelity and master selection remain open. |

## Artistic recommendation

- **Master A · Blue-hour relief** is the stronger landscape base. The measured hierarchy of ink, layer depth, pale atmosphere and a luminous flank tracks the [original Home](../phase-5-type-color/original/desktop-home.jpg). Keep the ridge pair, saddle and blue river bend, while refining mineral texture, believable watershed detail, vegetation and daylight direction. **Master B · Mineral survey** offers stronger contour legibility and quieter ink, but is flatter as the main environment. Use its analytical discipline for About rather than applying survey markings to every chapter.
- **Material A · Open atmospheric ground** for Home and Projects. Localized dark tint (B) is worth keeping as a readability tool only where the actual plate requires it. For **Experience**, prefer a restrained warm-white tint from B around the role detail if it helps separate dense evidence; keep the hierarchy primarily typographic and preserve the open chronology. If the tint reads as another card, remove its edge before adding opacity or shadow. The approved Home portrait outline crosses sky and lower terrain as a composition test. A final contrast/lighting assessment needs the owner’s actual cutout.
- **Terrain Survey for About**, with a few dependency labels from Watershed Ledger. Keep persistent sources, convergences and an outlet; the last state emphasizes one route while retaining the other links. The static board tests the endpoints. The approved direct-only control and immediate copy remain in Study B; the board adds no animation.
- **Terraced Riverfront for Contact**, with low civic canopy and green roof elements as secondary forms. The terraced heights better communicate a city; relying only on repeating canopies risks reading as a campus. Keep shore and transit access legible, increase warm-white façade quality, and use rich materials and vegetation instead of taller towers. The main ridgelines still dominate the skyline. Disclose conceptual art separately from factual project evidence. Use **Horizon resolves** as the reveal intent.

Projects reference the existing [solar placement study](../../../assets/solar-field.webp), [watershed graphic](../../../assets/carbon-network.svg) and [interventions map](../../../assets/navigator-interventions.svg) for techniques such as siting and line hierarchy. None is a claim that the owner developed the depicted infrastructure. Actual featured/supporting media reserves remain separate from the environmental study.

## Evidence and limits

The material comparisons use the actual refined Study B content and corresponding phases from the **same** master SVG, with only screenshot-time CSS. The left plate is the approved Phase 5 baseline. The open air and tint alternatives retain chapter heading geometry at 1440×900. Grain is from the repository’s [original mineral material](../../../assets/mineral-grain.webp.json); these screenshots and the art-only SVGs are hand-authored/locally rendered, not AI-image outputs. Reproduce the study captures with `node docs/design/phase-6-materials/capture-materials.cjs`.

Measured worst-pixel contrast within selected visible heading and lead bounds in the rendered studies (foreground compared with text-hidden background crops):

| Chapter | Desktop open · heading / lead | Desktop tint · heading / lead | Mobile open · heading / lead |
|---|---:|---:|---:|
| Home (cyan heading phrase) | 8.22 / 11.81 | 7.22 / 11.50 | 8.34 / 13.28 |
| Experience | 10.23 / 6.52 | 10.23 / 6.52 | 10.13 / 7.37 |
| Projects | 11.67 / 7.01 | 10.53 / 8.89 | 9.86 / 6.95 |

The first same-geography mobile crops gave lead values of 3.71:1 in Experience and 4.47:1 in Projects. Stronger localized mobile underlays corrected those samples. These figures do not cover all text, controls, focus, motion frames or actual production art. Treat a mobile crop that loses the river or the crossing as a framing problem; back up the crop or use a dedicated mobile plate, rather than moving geography.

**Technical recommendation:** Keep B’s authored registered stills as the comparison baseline and test D’s bounded atmosphere as optional enhancement on the *same finished art*. The A–D probe kept sampled bridge and ridge pixels registered through reveal and reversal; A/C/D interpolate while B demonstrates stepped plates. The five fixture files distinguish the approaches (B’s three plates total 67,505 bytes; D’s two baked layers total 17,272 bytes before common sources or enhancement). They do not estimate production transfer, decode, GPU cost or LCP. Lightweight WebGL merits comparison only if it provides a visible improvement on the same art. Prefer the least complex method that preserves the selected reveal and responsive stills. Production architecture is open.

## Owner decision and next evidence

Choose or steer the master landscape, foreground material balance, About treatment and Contact skyline. The next fidelity check should be **one resolved master plate and one matching Contact crop**, compared directly against `489b79d`, before commissioning or producing a full collection. [The generation handoff](GENERATION-HANDOFF.md) is ready if using the existing personal ChatGPT app. Physical trackpad testing, the owner photograph, production contrast/motion/device testing, and the dedicated content review are outstanding. High-fidelity website compositions begin only after boundary #7 approval.
