# Phase 5 — Typography and color review

**Historical A/B review.** The owner approved [refined B](REFINEMENTS.md) and closed boundary #6. Compare [A — Original Luminous rhythm](studies.html?study=a#home) with [B — Atmospheric variation](studies.html?study=b#home). The review toolbar switches only the styling and keeps the current chapter. The [specification](SPECIFICATION.md) documents the responsive type scale, color roles, interaction states, and A/B chapter grounds. The [original rendered reference](original/README.md) comes from the archived `489b79d` implementation, not from the current production site.

## Rendered comparison

| Chapter | A desktop | B desktop | A mobile | B mobile |
|---|---|---|---|---|
| Home | [A](evidence/a-desktop-home.jpg) | [B](evidence/b-desktop-home.jpg) | [A](evidence/a-mobile-home.jpg) | [B](evidence/b-mobile-home.jpg) |
| About | [A](evidence/a-desktop-about.jpg) | [B](evidence/b-desktop-about.jpg) | [A](evidence/a-mobile-about.jpg) | [B](evidence/b-mobile-about.jpg) |
| Experience | [A](evidence/a-desktop-experience.jpg) | [B](evidence/b-desktop-experience.jpg) | [A](evidence/a-mobile-experience.jpg) | [B](evidence/b-mobile-experience.jpg) |
| Projects | [A](evidence/a-desktop-projects.jpg) | [B](evidence/b-desktop-projects.jpg) | [A](evidence/a-mobile-projects.jpg) | [B](evidence/b-mobile-projects.jpg) |
| Resources | [A](evidence/a-desktop-resources.jpg) | [B](evidence/b-desktop-resources.jpg) | [A](evidence/a-mobile-resources.jpg) | [B](evidence/b-mobile-resources.jpg) |
| Contact | [A](evidence/a-desktop-contact.jpg) | [B](evidence/b-desktop-contact.jpg) | [A](evidence/a-mobile-contact.jpg) | [B](evidence/b-mobile-contact.jpg) |
| Persistent navigation | [A](evidence/a-desktop-navigation.jpg) | [B](evidence/b-desktop-navigation.jpg) | [A menu open](evidence/a-mobile-navigation-open.jpg) | [B menu open](evidence/b-mobile-navigation-open.jpg) |

All chapter captures retain the full section, including content below the fold. Their sticky overlays and comparison toolbar are suppressed for readability. The navigation images show the live header. Desktop is 1440px wide; mobile is 390px wide.

## Independent visual review and recommendation

The Independent QA Reviewer used `openai/gpt-6.2-sol#high` to inspect every desktop chapter in both studies, both desktop headers, mobile Home/About/Experience/Projects in each study, and the archived original desktop set plus original mobile Home/About/Projects. The reviewer passed the studies for presentation and recommended **B**. The composition specialist's earlier preference was **A** for quieter, more literal recovery. These are two credible options:

- **A** recovers the original contrast between quiet light reading surfaces and navy chapters most literally. It puts more responsibility for differentiating the chapters on future artwork.
- **B** keeps the same dark/light/light/dark/light/dark rhythm and open display, but gives the chapters more identity before artwork arrives: indigo Home, warm About, cool analytical Experience, violet Projects, then a return to mist-green Resources before the dark Contact. The reviewer found that the typography kept the busy areas legible without adding cards or consuming environmental space.
- Both keep the vivid lime Home action and deep-blue navigation. The final prototype restores Cyan to the original Home and Contact display phrases, shortens the narrow watershed label without widening its corridor, and distinguishes project status by type weight rather than a new color. The affected areas were recaptured and spot-checked after independent review; the reviewer did not run a second pass.

**Recommendation: choose B as the color direction, with A retained as the quiet reading-ground comparator.** Preserve B's clear chapter-to-chapter tonal shifts, but judge the strength and placement of the violet and green against actual Phase 6 art. Neither study's flat fills or dashed placeholders are approved materials.

## Contrast and browser checks

Computed color pairs were evaluated with WCAG relative luminance. Values are the lowest observed in the sampled roles across both studies, rounded to two decimals. The provisional gradient checks sampled each two-stop color range; these are estimates over the specified stops, not measurements of final art.

| Sampled role or state | Lowest contrast |
|---|---:|
| Headings and standard links / chapter ground | 13.68:1 |
| Body text / chapter ground | 9.85:1 |
| Metadata and planned Resources text | 5.83:1 |
| Reserved or disabled control labels / reserve | 5.31:1 |
| Pressed chapter-control text / selected fill | 9.79:1 |
| Hovered links / chapter ground | 6.57:1 |
| CTA text, default / hovered | 12.11:1 / 9.45:1 |
| Cyan display phrases / Home or Contact ground | 8.34:1 |
| Provisional environment labels / sampled gradient | 5.45:1 |
| Chapter control border / ground | 3.84:1 |
| Focus outline / chapter or reserve ground | 4.05:1 / 3.69:1 |
| Navigation text / persistent `#10264F` ground | 13.55:1 |
| Navigation focus outline / ground | 7.58:1 |
| Mobile progress fill / track | 3.18:1 after a darker track replaced the 2.95:1 draft pair |

Axe's desktop `color-contrast` checks reported no violations across the twelve chapter/study cases. In each study, seven gradient labels and four partially visible planned-resource text elements required manual review; the table covers the gradient pairs and the planned text when scrolled fully into view. This is a targeted contrast assessment, not full WCAG conformance.

Chromium checked both studies at 1440, 390, and 320px for page-level horizontal overflow and script errors, and confirmed that all three font families loaded locally. The study selector preserved the active fragment. The mobile menu opened by keyboard and closed with Escape; forced-colors emulation removed decorative environmental gradients. Real devices, screen readers, and contrast over final images were not tested.

## Decisions to carry forward

- **Foreground motion:** Use the quieter treatment as the baseline. On these styled structures, the strongest candidate for selective unfolding is a Home display-led entrance or a coordinated Projects feature/support beat. Keep dense About prose, Experience evidence labels, and the Contact invitation readable and immediately available. Compare the treatments visually when moving compositions are available; this phase provides no new playback or timings.
- **Phase 6:** Test brightness and blue-violet continuity against representative art, including whether B Projects and Resources retain open, readable grounds. Develop the organic–analytical About visualization and coherent Contact transformation without treating the current sketches as final illustrations. Compare rendering approaches on fidelity, performance, accessibility, maintainability, and still fallbacks before proposing one.
- **Owner decision at boundary #6:** Choose A, B, or a precise adjustment to the color roles. The approved chapter wireframes, factual copy, motion behavior, and later content review remain in force. No Phase 6 work is authorized by these studies.
