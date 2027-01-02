# QA Evidence — 2027-01-01

**Branch:** `feat/immersive-portfolio-foundation`
**Scope:** website foundation, procedural 3D environment, responsive layout, accessibility, fallback and reduced motion.
**Not in scope:** the personal Digital Twin (not built), real-device/mobile-GPU testing, Lighthouse CI, production deployment and Search Console verification.

## Environment

- Node.js v26.15.1, npm 12.2.2
- Chromium via Playwright (headless shell), SwiftShader/ANGLE software WebGL
- Linux container, ~3.8 GB RAM, no Blender, no physical device
- Playwright browsers cached locally; CI installs them with `--with-deps`

## Commands and results

| Check | Command | Result |
|---|---|---|
| Clean dependency install | `npm ci` | Pass, lockfile install completed |
| TypeScript | `npm run typecheck` (`tsc --noEmit`) | Pass, 0 errors |
| Lint | `npm run lint` (`eslint src`) | Pass, 0 errors/warnings |
| Content/IA/SEO tests | `npm test` (`vitest run`) | 20/20 pass |
| Production build | `npm run build` (`tsc` + `vite build`) | Pass; see sizes below |
| Browser QA | `npm run qa` | 40/40 pass, 0 failures |
| GLB validator | `python3 assets-source/scripts/validate_glb.py` | Script compiles; no valid model exists to validate yet |

Build output (`dist`):

```
dist/index.html              33.66 kB   (7.71 kB gzip)
dist/assets/index-*.css      24.12 kB   (5.81 kB gzip)
dist/assets/index-*.js        5.84 kB   (2.38 kB gzip)
dist/assets/scene-*.js      620.45 kB  (174.86 kB gzip)  [lazy Three.js chunk]
```

The build warns that the lazy scene chunk exceeds 500 kB. That is expected: it contains Three.js and is loaded after idle, not in the initial critical path. The initial app bundle stays at 5.84 kB.

## Browser QA matrix

`qa/verify.mjs` starts `vite preview`, observes console/page errors, layout shifts, LCP/CLS/load/transfer, checks semantics and anchors, runs axe-core, exercises the mobile menu and reduced-motion mode, then forces a WebGL failure to test the fallback. It writes `qa/report.json` and screenshots under `qa/screenshots/` (both git-ignored).

| Check | Desktop 1440×900 | Tablet 834×1112 | Mobile 390×844 |
|---|---|---|---|
| Console clean | pass | pass | pass |
| No page errors | pass | pass | pass |
| No horizontal overflow | pass (0 px) | pass (0 px) | pass (0 px) |
| 3D scene ready (WebGL2) | pass (`webgl`) | pass (`webgl`) | pass (`webgl`) |
| Semantic counts (1 H1, 5 sections, 4 projects, 7 services, 7 channels) | pass | pass | pass |
| Internal anchors resolve | pass | pass | pass |
| Anchor offset clears fixed header | pass (top 104 px) | pass (top 104 px) | pass (top 80 px) |
| Performance metrics recorded | pass | pass | pass |
| axe-core violations | 0 | 0 | 0 |
| Mobile menu opens / aria-expanded / Escape closes | — | — | pass |
| Reduced motion freezes animation, reveals content, no errors | pass | pass | pass |
| WebGL failure shows fallback, keeps content usable, no errors | pass | pass | pass |

Representative performance values from the report (headless, local, software WebGL — not a real-device benchmark):

| Viewport | LCP (ms) | CLS | Load (ms) | Transfer (KB) |
|---|---:|---:|---:|---:|
| Desktop | 124 | 0 | 34.0 | 180 |
| Tablet | 160 | 0 | 65.6 | 180 |
| Mobile | 132 | 0 | 48.9 | 180 |

LCP is dominated by the semantic hero text because the scene loads lazily; CLS is 0. Transfer is the initial HTML/CSS/JS payload, not the lazy 174.86 kB gzip scene chunk.

## Accessibility

- axe-core: 0 violations at 1440, 834 and 390 px.
- Semantic structure: one H1, five sections, four project rows with repository links, seven service groups, seven contact channels.
- Keyboard: skip link, focusable navigation/menu/links/buttons, Escape closes the mobile menu.
- Reduced motion: animation state frozen, content revealed, no page errors.
- No-WebGL fallback: designed panel, all five sections and content remain usable.
- The wordmark link's accessible name matches its visible text (no `label-content-name-mismatch`).

## Known limitations

- Headless Chromium with software WebGL is not equivalent to a physical mobile GPU or a real device. The 3D scene was confirmed ready, but frame rate, thermal behaviour and touch-specific feel were not measured on hardware.
- Lighthouse was not run; performance was measured with browser PerformanceObserver metrics (LCP, CLS, load, transfer). Add Lighthouse/CI budgets if required.
- The GLB validator is a container/consistency checker, not a full glTF validator. No model exists to validate yet.
- Search Console verification, production deployment and real-device testing remain outstanding.

## Reproduce

```bash
npm ci
npm run build
npx playwright install chromium
PLAYWRIGHT_BROWSERS_PATH=/workspace/hermes/cache/scratch/pw-browsers npm run qa
```

On a normal machine, omit `PLAYWRIGHT_BROWSERS_PATH` after `npx playwright install chromium`.