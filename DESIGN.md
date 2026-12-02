---
name: Aarón Lozano Portfolio
description: The Valley approach uses a continuous landscape to tell the story of a practical, systems-minded professional.
colors:
  navy: "#0F1728"
  warm-white: "#F7F4EF"
  cobalt: "#2F5BFF"
  violet: "#6E59D9"
  cyan: "#53C7E8"
  lime: "#B7E36A"
  sage: "#89A88D"
  mist: "#DDE6DE"
  apricot: "#EAB39B"
typography:
  display:
    fontFamily: "Plus Jakarta Sans"
    fontWeight: 760
    lineHeight: 1.1
  body:
    fontFamily: Inter
    fontSize: "1rem"
    lineHeight: 1.62
---

# Cascade World

Aarón Lozano’s portfolio presents work across finance, business strategy, and technology. The six chapters use one faceted river valley to show how terrain, projects, and infrastructure fit together. The [historic design audit](audit/REPORT.md) records the earlier navy and forest-green site. Git history preserves its exact design specification.

## Composition

The river is the visual thread. Mountains, contours, routes, and structures share the same coordinates in the Canvas 2D scene. Each chapter retains what the previous chapters added.

| Chapter | What the scene introduces |
|---|---|
| Home | Mountain headwaters and a blue-violet sky |
| About | Trace lines following the existing terrain |
| Experience | Bridges, riverbank routes, and foundations |
| Projects | Screening terraces for the Navigator, observation points for carbon research, and parcels for the theoretical solar case |
| Resources | Network conduits linking the riverbanks |
| Contact | Terraced buildings, planted roofs, and a riverfront pavilion |

Project tabs select both a case and its position in the environment. The geometry is conceptual. The HTML supplies the professional facts, named contributors, verified counts, status, and confidentiality limits. Keep the public résumé as a separate static page.

## Type, color, and spacing

[Palette and local fonts](palette.css) are shared with the résumé. Headings use Plus Jakarta Sans and body copy uses Inter. The letterforms and muted reading text stay consistent while the environment builds. Navy underpins the reading area, lime marks the current chapter and primary controls, and cool violets and cyan light shape the terrain. Sage and apricot enter the infrastructure and city.

The wide composition pairs a reading column with the valley opening to its right. The desktop gutter is 6vw within 2–8rem. At 940px the chapter list becomes a disclosure menu. At 660px the art is framed lower behind the text and the reading column fills the available width. Chapter footers and Next links follow the content in normal document flow.

## Motion and access

Page scrolling stays native at all widths. Near each chapter boundary, a progressively eased canvas frame adds the next set of features. A separate CSS light layer drifts over the stationary world. **Pause scene**, reduced motion, and forced colors provide stationary or plain views. Canvas is decorative. With JavaScript disabled the document, chapter links, menu, project copy, and native disclosures still work. Chapter navigation and history restore heading focus. Project tabs support arrow keys, Home, and End.
