# Repository Audit — Refreshed 2027-01-02

## Scope and method

Read-only audit of public repository `soobujmiah/soobujmiah.github.io` using the connected GitHub integration. Inspected repository metadata and permissions, default branch, both branch refs, recursive feature-branch tree, PR #1 metadata, compare status, current source files, tests, package manifests, CI workflow, asset pipeline and current direction/progress documents.

No repository files were changed during this audit. No local build, browser automation, deployment, DNS, account setting or production operation was performed as part of the audit.

## Repository state

- Default branch: `main`.
- Active implementation branch: `feat/immersive-portfolio-foundation`.
- Feature branch head at audit: `68617f0cf57f0ff8f4bf195d2961ac0db2e501ae`.
- `main` head at audit: `413e9f8379697669fb0bf7505544ca0e851f9d5c`.
- Feature branch is 19 commits ahead and 0 behind `main`.
- PR #1 is open, draft, mergeable according to GitHub metadata, and not merged.
- The repository is public, not archived; connected GitHub permissions include push/admin.
- Recursive feature-branch tree contains 34 files across source, docs, assets, tests and CI. No personal model/GLB is present.
- Latest observed CI run (2027-01-01) completed successfully. This is evidence for the old single-page implementation only.

## Architecture and policy findings

1. **Critical IA drift:** implementation is one English single-page document with five sections. The latest owner-approved requirement is 10 route pages: English `/`, `/about/`, `/projects/`, `/services/`, `/contact/` and Bangla `/bn/`, `/bn/about/`, `/bn/projects/`, `/bn/services/`, `/bn/contact/`. Contact must be its own page in both languages.
2. **Language integrity gap:** current HTML is English only; there is no Bangla route, no page-equivalent language switch, no `hreflang` route map, and no locale-specific SEO metadata.
3. **Governance drift:** earlier `AGENTS.md` and direction text still required one single-page five-section site. Earlier JAZARI master prompt and production spec conflicted with the later owner-approved personal Digital Twin. These documents must be explicitly superseded to prevent agent regression.
4. **Tests are coupled to obsolete IA:** `tests/content.test.ts` expects five sections in one HTML file; `qa/verify.mjs` tests one page and five sections. Both need replacement/extension for all 10 routes and locale purity.
5. **Source structure:** existing implementation is a single 646-line `index.html`, `src/main.ts` (225 lines), `src/scene.ts` (615 lines), `src/shaders.ts`, and a 1,836-line `src/style.css`. The scene is lazy-loaded and procedural; it is an environment, not a Digital Twin.
6. **Build/toolchain:** Vite 7, TypeScript 5.9, Three.js 0.182, GSAP 3.14, Vitest 5, Playwright 1.66, axe-core and ESLint 10 are pinned/ranged in `package.json`/lockfile. Existing scripts cover typecheck, lint, tests, build and browser QA.
7. **CI:** `.github/workflows/ci.yml` runs npm ci, typecheck, lint, Vitest, build, installs Playwright Chromium and runs browser QA. Latest observed run passed.
8. **Assets and privacy:** current favicon/OG/touch assets are present. No personal source photos or GLB exist. The reference intake correctly prohibits raw personal photos in the public repo.
9. **SEO gap:** existing metadata is only for the English home page; no 10-route canonical/hreflang/sitemap implementation. Search Console verification token is absent; must not be fabricated.
10. **Release controls:** PR #1 remains draft/open. No merge or production deployment was performed. Do not merge or deploy without the required explicit owner authorisation.

## Security and maintainability observations

- No credentials or API tokens were observed in the inspected source/configuration files.
- No third-party runtime font fetch is configured.
- Public contact destinations and project links are explicit in the current HTML and should be retained only after revalidation.
- The current CI workflow uses third-party GitHub Actions by major tags (`actions/checkout@v4`, `actions/setup-node@v4`); pinning immutable SHAs is a separate supply-chain hardening task, not a prerequisite for IA migration.
- The 3D scene chunk is larger than Vite's 500 kB warning threshold but lazy-loaded; previous build evidence reports 174.86 kB gzip. Re-measure after migration.
- No Lighthouse, physical-device GPU, thermal, touch-feel or real-device performance evidence is available.

## Audit verdict

**Foundation exists; approved portfolio is not yet implemented.** The existing branch is a useful, tested engineering baseline, but it does not satisfy the latest bilingual 10-route architecture. The old QA evidence must not be represented as verification of the final site.

## Implementation order

1. Make the current direction authoritative in agent instructions and docs.
2. Introduce a maintainable route/content architecture for all 10 pages.
3. Implement complete English and Bangla page content with strict language integrity.
4. Add page-paired language switching, canonical URLs, hreflang and a 10-URL sitemap.
5. Replace obsolete single-page tests and expand Playwright/axe checks across all routes.
6. Refine the cinematic 3D environment and mobile interaction without faking the Digital Twin.
7. Request private Digital Twin references only when the modelling stage is ready.
8. Re-run CI and review the evidence. Keep PR #1 open/draft; no merge/deploy in this workstream.
