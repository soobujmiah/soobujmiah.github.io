# QA Evidence — 2027-01-02

## Latest production gate

- Repository: `soobujmiah/soobujmiah.github.io`
- Production branch: `main`
- Production commit: `4eadb552e4e7714922c856729f1cad004da4a0ee`
- Workflow: [Run 53292206921](https://github.com/soobujmiah/soobujmiah.github.io/actions/runs/53292206921)
- Verification job: **success**
- GitHub Pages deployment job: **success**

### CI steps

The latest main push completed successfully through:
- checkout and Node.js setup;
- `npm ci`;
- TypeScript typecheck;
- ESLint;
- content and architecture tests;
- production build;
- Playwright Chromium installation;
- Playwright browser QA;
- GitHub Pages configuration, artifact upload and deployment.

No physical Android GPU/thermal test is implied by this CI result.

## Public deployment inspection

A read-only browser inspection after deployment observed:

- English homepage `/`: HTTP 200, `lang="en"`, expected title and visible H1.
- Bengali homepage `/bn/`: HTTP 200, `lang="bn"`, visible Bengali H1.
- All ten sitemap routes were present. English and Bangla About, Projects, Services and Contact pages loaded with expected language and visible H1.
- About pages each rendered eight numbered professional experience entries.
- Projects pages each rendered four cards (Ternux, ADT, DroidNux, Songjog), each with a repository link and a separate evidence/documentation link.
- Sitemap `/sitemap.xml`: HTTP 200, ten bilingual routes.
- Google Search Console meta tag: exactly one occurrence in homepage head, with the exact saved owner token.
- Google verification file `/google7974d87a16aa1b38.html`: HTTP 200 and exact expected verification text.

Public-site inspection verifies route availability, rendered text and link destinations. It does not independently verify employment with the listed organisations or complete Search Console account-side property verification.

## Previously recorded QA and Lighthouse evidence

A successful follow-up QA recorded:
- `npm run typecheck` — pass;
- `npm run lint` — pass;
- `npm test` — 11/11 pass;
- `npm run qa` — 107/107 pass after the mobile overflow fix;
- zero 390 px horizontal overflow;
- zero axe-core violations and no browser runtime errors.

A previous live-homepage Lighthouse lab run recorded 100/100/100/100 for Performance, Accessibility, Best Practices and SEO on desktop and mobile emulation. Recorded metrics: desktop FCP 0.9 s, LCP 0.9 s, Speed Index 1.2 s, TBT 20 ms, CLS 0; mobile-emulation FCP 1.3 s, LCP 1.7 s, Speed Index 1.3 s, TBT 20 ms, CLS 0.

These are historical lab results for the homepage, not fresh per-route measurements or physical-device evidence.

## Known limitations

- CI browser uses headless Chromium, not the owner's physical Android GPU.
- Physical Android frame pacing, thermal, battery and touch-feel tests have not been performed.
- The Three.js scene chunk is approximately 620.78 kB (about 175 kB gzip) and remains lazy-loaded; Vite emits a chunk-size warning. Optimisation should follow profiling.
- No approved personal Digital Twin mesh, rig, animation or GLB exists.
- Search Console verification artifacts are live, but dashboard-side property verification is not claimed.
- Public URL reachability does not independently establish profile ownership or employer verification.
