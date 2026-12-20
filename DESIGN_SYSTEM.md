# Design System — Sobuj Miah Portfolio

## Product direction

The portfolio is a bilingual, engineering-led professional site. The interface prioritises clear project evidence, practical services, readable work history, and direct contact over decorative complexity.

The public UI currently uses a dark presentation. English and Bangla are separate routes, with localized page content and route metadata.

## Active visual tokens

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#06070a` | Page background |
| `--bg-soft` | `#080b10` | Secondary background |
| `--panel` | `#0b0e14` | Cards and asides |
| `--panel-2` | `#0e1219` | Raised surfaces |
| `--ink` | `#eef1f5` | Primary text |
| `--ink-soft` | `#cbd3dd` | Body text |
| `--muted` | `#98a2b3` | Supporting text |
| `--dim` | `#737d8c` | Low-emphasis labels |
| `--accent` / `--lime` | `#00e676` | Primary accent and focus |
| `--mint` | `#b7ffd1` | Supporting accent |

Light-theme variables remain in the stylesheet, but the current header does not expose a theme switch and the HTML starts in dark mode. Treat dark mode as the supported public experience until a light mode is deliberately reintroduced and tested.

## Typography

- Display: Sora.
- Latin body: Inter.
- Technical labels: JetBrains Mono.
- Bengali display: Anek Bangla.
- Bengali body: Hind Siliguri.

Keep Bengali line height generous and avoid letter spacing that breaks conjuncts. Use monospace sparingly for technical metadata, not long prose.

## Layout and navigation

- Main content width: `1200px`.
- Side padding: `clamp(22px, 5.4vw, 82px)`.
- Cards use restrained borders, dark surfaces, and modest corner radii.
- The bottom dock contains Home, About, Services, Projects, Experience, Research, Evidence, Contact, and the language switch.
- There is no hamburger menu, separate theme toggle, or separate contact-action button in the current React header.
- The dock must remain reachable on narrow viewports. Validate at 320px, 360px, 390px, and 430px with real browser interaction.

## Page architecture

The homepage is an overview with four work domains, three engineering principles, and separate Contact/Projects actions in the hero and closing section. It does not duplicate the full project or service catalogues.

Dedicated routes own the detailed content:

- About: professional identity, working approach, and self-directed learning.
- Experience: chronological employment history.
- Services: service catalogue and individual service details.
- Projects: five public projects and their individual technical descriptions.
- Research: verified, experimental, and not-claimed work.
- Evidence: source links and claim boundaries.
- Contact: direct channels and external professional profiles.

The content model in `src/data/site-content.json` is the source for both languages.

## Interaction and motion

- The global dock provides page navigation and a language switch.
- The page-flow interaction supports deliberate continuation and reverse navigation between top-level pages.
- Scroll progress and reveal effects provide orientation without replacing semantic links.
- Respect `prefers-reduced-motion`: remove nonessential movement while preserving navigation, focus indicators, content, and controls.
- Avoid adding motion that interferes with native touch scrolling or browser Back/Forward behavior.

## Accessibility requirements

- Use semantic landmarks and one primary `h1` per page.
- Keep the skip link keyboard-accessible.
- All icon-only links need meaningful accessible names.
- Maintain visible keyboard focus.
- Ensure touch targets remain usable and do not overlap the fixed dock.
- Measure active text and UI contrast against WCAG 2.2 AA: 4.5:1 for normal text and 3:1 for large text and essential non-text controls. A complete measured contrast report is not yet stored in this repository.

## Search and rendering

Each public route is generated as static HTML with a route-specific title, description, canonical URL, reciprocal `hreflang`, social metadata, and JSON-LD. The build also generates the sitemap, robots file, and a not-found page.

## Maintenance

1. Change the content model rather than hardcoding profile copy in components.
2. Keep English and Bangla routes equivalent in structure and complete in content.
3. Keep design documentation aligned with the actual component tree and CSS.
4. Verify changes with `npm run check` and `npm run build`.
5. Do not remove legacy CSS or components until imports, selectors, generated assets, and regression coverage have been checked.
