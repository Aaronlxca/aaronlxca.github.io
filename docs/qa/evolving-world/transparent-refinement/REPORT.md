# Luminous Intelligence · Transparent interface review

The comparison uses the previous evolving-world development branch as its baseline. The five standalone mockups guided the open compositing, lime emphasis, separated timeline and evidence, and asymmetrical Projects layout. The repository supplies the professional copy, figures, attribution, statuses, and working destinations.

## Composition and artwork

- **Home and About.** The hero retains the introduction, headline, actions, and portrait placement. About’s biography occupies a separate lane from the compact methodology. The native controls highlight features in the shared watershed.
- **Experience and Resources.** The experience summary and chronology sit apart from the attributed 65 / 35 / 25 evidence. External resources and the planned original material retain distinct visual treatments. The far bank remains open between content groups.
- **Projects.** The prominent Navigator feature uses an original conceptual map next to its verified workflow figures. The carbon-market research and theoretical solar case use different image positions and proportions. They reuse existing original conceptual illustrations with source metadata in the assets directory. Access to the native disclosures, authorship and confidentiality wording, and both completion states is preserved.
- **Contact.** The invitation and individual links occupy a narrow lane. The right bank exposes a wider view of the last stage. On phones, the river district is framed between the invitation and the links.
- **Physical environment.** The same watercourse widens toward the camera, with rocks, foam marks, reflections, and clustered bank vegetation. Modified terrain normals and haze distinguish near green slopes from cooler mineral ridges. Renewable infrastructure shares the valley’s terrain. The city gains rounded stepped garden terraces, glazed bands, paired tapered towers, pale bridge supports, and terraced civic spaces. The original local sky texture is combined with procedural haze.

The light in fixed headings is handled locally. The full chapter backgrounds are transparent in scene mode. Canvas art stays independently editable. The river, near slopes, and city remain simpler than the reference’s architectural lighting, dense vegetation, water caustics, and human-scale detail. The review’s close-ups show that gap directly.

## Motion and verification

Desktop chapter links animate an interruptible foreground cascade. Foreground content drifts independently over the fixed canvas, which advances and reverses through the same world. Touch retains native scrolling. Keyboard headings receive focus on arrival. Pause scene and reduced motion settle on discrete environmental states. A static route fallback works without the renderer.

- The complete Chromium Playwright suite passed 12 tests. Six duplicate desktop-only groups were skipped as designed. Axe reported zero violations across the 18 chapter scans.
- Final rendered contrast sampling took 60 text-color samples at desktop and mobile. The minimum sampled ratio was **6.72:1**. The sampler measures underlying screenshot pixels for composited foreground text and uses the computed solid colors for the primary action. Coverage is limited to the recorded text and states. The separate Playwright chapter-label test measured a minimum **13.00:1** across its three viewports.
- Recorded Home-to-Contact and the reverse in one browser session. A rapid second navigation interrupted the first and focused the correct heading. The isolated light canvas changed at rest and held its pixels after Pause scene.
- The latest renderer caches fill colors, segments routes in advance, and culls offscreen geometry with one bounds pass. A 2400 × 1500 city capture was pixel-identical before and after those changes.
- A 1.9-second Resources-to-Contact run in local Chromium measured a median of **16.7 ms** at both sizes. Desktop at 1440 × 900 measured **66.6 ms p95** with 18 long tasks and a **60 ms** maximum. Mobile emulation at 390 × 844 measured **33.3 ms p95** with zero long tasks. The desktop result shows dropped frames. Physical phones, Safari, Firefox, and assistive technology were outside the run.

## Rendering decision

| Option | Fidelity and performance | Loading, compatibility and maintenance |
|---|---|---|
| Canvas 2D, used for this review | Achieved the near-bank forms, water accents, terraces and continuous camera. Richer geometry costs CPU time in the filmed transition. | No runtime dependency. Uses the existing Canvas, static fallback and hosting. The surface and material rules remain editable JavaScript. |
| Canvas 2D in an OffscreenCanvas worker | Could shift geometry and painting off the main thread. The visual materials would stay the same, and total rendering cost could still affect frame cadence. | Adds worker messaging, image transfer and fallback handling. Requires separate testing on Safari and physical mobile hardware. |
| WebGL with a small custom renderer | Offers a depth buffer, material lighting, shadows and many more instances per draw. Could better support the mockups’ richer water and architecture. No prototype or cross-engine benchmark was run. | Adds shaders, GPU resource limits, context recovery and browser fallback paths. Native WebGL avoids a library download while increasing maintenance work. |

Keep Canvas 2D for review. The desktop timing and remaining visual gap make a small WebGL prototype of Contact worth evaluating if the next pass targets richer shadows and water. A device comparison would determine whether the gains justify changing engines.

## Tools executed

Repository Impeccable context and source detector, the pinned Modern Web Guidance motion and scrollytelling guides, Chromium and Playwright for responsive captures and test execution, axe-core for automated scans, and FFmpeg and ImageMagick for the review recordings and contact sheets. The source detector’s 12 findings include full-bleed padding heuristics, legacy design-token drift, inherited font signals, and a fallback halo. The cascade video begins after startup. The ambient recording includes a magnified inset of actual river pixels.
