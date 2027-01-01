# Sobuj Miah — Portfolio

**An Independent Software and System Engineer**

A premium, responsive single-page portfolio for an independent software and systems engineer. It combines semantic content with an original procedural Three.js/WebGL2 environment. The 3D layer is architecture and light, not a person: the owner's realistic Digital Twin is not yet built and is not presented as if it exists.

## Current status — verified 2027-01-01

Implemented and verified in this repository:

- Vite + TypeScript + Three.js with GSAP/ScrollTrigger scroll choreography.
- Five primary sections: Home, About, Projects, Services, Contact.
- Four projects in the approved order: Ternux, ADT, DroidNux, Songjog, each with a verified repository link and an evidence/open-gaps note.
- Seven service categories, with Android app development kept distinct from Android device support.
- Seven verified contact channels: GitHub, LinkedIn, Telegram, DEV Community, About.me, email and WhatsApp.
- Responsive layouts at 1440 px, 834 px and 390 px; keyboard skip link; mobile menu; reduced-motion support; designed no-WebGL fallback.
- Accessibility checks with axe-core: zero violations at all three viewports.
- Performance: the Three.js scene loads lazily; initial app JS is 5.84 kB (2.38 kB gzip), CSS 24.12 kB (5.81 kB gzip), HTML 33.66 kB (7.71 kB gzip). The lazy scene chunk is 620.45 kB (174.86 kB gzip), expected because it contains Three.js.
- Browser QA: 40/40 checks pass across desktop, tablet and mobile, including console cleanliness, no horizontal overflow, semantic counts, anchor offset, mobile menu open/close/Escape, reduced motion, WebGL failure fallback and content usability.

Not done, and not claimed:

- **Digital Twin:** no head/body mesh, rig, animation, GLB or runtime integration. No owner reference photographs were found in the repository or workspace, and Blender is not installed in the sandbox. The current scene is an original environment only. See `assets-source/README.md` and `docs/DIGITAL_TWIN_FREE_PIPELINE.md`.
- **Search Console verification:** no verified token is available; none was invented.
- **Production deployment:** not performed. PR #1 is open and unmerged.

## Run locally

```bash
npm ci
npm run dev        # local development server
npm run typecheck  # tsc --noEmit
npm run lint       # ESLint on src
npm test           # Vitest content/IA/SEO tests
npm run build      # typecheck + Vite production build
npm run preview    # serve the production build
npm run qa         # build + Playwright/axe/performance QA (needs Chromium)
```

Playwright browsers are installed once per machine with `npx playwright install chromium`. On this sandbox they were cached under the scratch directory; CI installs them with `npx playwright install --with-deps chromium`.

## Project map

```
index.html                  single-page content, metadata, structured data
src/main.ts                 lazy scene loading, nav, scroll spy, motion preferences
src/scene.ts                Three.js/WebGL2 environment, shaders, camera choreography
src/shaders.ts               custom membrane shader
src/style.css               design tokens, layout, responsive/reduced-motion rules
tests/content.test.ts       content, IA, metadata and structured-data tests
qa/verify.mjs               Playwright + axe + performance + screenshots + report.json
public/                     favicon, apple touch icon, OG image, robots, sitemap
assets-source/              Digital Twin intake, storyboard and Blender/GLB helpers
.github/workflows/ci.yml    typecheck, lint, test, build and browser QA
```

## Digital Twin blocker

The central presenter must eventually be the owner's realistic 3D Digital Twin. That work is blocked on:

1. Private reference photographs and written consent/rights (front, both three-quarters, profile if available, full body, hands, clothing).
2. Blender or an equivalent free authoring environment; Blender is not installed in this sandbox.
3. A modelling/rigging/animation review against the references before any integration.

No stock, generic or fictional human model will be substituted. Raw photographs stay private and are never committed. The free pipeline and intake checklist are documented in `assets-source/` and `docs/DIGITAL_TWIN_FREE_PIPELINE.md`.

## Budget and asset policy

Strict zero-paid-services policy: no paid APIs, generation credits, subscriptions, paid assets/plugins, hosted GPU services or GPU rental. All current code and assets are original or upstream open-source. Do not add private source photographs to this public repository. Record provenance and licences in `docs/ASSET_MANIFEST.md` before adding any asset.

## Release state

Work is on `feat/immersive-portfolio-foundation`. PR #1 is open and unmerged. Production deployment has not been performed, and no Google Search Console verification token was added. CI runs typecheck, lint, tests, build and browser QA on the branch.

## Documentation

- [Portfolio direction](docs/PORTFOLIO_DIRECTION_2027-01-01.md)
- [Digital Twin free pipeline](docs/DIGITAL_TWIN_FREE_PIPELINE.md)
- [Progress and verification record](docs/PORTFOLIO_PROGRESS.md)
- [QA evidence](docs/QA_EVIDENCE_2027-01-01.md)
- [Asset manifest](docs/ASSET_MANIFEST.md)
- [Documentation map](docs/README.md)
- [Initial audit](docs/PORTFOLIO_AUDIT_2027-01-01.md)