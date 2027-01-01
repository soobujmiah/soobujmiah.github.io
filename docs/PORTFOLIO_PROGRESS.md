# Portfolio Progress

**Active branch:** feat/immersive-portfolio-foundation
**Last fully verified implementation head:** 93950bcb2b4ac7c6e322983efd3ac1664669a672
**Current content revision:** f28fb20963a1877e570d27262d57939590ea8d6d — follow-up CI pending
**CI:** [Run 53197797147 — success](https://github.com/soobujmiah/soobujmiah.github.io/actions/runs/53197797147)
**Draft PR:** [#1](https://github.com/soobujmiah/soobujmiah.github.io/pull/1) — open, unmerged, draft.
**Release boundary:** no merge, production deployment, DNS or account-setting changes.
**Budget policy:** zero paid services, credits, subscriptions, paid assets or GPU rental.

## Milestone status

| Milestone | Status | Evidence / remaining work |
|---|---|---|
| M0 — Full repository audit | Complete for GitHub-visible repository state | Repository metadata, branches, PR, tree, source, dependencies, tests, CI, docs and asset pipeline inspected. See audit record. |
| M1 — Policy and architecture reconciliation | Implemented | Current direction and agent policy specify five English + five Bangla pages, separate Contact pages, personal Digital Twin and zero-paid constraints. Historical JAZARI/single-page specs are superseded. |
| M2 — 10-route static architecture | **CI verified** | Build generated all ten static HTML routes. Playwright returned HTTP 200 for every route and validated one H1, five navigation links and page metadata. |
| M3 — Bilingual content and language integrity | Expanded first-pass content; latest CI pending | About copy now has multiple paragraphs and seven service categories have detailed English/Bangla descriptions. Project summaries and UI labels remain locale-specific. Native-language editorial review is still required. |
| M4 — SEO and language alternates | **CI verified** | Ten canonical URLs, reciprocal en/bn/x-default alternates, route-specific title/description and a ten-entry sitemap were checked in browser QA. Search Console token remains unavailable; none was invented. |
| M5 — Cinematic environment and interaction | Foundation retained; responsive QA passed | Existing procedural Three.js/WebGL2 environment is reused as a background layer. It is not represented as a Digital Twin. Browser QA passed responsive overflow checks at 390, 834 and 1440 px for the tested routes. Physical-device performance remains unmeasured. |
| M6 — Personal Digital Twin | Blocked on private references and modelling toolchain | No mesh, rig, animation or GLB exists. Request private reference photos only when modelling is ready; do not commit raw photos to this public repository. |
| M7 — Tests and release QA | Previous revision CI verified; latest follow-up pending | GitHub Actions run 53197797147 passed typecheck, lint, 10 Vitest tests, production build and 97/97 Playwright/axe checks. A new service-description invariant was added; its 11-test CI run is pending. See docs/QA_EVIDENCE_2027-01-02.md for the last fully verified revision. |
| M8 — Merge and production deployment | Not authorised | PR #1 remains open/draft. No merge or deployment. |

## Changes made in the current continuation

- Added scripts/page-data.mjs as the shared bilingual page/project/contact data source.
- Added scripts/generate-pages.mjs to emit ten static HTML routes and a reciprocal hreflang sitemap after Vite build.
- Replaced the obsolete single-page HTML source with a static route template while retaining the existing procedural 3D environment foundation.
- Added responsive route-page, project-card, service-card and contact-channel styling.
- Updated the build command to run the static route generator.
- Replaced single-page Vitest assumptions with ten-route, locale, project, contact and SEO-generator invariants.
- Replaced old single-page Playwright checks with direct-route, locale, canonical/hreflang, sitemap, responsive and axe accessibility checks.
- Localized Bangla navigation state, page controls, project summaries, service labels and no-JavaScript fallback copy.
- Expanded About copy in both languages and added detailed descriptions for all seven service categories; added a dedicated bilingual service-description invariant.
- Corrected the accessible-name mismatch detected by the first browser QA run; the subsequent 97/97 run passed axe on all ten routes.
- No dependencies were added or removed. No paid service was used.

## Verification evidence

- Last complete CI run: 53197797147, commit 93950bcb2b4ac7c6e322983efd3ac1664669a672, conclusion success.
- Current follow-up revision: f28fb20963a1877e570d27262d57939590ea8d6d. CI is pending; the new service-description test must pass before the content expansion is marked verified.
- npm ci: passed; audit reported zero vulnerabilities.
- npm run typecheck: passed.
- npm run lint: passed.
- npm test: 10/10 passed.
- npm run build: passed; generated ten static routes and reciprocal language alternates.
- npm run qa: 97/97 passed.
- All ten routes returned HTTP 200, had the expected document language, route-specific canonical URL, three hreflang alternates, five navigation links and one H1.
- All ten routes passed axe accessibility with zero violations and had no browser runtime errors.
- Four project cards, seven service cards and seven contact channels passed their count checks.
- All ten routes passed mobile-width overflow checks at 390 px. Home, Projects, Services and Contact passed 834 px and 1440 px responsive overflow checks.
- Bangla mobile menu opened and closed with Escape.
- Sitemap contained ten routes and reciprocal English/Bangla alternates.
- The first post-implementation QA run failed on a label-content-name mismatch. Navigation and wordmark accessible-name handling was corrected; the subsequent 97/97 run passed.

## Limitations and open gates

- The 3D chunk remains approximately 620.45 kB (174.86 kB gzip); Vite emits the existing large-chunk warning. It is not yet optimised further.
- The CI browser uses headless Chromium/SwiftShader. No physical Android GPU, thermal, frame-rate or touch-feel validation has been performed.
- Lighthouse has not been run. No production deployment or live-host verification was performed.
- The personal Digital Twin has no mesh, rig, animation or GLB; private owner references are still required at the modelling stage.
- Search Console verification remains blocked because no owner-verified token was found.
- The content is a first-pass bilingual draft and requires editorial review, particularly service descriptions and project detail depth.

## Next actions

1. Expand and editorially review About, Projects and Services copy in both languages without inventing claims.
2. Review visual output and motion behaviour on a real Android device; inspect GPU/thermal cost before enabling heavy scene defaults.
3. Improve the development workflow so direct route URLs render in the local Vite development server, not only in generated production output.
4. Optimise or justify the 620 kB Three.js scene chunk with measured evidence.
5. Continue Digital Twin modelling only after private reference intake and free-toolchain checks.
6. Keep PR #1 open/draft; merge and deploy only after explicit owner approval.
