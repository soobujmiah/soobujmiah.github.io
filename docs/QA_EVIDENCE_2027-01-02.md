# QA Evidence — 2027-01-02

## CI execution

- Repository: `soobujmiah/soobujmiah.github.io`
- Branch: `feat/immersive-portfolio-foundation`
- Commit: `8043947db4b309ae1a768368e635a99262a295fd`
- Workflow run: [53199124473](https://github.com/soobujmiah/soobujmiah.github.io/actions/runs/53198915387)
- Result: **success**
- Node.js: 22.x for project scripts; GitHub Actions JavaScript actions use Node 24-compatible releases.

## Command results

| Check | Result |
|---|---|
| `npm ci` | Pass |
| `npm run typecheck` | Pass |
| `npm run lint` | Pass |
| `npm test` | 11/11 pass |
| `npm run build` | Pass; ten static routes generated |
| `npm run qa` | 107/107 pass |

## Production route and SEO matrix

The browser QA opened each production route directly:

- English: `/`, `/about/`, `/projects/`, `/services/`, `/contact/`
- Bangla: `/bn/`, `/bn/about/`, `/bn/projects/`, `/bn/services/`, `/bn/contact/`

For all ten routes:
- HTTP status 200.
- Correct `html[lang]`.
- Non-empty route-specific title and description.
- Correct self-referencing canonical URL.
- Reciprocal `en`, `bn` and `x-default` hreflang alternates.
- Five navigation links and exactly one H1.
- Correct equivalent-language switch destination.
- No horizontal overflow at 390 px.
- axe-core: zero violations.
- No browser runtime errors.

Additional production checks:
- Projects page: exactly four project cards in approved order.
- Services page: exactly seven service cards with bilingual descriptions.
- Contact page: exactly seven approved contact channels.
- Home, Projects, Services and Contact: no horizontal overflow at 834 px and 1440 px.
- Bangla mobile navigation: opens and closes on Escape.
- Generated sitemap: ten URLs with reciprocal English/Bangla alternates.

## Vite development direct-route matrix

The QA harness also starts a Vite development server and requests all ten URLs directly, without first navigating from the home page.

All ten returned HTTP 200 with the expected `html[lang]` and H1:
- English: `/`, `/about/`, `/projects/`, `/services/`, `/contact/`
- Bangla: `/bn/`, `/bn/about/`, `/bn/projects/`, `/bn/services/`, `/bn/contact/`

The Vite middleware intercepts known page paths before the generic SPA fallback and uses the same shared route renderer as the production generator.

## Findings and fixes

- First production QA run reported a `label-content-name-mismatch` on all ten pages. Visible navigation/wordmark names were aligned; the subsequent axe run passed.
- First Vite development QA run returned HTTP 200 but generic SPA content for direct routes. A Vite middleware was added before fallback; the final run validated all ten direct routes.
- One intermediate diagnostic regex caused a QA script syntax error; it was corrected before the final successful run.

## Limitations

- CI uses headless Chromium with SwiftShader, not a physical Android GPU.
- No device frame-rate, thermal, battery or touch-feel results are claimed.
- No Lighthouse run or production-host test was performed.
- The 3D scene chunk is 620.45 kB (174.86 kB gzip) and still produces Vite's large-chunk warning.
- No Digital Twin mesh, rig, animation or GLB exists yet.
- QA verifies route rendering and structural/accessibility behaviour, not final visual design approval.


## Follow-up local verification and live Lighthouse audit

Environment: isolated hosted Linux sandbox, Node.js 22.22.1, Playwright Chromium installed under a writable sandbox-local cache. These are lab checks, not measurements from the owner's Android phone.

| Check | Result |
|---|---|
| `npm ci` | Pass; 0 reported vulnerabilities; two transitive Node engine warnings (minimum 22.22.2) |
| `npm run typecheck` | Pass |
| `npm run lint` | Pass |
| `npm test` | 11/11 pass |
| `npm run qa` | 107/107 pass after the mobile overflow fix |

Lighthouse was run against the live homepage (`https://soobujmiah.github.io/`):

| Category | Desktop | Mobile emulation |
|---|---:|---:|
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

| Metric | Desktop | Mobile emulation |
|---|---:|---:|
| First Contentful Paint | 0.9 s | 1.3 s |
| Largest Contentful Paint | 0.9 s | 1.7 s |
| Speed Index | 1.2 s | 1.3 s |
| Total Blocking Time | 20 ms | 20 ms |
| Cumulative Layout Shift | 0 | 0 |

The follow-up found a 1 px overflow on both Services routes at 390 px, caused by the rotated decorative orbit. The mobile `.route-visual` now clips its decorative overflow, and QA now requires exactly zero horizontal overflow. The full 107-check rerun passed.

The live homepage Lighthouse scores do not prove physical Android GPU performance, thermal stability, battery use, or final visual quality. The 620.78 kB (175.00 kB gzip) Three.js scene chunk remains lazy-loaded and still triggers Vite's bundle-size warning.
