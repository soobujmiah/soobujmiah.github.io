# Sobuj Miah — Bilingual Engineering Portfolio

**Independent Software & AI Systems Engineer**

Production portfolio: https://soobujmiah.github.io/

## Approved page structure

Exactly ten static routes: five English pages and their five Bangla equivalents. Contact is a separate page in both languages.

| Page | English | বাংলা |
|---|---|---|
| Home | `/` | `/bn/` |
| About | `/about/` | `/bn/about/` |
| Projects | `/projects/` | `/bn/projects/` |
| Services | `/services/` | `/bn/services/` |
| Contact | `/contact/` | `/bn/contact/` |

English routes use English UI/copy; Bangla routes use Bangla-script UI/copy, except proper project/brand names and unavoidable technical identifiers. Routes expose canonical URLs and reciprocal language alternates.

## Current production state

- Production branch: `main`.
- Foundation, deployment, QA, repository documentation, Contact navigation, professional experience, Search Console verification and project evidence PRs (#1, #2, #4–#10) are merged.
- Latest production commit: `4eadb552e4e7714922c856729f1cad004da4a0ee`.
- Latest CI and GitHub Pages deployment: [Run 53292206921 — success](https://github.com/soobujmiah/soobujmiah.github.io/actions/runs/53264998916).
- All ten approved routes are deployed and publicly inspected; both locale homepages and all inner routes render with the expected language and heading.
- About includes an eight-role bilingual professional timeline sourced from the owner's saved CV.
- Projects includes four bilingual case-study descriptions and separate repository/documentation links.
- The exact saved Google Search Console meta tag and HTML verification file are restored and publicly reachable.
- The procedural Three.js/WebGL2 environment is engineering infrastructure, not a personal Digital Twin.
- A previously created procedural character blockout was rejected because it did not resemble the owner. It must not be integrated or described as a Digital Twin.
- No approved personal head mesh/GLB is in this public repository. A free, legally cleared, end-to-end Android/ARM64 reconstruction pipeline has not yet been verified.
- Lighthouse homepage lab scores were 100 in Performance, Accessibility, Best Practices and SEO on desktop and mobile emulation. These are not physical-device benchmarks.

See [current progress and evidence](docs/PORTFOLIO_PROGRESS.md).

## Project content rules

Exactly four projects, in order: Ternux, ADT, DroidNux and Songjog. DroidNux is the primary engineering focus; Songjog is the next business/product focus. LAI is excluded from public portfolio content.

Services include Android software development, separate Android device support, Windows/Linux computer solutions, web development, AI/automation, office administration/business operations and technical consultation. Do not invent credentials, clients, metrics or delivery claims.

## Technology and budget policy

Current stack: Vite, TypeScript, Three.js/WebGL2, GSAP, Vitest, Playwright, axe-core and ESLint. Bilingual page content lives in `scripts/page-data.mjs`; `scripts/render-route.mjs` is shared by the Vite development middleware and `scripts/generate-pages.mjs`.

**Zero paid services:** no paid APIs, generation credits, subscriptions, paid assets/plugins, hosted GPU services or GPU rental. Raw personal reference photographs must remain private and must never be committed to this public repository.

## Local development

```bash
npm ci
npm run dev
npm run typecheck
npm run lint
npm test
npm run build
npm run qa
```

Install Playwright Chromium before local browser QA:

```bash
npx playwright install chromium
```

## Documentation

- [Current portfolio direction](docs/PORTFOLIO_DIRECTION_2027-01-01.md)
- [Progress and evidence](docs/PORTFOLIO_PROGRESS.md)
- [Digital Twin free pipeline](docs/DIGITAL_TWIN_FREE_PIPELINE.md)
- [Android face reconstruction feasibility](docs/ANDROID_FACE_RECONSTRUCTION_FEASIBILITY.md)
- [Asset manifest](docs/ASSET_MANIFEST.md)
- [Documentation map](docs/README.md)

Historical JAZARI/single-page specifications are superseded and must not be treated as current implementation requirements.
