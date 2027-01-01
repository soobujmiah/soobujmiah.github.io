# QA Evidence — 2027-01-02

## CI execution

- Repository: soobujmiah/soobujmiah.github.io
- Branch: feat/immersive-portfolio-foundation
- Commit: 1876f360a5c607f421fff08964d4984ac6dc13fb
- Workflow run: [53198114910](https://github.com/soobujmiah/soobujmiah.github.io/actions/runs/53197797147)
- Result: **success**
- Node.js: 22.24.0
- npm: 10.9.9

## Command results

| Check | Result |
|---|---|
| npm ci | Pass; 0 vulnerabilities reported |
| npm run typecheck | Pass |
| npm run lint | Pass |
| npm test | 11/11 pass |
| npm run build | Pass; ten static routes generated |
| npm run qa | 97/97 pass |

## Route and SEO matrix

The browser QA opened each route directly:

- English: /, /about/, /projects/, /services/, /contact/
- Bangla: /bn/, /bn/about/, /bn/projects/, /bn/services/, /bn/contact/

For all ten routes:
- HTTP status 200.
- Correct html[lang].
- Non-empty route-specific title and description.
- Correct self-referencing canonical URL.
- Reciprocal en, bn and x-default hreflang alternates.
- Five navigation links and exactly one H1.
- Correct equivalent-language switch destination.
- No horizontal overflow at 390 px.
- axe-core: zero violations.
- No browser runtime errors.

Additional checks:
- Projects page: exactly four project cards in approved order.
- Services page: exactly seven service cards.
- Contact page: exactly seven approved contact channels.
- Home, Projects, Services and Contact: no horizontal overflow at 834 px and 1440 px.
- Bangla mobile navigation: opens and closes on Escape.
- Generated sitemap: ten URLs with reciprocal English/Bangla alternates.

## Findings and fixes

The first route QA run reported label-content-name-mismatch on all ten pages. The visible wordmark and navigation landmark had overriding accessible names that did not match their visible labels. Those overriding labels were removed, the route generator was adjusted to preserve the locale-specific navigation, and the subsequent CI run passed axe on all ten routes.

## Additional content coverage

- About page contains expanded multi-paragraph professional/engineering approach content in both languages.
- Services page contains seven scoped, locale-specific descriptions; the content invariant checks both language entries.

## Limitations

- CI uses headless Chromium with SwiftShader, not a physical Android GPU.
- No device frame-rate, thermal, battery or touch-feel results are claimed.
- No Lighthouse run or production-host test was performed.
- The 3D scene chunk is 620.45 kB (174.86 kB gzip) and still produces Vite's large-chunk warning.
- No Digital Twin mesh, rig, animation or GLB exists yet.
- QA verifies route rendering and structural/accessibility behaviour, not final visual design approval.
