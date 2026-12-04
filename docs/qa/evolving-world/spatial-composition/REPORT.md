# Luminous Intelligence · Spatial composition review

The supplied mockups guided placement, proportion, open landscape, and color. The existing project remains the factual source. The earlier transparent-interface work is preserved on [review/pre-spatial-composition](https://github.com/Aaronlxca/aaronlxca.github.io/tree/review/pre-spatial-composition) at 7703925. The new work is review-only on the existing development branch.

## What changed

| Chapter | Composition and material |
|---|---|
| Home | Eight columns for the warm-white introduction and existing actions, three for the reserved translucent portrait, and space for the river. The headline uses violet emphasis and the work action uses Deep Cobalt. |
| About | Seven columns of biography and five of lavender methodology. The complete biography is together. The three visible steps use their existing watershed selector and a vertical connecting rule. |
| Experience | The introduction and attributed 65 / 35 / 25 counts occupy five columns. The full chronology uses seven columns in one blue-white timeline. On mobile, the metrics appear before the timeline. |
| Projects | A lavender introduction faces a seven-column flagship Navigator feature. The two lower cases alternate visual position. All three titles are discoverable at 1440 × 900. Shorter windows naturally scroll. The visuals remain illustrative and the native disclosures retain their actual wording and status. |
| Resources | The introduction has a warm-white surface. A tall turquoise Solar Atlas tile sits beside the IRENA and planned-material rows. The planned item remains a distinct non-link. |
| Contact | Two restrained ivory elements occupy the left half, with individually identified actions. The city remains open on the right. On mobile the gap between invitation and links frames the city. |

The homepage and résumé share Navigation Blue #10264F. The homepage header has lime active state and a cyan hover underline. On narrow screens the active chapter appears under the wordmark as well as in the menu. The résumé retains its light reading surfaces and existing interactions.

All chapters use transparent containers and local light-colored surfaces. No backdrop filters are enabled. Existing Plus Jakarta Sans and Inter typography remains. The persistent scene has calmer blue headwaters, brighter light across the valley, and warmer light near Contact. The river, terrain and development sequence share the same geometry. Roof arrays, shaded civic glass, and lighter cloud color add detail without new media dependencies.

## Visual critique

The independent Impeccable design assessment rated the initial spatial pass **26/32** on applicable usability heuristics. The strongest visual match is the balanced Experience split and the three-project gallery. The canvas stays visibly continuous in the negative space. The current environment still has simpler vegetation, water reflections, contact shadows, and façade detail than the references. The original biography and contact copy also produce larger reading surfaces than the examples. At tablet and short laptop sizes, the secondary Projects descriptions extend below the first view.

The independent browser and detector assessment caught clipped project headings at narrow sizes. Constraining the stacked grid track and its contents corrected the problem. A rendered mobile detector rerun cleared the viewport-edge warning. The review also identified the mobile metric order, a shallow Contact window, limited inactive nav hover feedback, and images captured before the primary color settled. These were corrected before final capture.

## Interaction, contrast, and responsiveness

- The full Playwright suite passed 12 tests, with six wider-screen-only duplicates skipped as designed. The three viewport chapter walkthroughs passed again with an added assertion that every project title fits inside its card. Axe reported zero violations in the 18 chapter scans.
- Final composition checks exercised six deep links at 1440, 1024, 820, 390, and 320 CSS px, the three visible desktop project titles, mobile metric order and city gap, Navigation Blue, and the résumé header.
- The lowest of 60 foreground contrast samples was **4.70:1**. The separate chapter-label test reached at least **12.28:1** across its three viewport runs. These are sampled states over the rendered background.
- The two foreground layers move at different rates on desktop. The recordings show forward and backward navigation and a rapid retarget. An idle-light bitmap changed until Pause scene was activated and held afterward. The mobile and reduced-motion paths retain their previous behavior. Browser-history and direct-navigation checks passed.

## Performance and renderer options

The integrated Resources-to-Contact sample ran for 1.9 seconds. Local Chromium measured a 16.7 ms median frame interval at 1440 × 900 and 390 × 844. The desktop p95 was **83.4 ms** with 17 long tasks. The emulated mobile p95 was **50.0 ms** with four long tasks. The city transition still drops frames. These are observations on this host under local test load. Physical-device performance, Safari, Firefox and assistive technology were outside the review.

The separate 32-frame benchmark tries the current Canvas 2D renderer in the main thread and in an OffscreenCanvas worker. It renders the same geometry with the same resolution in each pair. The isolated document excludes the live page’s text, scrolling, and CSS compositing. Its main-thread RAF interval measures UI scheduling capacity, and its wall time measures overall work.

| Canvas 2D benchmark | Main-thread p95 | Worker main-thread p95 | Main / worker wall time |
|---|---:|---:|---:|
| 1440 × 900 buffer | 150.1 ms | 33.4 ms | 3024 / 2519 ms |
| 390 × 844 buffer | 50.1 ms | 33.3 ms | 1061 / 1203 ms |

The worker reduced main-thread stalls in both samples. Wall time improved at the larger resolution and increased at the smaller one. It would need initialization, input coalescing, context recovery, and a supported-browser fallback for production. It does not increase the renderer’s visual fidelity. WebGL could add depth-buffered shadows, water shading, and instanced foliage but would expand the shader and compatibility surface. No WebGL benchmark was run. The site continues to use Canvas 2D without the worker.

To reproduce the bench, start a local static server on port 4440 from the repository root and use the installed Playwright package to run worker-benchmark.cjs. PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH selects a local Chromium build. SPATIAL_BENCH_URL and SPATIAL_BENCH_OUT optionally set the base URL and output path.

## Tools executed

Impeccable context and independently conducted design and browser critique were used. The pinned Modern Web Guidance layout, motion and directional navigation guides informed the implementation. Playwright and system Chromium produced the captures, contrast samples, motions, and viewport checks. Axe-core produced the automatic accessibility scans. The reviewer ran the Impeccable source and rendered detectors. FFmpeg encoded the actual browser recordings, and ImageMagick assembled the comparison sheets and city crop.

[Complete review index](README.md) · [Independent browser findings](independent-browser-review.md) · [Integrated frame times](performance.json) · [Worker comparison](worker-comparison.json)
