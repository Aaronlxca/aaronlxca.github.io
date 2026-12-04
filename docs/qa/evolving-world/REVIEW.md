# Luminous Intelligence · Evolving valley review

The candidate is [draft PR #5](https://github.com/Aaronlxca/aaronlxca.github.io/pull/5), commit a3efef4. It uses the exact [live foreground revision](https://github.com/Aaronlxca/aaronlxca.github.io/commit/489b79dcb224aaa532da2b5e7ef0290091988944), preserved on [backup/pre-evolving-world](https://github.com/Aaronlxca/aaronlxca.github.io/tree/backup/pre-evolving-world).

## Visual review

The Home headline, portrait placeholder, chapter rail, and calls to action occupy their established positions. About retains the full two-column biography and three-step methodology. The old exploded land masses are replaced by a view into the same watershed that appears from Home through Contact. Experience keeps the timeline and the 65 / 35 / 25 counts. Projects retains its featured case and two differently composed research plates. Opening each native disclosure emphasizes its conceptual intervention in the scene. An explanatory note sits next to the Projects introduction. The Resources index retains the distinction between published third-party links and planned original work. Contact opens a city view between the invitation and links on phones.

Independent Impeccable design review rated the first integrated pass 23/32. It identified the blank-looking About opening, the late mobile city reveal, and the conceptual-art note’s distance from the project markers. The review renders show the subsequent framing, wash, and copy-position adjustments. The brighter light chapters intentionally reveal less detail than Home and Contact. On small screens the About route traces and active Projects markers remain subtle. The final city is a faceted architectural study, with repeated window bands visible in the close-up.

- [Desktop chapter renders](desktop-chapters.jpg) · [Tablet](tablet-chapters.jpg) · [Mobile](mobile-chapters.jpg)
- [Side-by-side comparison with the original foreground](foreground-comparison.jpg)
- [Six environmental states](environment-states.jpg) · [City close-up](city-close-up.jpg)
- [Forward and backward recording](cascade.mp4) · [Ambient recording with a magnified river inset](ambient.mp4)

## Materials

| Part | Implementation |
|---|---|
| Terrain and vegetation | Mineral Sage, Forest Mist, and navy-derived greens separate planted slopes and canopy clusters from muted mineral facets. |
| River and sky | Cobalt and cyan establish a recognizable waterway. Navy and violet belong mainly to the sky and distance haze, with warm light near the city. |
| Architecture | Warm White, pale mineral neutrals, violet façade details, planted roofs, and blue solar panels. Bridges and wind towers use light neutrals. |
| Active routes | Signal Lime emphasizes the currently selected intervention. Project art remains explicitly conceptual. |

## Verification

The final homepage Playwright run passed nine applicable tests across desktop, tablet, and mobile. Six desktop-only duplicates and three local-only Material 3 checks were skipped in the custom-port run. The optional Material 3 checks were run separately. Browser checks covered native touch, keyboard focus and history, chapter label contrast, fallback content, project disclosures, and the interactive résumé. Across 18 chapter scans, axe reported zero violations. The minimum measured chapter-label contrast was 5.47:1. Axe could not determine contrast for some text over the composited world.

Chromium recordings traversed Home through Contact and back. Automated bitmap checks showed that ambient pixels changed at rest and held steady after Pause scene. The browser assessment also verified an interrupted navigation, direct routes, reduced motion, and the no-canvas fallback. The motion reviewer accepted the refreshed evidence for design review after startup was trimmed and the river inset was added.

The final Resources-to-Contact performance sample ran for 1.9 seconds per viewport in system Chromium. Desktop at 1440 × 900 recorded a median frame interval of 16.8 ms and a 95th percentile of 50 ms, with one recorded long task around 50 ms. Mobile emulation at 390 × 844 recorded 16.7 ms median and 16.8 ms at the 95th percentile, with zero long tasks. The desktop sample still dropped frames. Hardware phone performance and Safari or Firefox behavior remain unmeasured. [Performance measurements](performance.json)

## Tools and evidence limits

- **Impeccable** ran context, critique-storage slug, source and rendered detectors, and normal and reduced-motion captures for the About selector. The two critique assessments ran independently. The target slug was index-html and there was no ignore list. The source detector reported seven warnings and five advisories, mainly related to full-bleed edges, the established fonts, old design-token documentation, and the legacy apricot fallback. Automatic approval review blocked the live overlay because its server can modify the HTML entry. The browser assessment used rendered detector output and local Chromium in its place and stopped its server afterward. The full-page engine capture did not isolate native scrolling. Playwright supplied those recordings.
- **Google Modern Web Guidance** used the pinned repository runner to search and retrieve the motion and scrollytelling guides.
- **Playwright, Chromium, and axe-core** captured the archived foreground, the candidate at three sizes, and transitions, and exercised the interactions. Mobile results are emulated.
- **FFmpeg and ImageMagick** encoded the recordings and assembled the comparisons, filmstrips, and close-up. The clips begin after startup, and the cascade holds the final frame for one second. The ambient inset crops the original recorded pixels.

Open gallery.html for the offline review. To run the interactive site, check out the draft branch, run python3 -m http.server 4173 from the repository root, then open http://localhost:4173/.
