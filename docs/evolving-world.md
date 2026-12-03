# Luminous Intelligence and the evolving valley

The foreground comes from commit [489b79d](https://github.com/Aaronlxca/aaronlxca.github.io/commit/489b79dcb224aaa532da2b5e7ef0290091988944), the deployed Luminous Intelligence homepage. That revision is preserved on [backup/pre-evolving-world](https://github.com/Aaronlxca/aaronlxca.github.io/tree/backup/pre-evolving-world). The earlier Valley study supplied the terrain geometry and the sequence of development.

## Foreground

The header, desktop chapter rail, typography, portrait placeholder, career timeline, venture counts, resource index, contact links, and separate résumé use the existing Luminous design. About's three native radio options now highlight features of the valley. The Projects layout pairs an original Navigator map with the existing evidence panel and case copy. The carbon-market and solar illustrations use different card proportions and retain their existing disclosures and attribution. Opening a disclosure highlights its matching conceptual site in the valley. The artwork depicts a future landscape.

## Rendering and motion

The renderer uses Canvas 2D and draws one mesh in a shared coordinate system. A nearer perspective and modest change in camera angle and target reveal the riverbanks without replacing the view. A separate canvas draws low-frequency atmospheric lighting and river glints. The chapter containers are transparent. Each reading group has its own feathered scrim, while timelines, metrics, projects, references and contact links have distinct local surfaces. The HTML works with the original static backdrops if the module or graphics context is unavailable. Forced colors hides the decorative renderer.

The document scrolls natively on desktop and touch. On wide screens with a fine pointer, chapter controls start a cancelable cascade that advances both the scrolling foreground and the valley, with a small independent drift in the foreground. Wheel, touch or another chapter control can interrupt the transition. The narrow-screen path uses native scrolling. Direct links initialize the intended state. Pause scene disables ongoing ambient motion and presents discrete chapter states. Reduced-motion preferences take the same static path.

| Chapter | What accumulates in the same valley |
|---|---|
| Home | Green mountain headwaters, mineral cliffs, and blue water |
| About | Terrain and watercourse traces |
| Experience | Riverbank paths, bridges, and foundations |
| Projects | Screening terraces, observation points, solar parcels, and wind turbines |
| Resources | Energy and water connections and early civic infrastructure |
| Contact | Stepped civic buildings, planted riverbanks and rooftops, and a riverfront pavilion |

## Material assignments

- **Terrain and vegetation** use Mineral Sage and Forest Mist with deep navy-derived green shadows. Exposed facets use mineral and muted apricot blends.
- **Water and atmosphere** separate the cobalt and cyan channel from the slate blue and violet sky. A warmer glow enters the city.
- **Architecture and infrastructure** use Warm White, Forest Mist, pale mineral retaining surfaces, and violet window details. Solar canopies use navy and cobalt with cyan edges.
- **Active routes** use Signal Lime when a project or an About intervention is selected. Foreground call-to-action styling follows Luminous Intelligence.

During scrolling, the world is rendered only when the chapter phase changes and the frame interval allows it. At rest, only the lightweight light pass updates. The mesh stays independent of interface content, with no build step or new dependencies.
