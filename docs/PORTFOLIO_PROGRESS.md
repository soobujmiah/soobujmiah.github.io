# Portfolio Progress

**Active branch:** `feat/immersive-portfolio-foundation`
**Latest implementation milestone:** M2 — static bilingual route foundation committed; CI validation pending.
**Draft PR:** [#1](https://github.com/soobujmiah/soobujmiah.github.io/pull/1) — open, unmerged, draft.
**Release boundary:** no merge, production deployment, DNS or account-setting changes.
**Budget policy:** zero paid services, credits, subscriptions, paid assets or GPU rental.

## Milestone status

| Milestone | Status | Evidence / remaining work |
|---|---|---|
| M0 — Full repository audit | Complete for GitHub-visible repository state | Repository metadata, branches, PR, tree, source, dependencies, tests, CI, docs and asset pipeline inspected. See audit record. |
| M1 — Policy and architecture reconciliation | Implemented | Current direction and agent policy specify 5 English + 5 Bangla pages, separate Contact pages, Digital Twin and zero-paid constraints. Historical JAZARI/single-page specs are superseded. |
| M2 — 10-route static architecture | Implemented in source; CI pending | Added route data and build generator. Build is configured to emit `/`, `/about/`, `/projects/`, `/services/`, `/contact/` and five `/bn/` equivalents as static HTML. |
| M3 — Bilingual content and language integrity | First-pass content implemented; editorial review pending | Locale-specific page copy, navigation, service labels, project summaries, skip link, menu labels and fallback text are authored. Brand names and technical identifiers remain as permitted exceptions. Review language quality before release. |
| M4 — SEO and language alternates | Implemented in generator; CI pending | Route-specific title/description/canonical, reciprocal `en`/`bn`/`x-default` alternates and ten-entry sitemap are generated. Search Console token remains unavailable; none was invented. |
| M5 — Cinematic environment and interaction | Existing procedural scene retained; route integration pending QA | Existing Three.js/WebGL2 environment is reused as a background layer. It is not represented as a Digital Twin. Validate mobile performance and visual balance. |
| M6 — Personal Digital Twin | Blocked on private references and modelling toolchain | No mesh, rig, animation or GLB exists. Request private reference photos only when modelling is ready; do not commit raw photos to this public repository. |
| M7 — Tests and release QA | Replaced for new architecture; CI pending | Vitest checks route/content invariants. Playwright/axe checks all ten routes, metadata, language switches, responsive overflow, menu behaviour and sitemap. No local run was possible in this session. |
| M8 — Merge and production deployment | Not authorised | PR #1 remains open/draft. No merge or deployment. |

## Changes made in the current continuation

- Added `scripts/page-data.mjs` as the shared bilingual page/project/contact data source.
- Added `scripts/generate-pages.mjs` to emit ten static HTML routes and a reciprocal hreflang sitemap after Vite build.
- Replaced the obsolete single-page HTML source with a static route template while retaining the existing procedural 3D environment foundation.
- Added responsive route-page, project-card, service-card and contact-channel styling.
- Updated the build command to run the static route generator.
- Replaced single-page Vitest assumptions with ten-route, locale, project, contact and SEO-generator invariants.
- Replaced old single-page Playwright checks with direct-route, locale, canonical/hreflang, sitemap, responsive and axe accessibility checks.
- Localized Bangla navigation state, page controls, project summaries, service labels and no-JavaScript fallback copy.
- No dependencies were added or removed. No paid service was used.

## Verification state

- Previous CI at commit `bf7845042a804ccb49f6804bd0e42e8b5ca752f5` passed, but it tested the superseded single-page implementation only.
- CI for the new route implementation has been triggered; its final result is pending.
- Local build, Vitest and Playwright were not run because a working local clone/runtime was unavailable. Do not treat source commits as test evidence.
- No physical Android GPU/thermal/touch testing, Lighthouse run, Digital Twin validation or production deployment has been performed.

## Next actions

1. Read the current GitHub Actions result; fix every failing typecheck, lint, test, build or browser QA step.
2. Inspect generated HTML and sitemap output through CI evidence; verify all ten routes return static content with correct locale metadata.
3. Review Bangla copy and English/Bangla language purity page by page.
4. Review Android-first layout and 3D performance; retain the procedural environment only where it improves content.
5. Continue Digital Twin modelling only after private reference intake and free-toolchain checks.
6. Keep PR #1 open/draft; merge and deploy only after explicit owner approval.
