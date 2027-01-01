# Portfolio Progress

**Active branch:** `feat/immersive-portfolio-foundation`
**Latest site commit:** `e34621a` — feat: rebuild immersive portfolio with responsive 3D and QA assets
**Latest QA/CI commit:** `9f6611a` — test: add Playwright/axe QA harness and CI
**Draft PR:** [#1](https://github.com/soobujmiah/soobujmiah.github.io/pull/1) — open, not merged
**Budget policy:** Free/open-source only. No credits, paid APIs, subscriptions, paid assets or GPU rental.

## Milestones

| Milestone | Status | Evidence / note |
|---|---|---|
| M0 — Repository audit | Complete | Re-inspected branch, source, dependencies, docs and PR state. `main` was documentation-only; the feature branch contained the cinematic foundation. |
| M1 — Website foundation | Complete and verified | Five sections, four projects in order, seven services, seven channels, responsive layout, semantic HTML, metadata and reduced motion. |
| M2 — Immersive 3D environment | Complete for the environment scope | Existing procedural scene was improved, modularised and kept lazy; custom shader, per-project camera focus, mobile camera, DPR cap, pause/resume and WebGL fallback. The environment is not a Digital Twin. |
| M3 — Digital Twin | **Blocked** | No owner reference photographs and no Blender in the sandbox. Pipeline, intake checklist, storyboard and export/GLB helpers were added; no mesh, rig, animation, GLB or integration exists. |
| M4 — Content | Complete and verified | Four projects, seven service categories, Android app development distinct from device support, no fabricated credentials or placeholders. Public URLs checked HTTP 200 during the session. |
| M5 — Quality assurance | Complete for feasible checks | `npm ci`, typecheck, ESLint, 20/20 Vitest tests, production build and 40/40 Playwright+axe checks pass. Real-device, Lighthouse and a valid-GLB validation remain outstanding. |
| M6 — Documentation and release readiness | Documentation complete; PR description updated | README, AGENTS, docs map, asset manifest, Digital Twin pipeline, progress and QA evidence updated. PR #1 is open/draft and its description now records actual implementation, verification evidence and blockers. No merge and no deploy. |
| M7 — Production deployment | Not started / not permitted | No deployment, DNS, account setting or Search Console verification change was made. |

## Current state

- [x] Re-audited repository: `main` at `8b356db`-era documentation baseline; feature branch contained the cinematic scene foundation.
- [x] Confirmed repository ownership/push access and kept all work on the authorized feature branch.
- [x] Implemented exactly five semantic sections: Home, About, Projects, Services, Contact.
- [x] Added four projects in approved order with verified repository links and evidence/open-gaps notes.
- [x] Added seven service groups with Android app development separate from device support; Windows/Linux and office administration are scoped without repair/certification claims.
- [x] Added seven verified contact channels; no prohibited networks or private details.
- [x] Evolved the Three.js/WebGL2 environment: deterministic procedural architecture, custom GLSL membrane, four project artefacts, per-project camera focus, scroll-linked dolly/pan/orbit, mobile camera/lens, DPR cap, pause/resume, reduced-motion single frame and no-WebGL fallback.
- [x] Added lazy scene loading so the initial app bundle stays small; loader/fallback states handled.
- [x] Added responsive CSS, keyboard skip link, mobile menu with Escape close, scroll spy, focus handling and clear contrast.
- [x] Removed third-party font runtime dependency; system font stacks only.
- [x] Added content/IA/SEO/structured-data Vitest suite (20 tests).
- [x] Added Playwright + axe + performance + screenshot QA harness (`qa/verify.mjs`) and a CI workflow.
- [x] Added favicon, apple touch icon, OG image, robots.txt and sitemap.xml.
- [x] Added Digital Twin pipeline assets: private intake guide, storyboard, Blender export helper and GLB validator. No model assets.
- [x] Updated README, AGENTS, docs map, asset manifest, Digital Twin pipeline and this progress record.

## Changed paths

- `index.html`, `src/main.ts`, `src/scene.ts`, `src/shaders.ts`, `src/style.css`
- `package.json`, `package-lock.json`, `vitest.config.ts`, `eslint.config.js`, `.gitignore`
- `tests/content.test.ts`, `qa/verify.mjs`, `.github/workflows/ci.yml`
- `public/favicon.svg`, `public/apple-touch-icon.png`, `public/og-image.png`, `public/robots.txt`, `public/sitemap.xml`
- `assets-source/README.md`, `assets-source/references/README.md`, `assets-source/storyboards/home-awakening.md`, `assets-source/scripts/blender/export_gltf.py`, `assets-source/scripts/validate_glb.py`
- `README.md`, `AGENTS.md`, `docs/README.md`, `docs/ASSET_MANIFEST.md`, `docs/DIGITAL_TWIN_FREE_PIPELINE.md`, `docs/QA_EVIDENCE_2027-01-01.md`, `docs/PORTFOLIO_PROGRESS.md`

## Verification evidence

| Check | Command | Result |
|---|---|---|
| Dependency install | `npm ci` | Pass; lockfile install completed |
| TypeScript | `npm run typecheck` | Pass, 0 errors |
| Lint | `npm run lint` (`eslint src`) | Pass, 0 errors/warnings |
| Content/IA/SEO tests | `npm test` | 20/20 pass |
| Production build | `npm run build` | Pass |
| Browser/axe/performance QA | `npm run qa` | 40/40 pass, 0 failures |

Build sizes:

```
dist/index.html              33.66 kB   (7.71 kB gzip)
dist/assets/index-*.css      24.12 kB   (5.81 kB gzip)
dist/assets/index-*.js        5.84 kB   (2.38 kB gzip)
dist/assets/scene-*.js      620.45 kB  (174.86 kB gzip)  [lazy Three.js chunk]
```

The lazy scene chunk exceeds Vite's 500 kB warning because it contains Three.js; it is not in the initial critical path. Initial app JS remains 5.84 kB.

Browser QA results:

- Desktop/tablet/mobile: console clean, no page errors, no horizontal overflow, semantic counts `1 H1 / 5 sections / 4 projects / 7 services / 7 channels`, anchors resolve, anchor offset clears the fixed header (104/104/80 px).
- axe-core: 0 violations at all three viewports.
- Mobile menu opens, `aria-expanded="true"`, and closes on Escape.
- Reduced motion freezes animation, reveals content and produces no page errors.
- Forced WebGL failure shows the designed fallback and keeps all sections/content usable without page errors.
- Performance (headless, software WebGL, not a real-device benchmark): LCP 124/160/132 ms, CLS 0, load 34/65.6/48.9 ms, transfer 180 KB.

## Limitations and blockers

- **Digital Twin:** blocked on private reference photographs and written consent/rights, plus a Blender/free authoring environment. Blender is not installed in the sandbox. No model, rig, animation or GLB exists; the site explicitly says so.
- **Search Console:** no verified token in the repository; none was invented. Verification/deployment not performed.
- **Production:** not deployed; PR #1 is open and unmerged.
- **Environment:** headless Chromium with software WebGL is not a physical mobile GPU; frame rate/thermal/touch feel were not measured. Lighthouse was not run; native PerformanceObserver metrics were used instead.
- **GLB validator:** syntax-checked, but no valid model exists to exercise it. It is a container/consistency checker, not a full glTF validator.
- **No real-device or Lighthouse CI** evidence yet.

## Next actions

1. Owner supplies private reference photographs and written consent/rights; then run M0–M5 of the Digital Twin pipeline and inspect the result visually.
2. If desired, recover the Search Console verification token from the owner's authoritative source and add it only then.
3. Owner reviews PR #1; merge only with explicit approval, and deploy only with separate explicit approval.
4. Optional: add Lighthouse/performance budgets and real-device/physical-GPU testing before calling the experience production-ready.