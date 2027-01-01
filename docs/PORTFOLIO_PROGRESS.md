# Portfolio Progress

**Active branch:** `feat/immersive-portfolio-foundation`
**Audit baseline:** `68617f0cf57f0ff8f4bf195d2961ac0db2e501ae` (2027-01-02)
**Latest governance commits:** portfolio direction, agent policy, documentation map and refreshed audit were updated after the baseline audit.
**Draft PR:** [#1](https://github.com/soobujmiah/soobujmiah.github.io/pull/1) — open, unmerged, draft.
**Budget policy:** Zero paid services, credits, subscriptions, paid assets or GPU rental.

## Current milestone status

| Milestone | Status | Evidence / note |
|---|---|---|
| M0 — Full repository audit | Complete for GitHub-visible repository state | Inspected metadata/permissions, both branches, recursive feature tree (34 files), PR #1, compare state, source, docs, package/lock, tests, QA harness, CI, asset pipeline and current policy. See refreshed audit. |
| M1 — Policy and architecture reconciliation | Implemented; CI pending | Direction and AGENTS now specify 10 routes: 5 English + 5 Bangla, with Contact a separate page in each locale. Historical JAZARI/single-page docs explicitly superseded. |
| M2 — 10-route implementation | Not started | Existing site remains the old English single-page implementation. |
| M3 — Complete bilingual content | Not started | Existing English content can be selectively reused after review; Bangla content and strict locale separation are absent. |
| M4 — SEO and language alternates | Not started | Existing single canonical and one-URL sitemap are insufficient. No Search Console token found. |
| M5 — Cinematic environment and interaction refinement | Foundation exists; final review pending | Existing procedural Three.js/WebGL2 scene and shader are reusable; no Digital Twin is present. |
| M6 — Personal Digital Twin | Blocked on private references and modelling toolchain | No model, rig, animation or GLB in the public repository. Raw owner photos must remain private. |
| M7 — Final QA and release readiness | Not started for new architecture | Previous 20/20 tests and 40/40 browser checks apply only to the old single-page implementation. |
| M8 — Merge and production deployment | Not authorised | PR #1 remains draft/open. No merge, deployment, DNS or account-setting change. |

## Repository audit findings

- Default branch: `main`, head `413e9f8379697669fb0bf7505544ca0e851f9d5c`.
- Active branch: `feat/immersive-portfolio-foundation`, audited head `68617f0cf57f0ff8f4bf195d2961ac0db2e501ae`.
- Feature branch is 19 commits ahead and 0 behind `main`.
- PR #1 is open, draft and unmerged. GitHub reported it mergeable at audit time.
- Recursive feature tree contains 34 files. Existing source is a single 646-line HTML document, TypeScript scene/controller, a 1,836-line CSS file, tests, QA and docs.
- Latest observed CI run at the audited head passed typecheck, lint, tests, build and Playwright/axe QA. This does not verify the required bilingual architecture.
- Critical gap: current HTML and tests implement one English page with five sections, not the approved 10 route pages.
- Policy drift was found in older docs: single-page and JAZARI instructions conflicted with the later owner-approved bilingual/personal Digital Twin direction. The direction, AGENTS and docs map have now been reconciled.
- Existing 3D scene is procedural architecture only. No personal Digital Twin model, rig, animation or GLB exists.
- Existing SEO has no reciprocal hreflang map or 10-route sitemap. Search Console token was not found and must not be invented.
- No credentials or API tokens were observed in inspected source/configuration. No physical-device, Lighthouse or production deployment evidence exists.

## Work completed in this session

- Re-read repository instructions and current direction/progress.
- Inspected repository metadata, permissions, branches, PR state and branch comparison.
- Inspected the full recursive tree and reviewed source, package manifest, tests, QA, CI, asset scripts, pipeline, and documentation.
- Refreshed `docs/PORTFOLIO_AUDIT_2027-01-01.md` with the 2027-01-02 audit.
- Updated `docs/PORTFOLIO_DIRECTION_2027-01-01.md` to the approved 10-route bilingual architecture.
- Updated `AGENTS.md` and `docs/README.md` to prevent the superseded single-page/JAZARI instructions from being reused.
- No source implementation, dependency, deployment, merge or DNS changes have yet been made.
- A local clone attempt was unavailable because the execution environment could not resolve GitHub; repository inspection and documentation updates were performed through the connected GitHub integration.

## Next actions

1. Implement maintainable static routes for all 10 pages, with page-equivalent language switching and strict language integrity.
2. Replace obsolete single-page tests with route, locale, content, canonical/hreflang and sitemap assertions.
3. Add browser QA for every route at desktop/tablet/mobile and both locales.
4. Re-run CI and record exact results.
5. Continue visual/3D refinement without substituting a fake Digital Twin.
6. Request private reference photos only when the modelling stage is ready.
7. Keep PR #1 open/draft; do not merge or deploy without the required owner approval.
