# Sobuj Miah — Bilingual Engineering Portfolio

**An Independent Software and System Engineer**

This repository contains the implementation of a cinematic, Android-first portfolio. The approved target is **10 static route pages**: five English pages and their five Bangla equivalents. Contact is a separate page in each language.

## Approved routes

| Page | English | বাংলা |
|---|---|---|
| Home | `/` | `/bn/` |
| About | `/about/` | `/bn/about/` |
| Projects | `/projects/` | `/bn/projects/` |
| Services | `/services/` | `/bn/services/` |
| Contact | `/contact/` | `/bn/contact/` |

Language integrity is mandatory: English routes use English UI/copy; Bangla routes use Bangla-script UI/copy, except proper project/brand names and unavoidable technical identifiers. Every route must link to its equivalent language route and expose correct canonical and hreflang metadata.

## Current repository state

- Production branch: `main`; the live site is deployed at https://soobujmiah.github.io/.
- Foundation PR #1 and GitHub Pages deployment PR #2 are merged. The latest production deployment workflow succeeded.
- All ten approved English/Bangla routes are live and were checked after deployment.
- The procedural Three.js/WebGL2 environment is reusable engineering infrastructure. It is not a personal Digital Twin.
- The hosted procedural character blockout was visually rejected because it does not resemble the owner. It is not approved and must not be integrated or described as a Digital Twin.
- The public repository contains no approved personal head mesh, rig, animation or GLB. Real photo-to-3D reconstruction remains blocked by the lack of a confirmed free, supported Android/Termux pipeline.
- Lighthouse on the live homepage scored 100 in Performance, Accessibility, Best Practices and SEO on both desktop and mobile emulation. These are lab results, not physical-device benchmarks.
- A follow-up feature branch fixes a one-pixel decorative overflow on the two Services routes and tightens QA to require zero horizontal overflow.

See [current progress](docs/PORTFOLIO_PROGRESS.md) and [QA evidence](docs/QA_EVIDENCE_2027-01-02.md) for current evidence and blockers.

## Project content rules

Exactly four projects, in order: Ternux, ADT, DroidNux and Songjog. DroidNux is the primary engineering focus; Songjog is the next business/product focus. LAI is excluded from public portfolio content.

Services include Android software development, separate Android device support, Windows/Linux computer solutions, web development, AI/automation, office administration/business operations and technical consultation. Do not invent credentials, clients, metrics or delivery claims.

Public contact channels are limited to GitHub, LinkedIn, Telegram, DEV Community, About.me, email and WhatsApp.

## Technology and budget policy

Current stack: Vite, TypeScript, Three.js/WebGL2, GSAP, Vitest, Playwright, axe-core and ESLint. Bilingual page content lives in `scripts/page-data.mjs`; `scripts/render-route.mjs` is shared by the Vite development middleware and `scripts/generate-pages.mjs`, which emits static route HTML and the sitemap.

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

Playwright Chromium must be installed before local browser QA:

```bash
npx playwright install chromium
```

## Documentation

- [Current portfolio direction](docs/PORTFOLIO_DIRECTION_2027-01-01.md)
- [Repository audit](docs/PORTFOLIO_AUDIT_2027-01-01.md)
- [Progress and evidence](docs/PORTFOLIO_PROGRESS.md)
- [Digital Twin free pipeline](docs/DIGITAL_TWIN_FREE_PIPELINE.md)
- [Asset manifest](docs/ASSET_MANIFEST.md)
- [Documentation map](docs/README.md)

Historical JAZARI/single-page specifications are superseded and must not be treated as current implementation requirements.
