# Portfolio Progress

**Active branch:** `feat/immersive-portfolio-foundation`
**Latest CI-verified code head:** `8043947db4b309ae1a768368e635a99262a295fd`
**CI:** [Run 53199124473 — success](https://github.com/soobujmiah/soobujmiah.github.io/actions/runs/53198915387)
**Draft PR:** [#1](https://github.com/soobujmiah/soobujmiah.github.io/pull/1) — open, unmerged, draft.
**Release boundary:** no merge, production deployment, DNS or account-setting changes.
**Budget policy:** zero paid services, credits, subscriptions, paid assets or GPU rental.

## Milestone status

| Milestone | Status | Evidence / remaining work |
|---|---|---|
| M0 — Full repository audit | Complete for GitHub-visible repository state | Repository metadata, branches, PR, tree, source, dependencies, tests, CI, docs and asset pipeline inspected. See audit record. |
| M1 — Policy and architecture reconciliation | Implemented | Current direction specifies five English + five Bangla pages, separate Contact pages, personal Digital Twin and zero-paid constraints. Historical JAZARI/single-page specs are superseded. |
| M2 — Ten-route static and development architecture | **CI verified** | Build generated ten static HTML routes. Playwright returned HTTP 200 for every production route and every direct Vite development route, with correct locale and H1. |
| M3 — Bilingual content and language integrity | First-pass content implemented; editorial review pending | Locale-specific copy, navigation, detailed seven-service descriptions, project summaries, skip link, menu labels and fallback text are present. A native-language editorial pass is still required. |
| M4 — SEO and language alternates | **CI verified** | Ten canonical URLs, reciprocal `en`/`bn`/`x-default` alternates, route-specific title/description and a ten-entry sitemap were checked in browser QA. Search Console token remains unavailable; none was invented. |
| M5 — Cinematic environment and interaction | Foundation retained; responsive QA passed | Existing procedural Three.js/WebGL2 environment is reused as a background layer. It is not represented as a Digital Twin. Headless responsive checks passed; physical-device performance remains unmeasured. |
| M6 — Personal Digital Twin | Blocked on private references and modelling toolchain | No mesh, rig, animation or GLB exists. Request private reference photos only when modelling is ready; do not commit raw photos to this public repository. |
| M7 — Tests and release QA | **CI verified** | GitHub Actions run 53199124473 passed typecheck, lint, 11 Vitest tests, production build and 107/107 Playwright/axe checks. See `docs/QA_EVIDENCE_2027-01-02.md`. |
| M8 — Merge and production deployment | Not authorised | PR #1 remains open/draft. No merge or deployment. |

## Changes made in the latest continuation

- Added `scripts/page-data.mjs` as the shared bilingual page/project/contact/service data source.
- Added `scripts/render-route.mjs` as the shared HTML renderer for production generation and development requests.
- Added `scripts/generate-pages.mjs` to emit ten static HTML routes and a reciprocal hreflang sitemap after Vite build.
- Added Vite development middleware that renders direct bilingual URLs before the SPA fallback.
- Replaced the obsolete single-page HTML source with a static route template while retaining the existing procedural 3D environment foundation.
- Added responsive route-page, project-card, service-card and contact-channel styling.
- Updated the build command to run the static route generator.
- Replaced single-page Vitest assumptions with ten-route, locale, project, contact, service and SEO invariants.
- Expanded Playwright/axe QA to check both production routes and all ten direct Vite development routes.
- Localized Bangla navigation state, page controls, project summaries, service labels and no-JavaScript fallback copy.
- Expanded About copy in both languages and added detailed descriptions for all seven service categories.
- Corrected accessible-name mismatch and direct-route rendering defects discovered by browser QA.
- Updated GitHub Actions `checkout` and `setup-node` to Node 24-compatible releases.
- No application dependencies were added or removed. No paid service was used.

## Verification evidence

- CI run: 53199124473, commit 8043947db4b309ae1a768368e635a99262a295fd, conclusion success. The latest job record confirms every step completed successfully, including install, typecheck, lint, Vitest, production build and Playwright/axe QA.
- `npm ci`: passed.
- `npm run typecheck`: passed.
- `npm run lint`: passed.
- `npm test`: 11/11 passed.
- `npm run build`: passed; generated ten static routes and reciprocal language alternates.
- `npm run qa`: 107/107 passed.
- All ten production routes returned HTTP 200, had the expected document language, route-specific canonical URL, three hreflang alternates, five navigation links and one H1.
- All ten production routes passed axe accessibility with zero violations and had no browser runtime errors.
- All ten direct Vite development routes returned HTTP 200 with the correct locale and page heading.
- Four project cards, seven service cards and seven contact channels passed their count checks.
- All ten production routes passed mobile-width overflow checks at 390 px. Home, Projects, Services and Contact passed 834 px and 1440 px responsive overflow checks.
- Bangla mobile menu opened and closed with Escape.
- Sitemap contained ten routes and reciprocal English/Bangla alternates.
- The first development-route QA exposed that Vite's SPA fallback returned generic content. Middleware was added ahead of fallback and all ten direct-route checks passed in the final CI run.
- The first middleware QA iteration had an invalid diagnostic regex; corrected before the final successful run.

## Limitations and open gates

- The 3D chunk remains approximately 620.45 kB (174.86 kB gzip); Vite emits the existing large-chunk warning. Optimisation requires measured profiling.
- CI uses headless Chromium/SwiftShader. No physical Android GPU, thermal, frame-rate, battery or touch-feel testing has been performed.
- Lighthouse has not been run. No production deployment or live-host verification was performed.
- The personal Digital Twin has no mesh, rig, animation or GLB; private owner references are still required at the modelling stage.
- Search Console verification remains blocked because no owner-verified token was found.
- The content is a first-pass bilingual draft and requires native-language editorial review, especially About, project detail depth and service wording.

## Current repository state (checked 2027-01-02)

- Latest feature branch head: `8043947db4b309ae1a768368e635a99262a295fd`.
- Latest CI run 53199124473: success; all workflow steps completed successfully.
- PR #1: open, draft, unmerged; GitHub reports mergeable.
- Branch comparison: feature branch is 74 commits ahead and 2 commits behind `main`. The two base-branch commits are the previously documented temporary add/revert incident; the current `main` tree has no net file changes from that incident. Do not force-push or rewrite history.
- No production deployment has been made.

## Next actions

1. Editorially review About, Projects and Services copy in both languages without inventing claims.
2. Review visual output and motion behaviour on a real Android device; inspect GPU/thermal cost before enabling heavy scene defaults.
3. Profile the Three.js scene chunk and reduce initial visualisation cost only where measurements justify it.
4. Add page-specific project evidence and clearly scoped case-study detail without fabricated metrics or delivery claims.
5. Continue Digital Twin modelling only after private reference intake and free-toolchain checks.
6. Keep PR #1 open/draft; merge and deploy only after explicit owner approval.
