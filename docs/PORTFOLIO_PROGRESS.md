# Portfolio Progress — Current State

**Last reconciled:** 2027-01-02  
**Repository:** `soobujmiah/soobujmiah.github.io`  
**Production:** https://soobujmiah.github.io/  
**Production branch:** `main`  
**Production commit before current documentation audit:** `541cf700aad72923b6d029b804415be7bd201090`  
**Latest production workflow:** [Run 53266284090 — verification and deployment succeeded](https://github.com/soobujmiah/soobujmiah.github.io/actions/runs/53266284090)  
**Merged PRs:** #1, #2, #4, #5, #6. **PR #3:** closed, superseded historical blockout documentation.  
**Budget:** zero paid services, credits, subscriptions, paid assets or GPU rental.

## Executive status

The bilingual portfolio foundation is live. The current main-branch push completed typecheck, lint, content/architecture tests, production build, Playwright browser QA and GitHub Pages deployment successfully. This does not mean the full owner-approved creative project is finished: editorial/contact review, Digital Twin reconstruction, physical Android testing and final visual approval remain open.

## Milestones

| Milestone | Status | Evidence / remaining work |
|---|---|---|
| M0 — Repository and policy audit | In progress | GitHub-visible repository, source, dependencies, tests, CI, deployment and documentation are being reconciled. Physical owner environment is not being modified. |
| M1 — Ten-route bilingual architecture | Deployed / CI passed | Five English and five Bangla routes; direct-route, locale, canonical/hreflang and sitemap checks are in CI. |
| M2 — Content and editorial quality | Implemented; review open | First-pass copy exists. Native-language editorial review, factual experience review and exact public contact destination/ownership validation remain. |
| M3 — Cinematic website environment | Deployed; lab QA passed | Lazy-loaded Three.js/WebGL2 procedural environment, responsive layouts, reduced-motion and fallback support. This is not the Digital Twin. |
| M4 — Personal Digital Twin | Blocked at full reconstruction | MediaPipe is a capture/landmark foundation only. No approved realistic head/body model, rig, animation or GLB exists. |
| M5 — GLB validation and integration | Not started | Depends on an owner-approved realistic model and validated asset. |
| M6 — CI and Pages deployment | Passed for current production commit | Run 53266284090: verification job and GitHub Pages deployment job both succeeded. |
| M7 — Physical Android acceptance | Not run | GPU/frame pacing, thermal, battery, touch and real-device visual checks have not been performed. |

## Route inventory

- English: `/`, `/about/`, `/projects/`, `/services/`, `/contact/`.
- Bangla: `/bn/`, `/bn/about/`, `/bn/projects/`, `/bn/services/`, `/bn/contact/`.
- Project order: Ternux, ADT, DroidNux, Songjog. LAI is excluded from public portfolio content.

## Verified evidence

- PR #6 merged at `541cf700aad72923b6d029b804415be7bd201090`; its own PR verification passed before merge.
- Main push workflow [53266284090](https://github.com/soobujmiah/soobujmiah.github.io/actions/runs/53266284090) completed successfully. Verification steps: dependency install, TypeScript typecheck, lint, content/architecture tests, production build, Playwright Chromium install and browser QA. Deployment steps: Pages configuration, artifact upload and GitHub Pages deploy — all passed.
- Earlier follow-up QA: `npm run typecheck`, `npm run lint`, `npm test` (11/11), `npm run qa` (107/107).
- Earlier live-homepage Lighthouse lab audit: desktop and mobile emulation each scored 100 in Performance, Accessibility, Best Practices and SEO. These are historical lab measurements, not a guarantee for every route/device and not physical Android evidence.
- 390 px Services overflow was fixed and the mobile QA assertion was tightened to zero overflow.
- Three.js scene chunk is approximately 620.78 kB (about 175 kB gzip), lazy-loaded; Vite still reports a chunk-size warning. Optimisation should follow profiling, not speculative refactoring.
- Contact/project URLs previously returned HTTP 200. That proves reachability only, not that the account is owner-controlled or the profile content is correct.

## Digital Twin feasibility and decision

- MediaPipe Face Landmarker Android can support local landmark/expression capture; it does not create a complete textured head or full-body mesh.
- STFR is not viable on the current Android/ARM64-only, no-GPU-rental path because its documented pipeline depends on CUDA and a high-end NVIDIA GPU.
- DECA/EMOCA licensing is not cleared for public/commercial portfolio output; Face3Dv3 licensing/build provenance is unresolved.
- No free, end-to-end, commercially cleared Android/ARM64 reconstruction pipeline has been verified.
- Do not integrate the rejected procedural blockout, stock avatar, fictional robot or photo plane as the owner's Digital Twin.
- Next technical route: private local capture/landmark prototype, followed by a separately validated and legally compatible head-template/multi-view geometry stage. The capture prototype is not the finished model.
- Raw reference photos remain private and must never enter this public repository.

## Remaining work — release checklist

1. Reconcile every repository document with the current direction and actual main/production state; archive conflicting historical instructions.
2. Audit and refine all ten pages for native-language quality, factual accuracy, consistent project/service descriptions and visual hierarchy.
3. Verify each public contact destination and confirm owner-controlled identities; do not infer ownership from HTTP 200.
4. Check current sitemap/robots, metadata, canonical/hreflang and social preview assets on the deployed site.
5. Preserve Google Search Console verification only when the exact owner-verified token is available; none is currently recorded.
6. Continue free/open-source Digital Twin feasibility/prototype work; stop at genuine hardware/licence/input blockers rather than fabricating a model.
7. Once approved model exists, validate topology, normals, UVs, materials, skeleton, animation clips, bounds and payload, then integrate.
8. Perform physical Android GPU, frame pacing, thermal, battery and touch testing.
9. Re-run CI and production route checks after any code/content changes; deploy only after successful required verification.

## Operating constraints

- Keep Termux/Ternux and the owner's Linux/device configuration unchanged. No installs, permission changes, service restarts or configuration changes.
- Prefer current ChatGPT/GitHub workflow. Request owner-side commands only when a concrete tool or device dependency cannot be accessed here.
- No paid APIs, credits, subscriptions, paid assets/plugins, hosted GPUs or GPU rental.
- Never publish raw personal photographs, secrets, tokens or private contact data.
- Distinguish CI/lab verification from physical-device verification. No unsupported "complete" or "verified" claims.
