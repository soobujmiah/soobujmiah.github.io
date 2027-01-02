# QA Evidence — 2027-01-02

## Latest production verification

- Repository: `soobujmiah/soobujmiah.github.io`
- Production branch: `main`
- Production commit: `541cf700aad72923b6d029b804415be7bd201090`
- Workflow run: [53266284090](https://github.com/soobujmiah/soobujmiah.github.io/actions/runs/53266284090)
- Overall result: **success**
- Verification job: **success**
- GitHub Pages deployment job: **success**

### CI steps

The main push workflow completed successfully through:
- checkout and Node.js setup;
- `npm ci`;
- TypeScript typecheck;
- ESLint;
- content and architecture tests;
- production build;
- Playwright Chromium installation;
- Playwright browser QA;
- GitHub Pages configuration, artifact upload and deployment.

This is current CI and deployment evidence. It is not physical Android validation.

## Previously recorded browser QA evidence

The successful QA follow-up recorded:
- `npm run typecheck` — pass;
- `npm run lint` — pass;
- `npm test` — 11/11 pass;
- `npm run qa` — 107/107 pass after the mobile overflow fix;
- all ten routes returned HTTP 200 with correct locale and visible H1;
- route-specific title/description, canonical and hreflang;
- five navigation links and equivalent-language switch;
- zero 390 px horizontal overflow;
- zero axe-core violations and no browser runtime errors;
- four project cards, seven service cards and seven contact channels;
- Bangla mobile menu open/close via Escape;
- ten-entry sitemap with language alternates.

The exact CI run above is the authoritative latest production gate; earlier detailed test counts are retained as historical evidence from their respective runs.

## Lighthouse lab results

A previous live-homepage Lighthouse lab run recorded 100/100/100/100 for Performance, Accessibility, Best Practices and SEO on desktop and mobile emulation. Recorded metrics: desktop FCP 0.9 s, LCP 0.9 s, Speed Index 1.2 s, TBT 20 ms, CLS 0; mobile-emulation FCP 1.3 s, LCP 1.7 s, Speed Index 1.3 s, TBT 20 ms, CLS 0.

These results apply to the homepage in that lab run. They do not prove every route, real-device performance, GPU stability, thermal behaviour, battery use or final visual approval.

## Known limitations

- CI browser uses headless Chromium/SwiftShader, not the owner's physical Android GPU.
- Physical Android frame pacing, thermal, battery and touch-feel tests have not been performed.
- The Three.js scene chunk is approximately 620.78 kB (about 175 kB gzip) and remains lazy-loaded; Vite emits a chunk-size warning.
- No approved personal Digital Twin mesh, rig, animation or GLB exists.
- Google Search Console verification token is not present in repository evidence.
- HTTP 200 on public contact links does not establish owner control or identity correctness.
- Lighthouse results are lab measurements and not a guarantee of field performance.
