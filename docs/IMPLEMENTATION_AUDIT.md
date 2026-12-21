# Portfolio Implementation Audit

Last source review: 21 December 2026  
Repository: [soobujmiah.github.io](https://github.com/soobujmiah/soobujmiah.github.io)  
Live site: [soobujmiah.github.io](https://soobujmiah.github.io/)

## Current implementation

- React 18, TypeScript, and Vite.
- English and Bangla content in `src/data/site-content.json`.
- 48 direct-load routes: 2 languages × (8 shared pages + 11 service details + 5 project details).
- Five public projects: Ternux, ADT, LAI, GGEN, and Songjog.
- Eleven service detail pages and eight work-history entries.
- Static HTML route generation, canonical URLs, reciprocal `hreflang`, sitemap, robots file, and route-aware JSON-LD.
- GitHub Pages deployment through `.github/workflows/deploy.yml`.
- The public interface currently exposes a dark-only theme and a bottom navigation dock with a language switch.

## Content integrity decisions

- About describes professional identity, working principles, and self-directed learning.
- Experience owns the chronological employment history; About should not reproduce role-by-role duties.
- Education is represented as independent study and technical research. No school name is published.
- Home page hero and closing calls to action each contain one Contact action and one Projects action. These are separate sections, not duplicate links within one action group.
- Project claims must preserve explicit boundaries between verified capabilities, experiments, and future plans.

## Verification

Run locally:

```sh
npm ci
npm run check
npm run build
```

The build generates the static routes and executes `scripts/verify-portfolio.mjs`. The verifier reports all registered assertions after they have been evaluated and exits non-zero if any assertion fails.

## Ternux project evidence gallery

- Added two owner-supplied screenshots to the Ternux detail page in both languages: Debian 13/XFCE desktop and clean desktop workspace.
- Captions identify the recorded Debian 13/XFCE session and the custom desktop workspace. The gallery intentionally avoids presenting installed-but-stopped guest profiles as active sessions.
- Images are optimized WebP assets under `public/images/projects/ternux/` and use lazy loading with descriptive alternative text.

## Known follow-up validation

The following require a real build, browser, or external account and must not be inferred from source inspection alone:

- Latest GitHub Actions result and Pages deployment status.
- Lighthouse and Core Web Vitals on mobile and desktop.
- Keyboard-only and screen-reader interaction.
- Contrast measurements against WCAG 2.2 AA.
- Google Search Console indexing and query performance.
- External profile and contact-link reachability.

## Maintenance rules

1. Keep `src/data/site-content.json` as the single content source for both languages.
2. Update README and design documentation whenever route counts, page structure, navigation, or theme behavior changes.
3. Do not add quantitative outcomes or capability claims without reproducible evidence.
4. Preserve project-specific limitations and device qualification notes.
5. Do not remove legacy components or styles until imports, references, generated assets, and regression coverage have been checked.


## Ternux screenshot evidence correction (21 Dec 2026)

The previously added SVG gallery assets were vector reconstructions, not owner-supplied photographs. They have been removed from the public gallery and repository to avoid presenting fabricated UI as photographic evidence. The gallery remains intentionally empty until the four original uploaded screenshots can be committed as binary assets. Do not recreate, redraw, or label vector mockups as original screenshots. Preserve source pixels; any optimization must be visually lossless and retain a full-resolution original link.
