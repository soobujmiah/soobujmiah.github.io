# Portfolio Progress

**Production:** https://soobujmiah.github.io/
**Production branch:** `main`
**Production commit:** `032495ab553c4908b2d49883876f175d34558a72`
**Latest production workflow:** [Run 53264998916 — success](https://github.com/soobujmiah/soobujmiah.github.io/actions/runs/53264998916)
**Merged PRs:** [#1 foundation](https://github.com/soobujmiah/soobujmiah.github.io/pull/1), [#2 Pages deployment](https://github.com/soobujmiah/soobujmiah.github.io/pull/2), [#4 mobile overflow and QA evidence](https://github.com/soobujmiah/soobujmiah.github.io/pull/4), [#5 Android face reconstruction feasibility](https://github.com/soobujmiah/soobujmiah.github.io/pull/5)
**Superseded open PR:** [#3 — historical Digital Twin blockout documentation](https://github.com/soobujmiah/soobujmiah.github.io/pull/3). Its old progress claims must not be treated as current.
**Budget:** zero paid services, credits, subscriptions, paid assets or GPU rental.

## Current milestone status

| Milestone | Status | Evidence / remaining work |
|---|---|---|
| M0 — Repository and policy audit | Complete for GitHub-visible repository state | Main branch, repository metadata, source, dependencies, tests, CI, docs and deployment configuration inspected. |
| M1 — Bilingual page architecture | **Deployed and CI-verified** | Exactly ten routes: Home, About, Projects, Services and Contact in English and Bangla. |
| M2 — Content, locale integrity and SEO | Implemented; final editorial review remains | Locale-specific content, titles/descriptions, canonical URLs, reciprocal hreflang and ten-entry sitemap. Verify copy and public contact destinations before calling editorial review complete. |
| M3 — Cinematic environment | Deployed; lab QA passed | Lazy-loaded Three.js/WebGL2 environment, reduced-motion/fallback support and responsive layout. Lighthouse homepage lab scores: 100 in all four categories on desktop and mobile emulation. Physical Android performance remains unmeasured. |
| M4 — Digital Twin reconstruction | **Blocked at production-quality reconstruction** | Hosted procedural blockout was rejected for poor likeness. MediaPipe is selected only for capture/landmarks; it is not a complete head reconstruction. No approved personal head GLB exists in the public repository. |
| M5 — GLB validation and website integration | Not started for an approved model | Requires a realistic owner-approved head/body model and validated GLB. Do not integrate the rejected blockout. |
| M6 — Production QA and deployment | **Current production CI and deployment passed** | Latest main push run 53264998916: typecheck, lint, content/architecture tests, production build, Playwright browser QA and GitHub Pages deployment all succeeded. Earlier local QA evidence: 107/107 checks. |

## Production route inventory

All ten approved routes are deployed:

- English: `/`, `/about/`, `/projects/`, `/services/`, `/contact/`
- Bangla: `/bn/`, `/bn/about/`, `/bn/projects/`, `/bn/services/`, `/bn/contact/`

The ten routes were checked after deployment for HTTP 200, correct locale and visible main content/H1. The public project order is Ternux, ADT, DroidNux, Songjog. LAI is excluded from public portfolio content.

## Verification evidence

- PR #4 merged at `49460389efddaf325d2fcf41db41d67c0eabfcf3`; PR #5 merged at `032495ab553c4908b2d49883876f175d34558a72`.
- Latest push workflow 53264998916 completed successfully. Its verification job passed TypeScript typecheck, lint, content/architecture tests, production build and Playwright browser QA. The GitHub Pages deployment job also completed successfully.
- Previously recorded local checks: `npm run typecheck`, `npm run lint`, `npm test` (11/11), `npm run qa` (107/107).
- Previously recorded live-homepage Lighthouse lab scores: desktop and mobile emulation each Performance 100, Accessibility 100, Best Practices 100 and SEO 100. These are not physical-device benchmarks.
- Services-page 1 px overflow was fixed; Playwright assertion now requires exactly zero horizontal overflow.
- Scene chunk is approximately 620.78 kB (175 kB gzip), lazy-loaded. Vite emits a chunk-size warning. Do not refactor without profiling evidence.
- Public contact and project URLs were checked for HTTP reachability; this does not prove ownership or validate profile contents.

## Digital Twin feasibility decision

- Google MediaPipe Face Landmarker Android is suitable as a private local capture/landmark foundation: 478 estimated 3D landmarks, 52 blendshapes and facial transformation matrices. It does not generate a complete head, scalp, ears, rear-head geometry or a watertight textured production mesh.
- STFR is not viable for the current Android/ARM64-only, no-GPU-rental path: its documented pipeline requires CUDA, COLMAP, 2DGS, tiny-cuda-nn, DAViD and Wrap registration, with an RTX 3090 runtime estimate.
- DECA and EMOCA have non-commercial research restrictions; they are not cleared for public/commercial portfolio output.
- Face3Dv3 has no declared licence in GitHub metadata and no current build validation.
- No free, end-to-end, commercially cleared Android/ARM64 reconstruction pipeline has been verified. Do not invent a model or use another generic procedural stand-in.
- Next viable technical work: implement a private local capture/landmark prototype, then evaluate or implement a separate legally compatible head-template/multi-view geometry stage. The capture prototype must not be called the finished Digital Twin.
- Raw personal reference photographs must remain private and must never be committed to this public repository.

## Remaining portfolio work

1. Final native-language editorial review of all ten routes.
2. Verify exact public contact destinations and owner-controlled identities.
3. Preserve Google Search Console verification only if the exact owner-verified token is supplied; none is currently available in repository evidence.
4. Continue free/open-source Digital Twin reconstruction research and prototype work; report the specific tool/runtime/rights blocker rather than substituting a generic character.
5. Once a realistic model is approved, validate GLB topology, normals, UVs, materials, skeleton, animation, bounds and payload before Three.js integration.
6. Perform physical Android GPU, frame pacing, thermal, battery and touch testing when the owner device is available for that validation.

## Operating constraints

- Keep the existing Termux/Ternux environment unchanged. Do not install software, change permissions, restart services or alter device configuration unless a specific requirement is demonstrated and the owner is given exact instructions.
- Prefer work inside the current ChatGPT/GitHub workflow. Ask for Linux-side assistance only when a required tool cannot run here and a concrete command/output is needed.
- No paid APIs, credits, subscriptions, paid assets/plugins, hosted paid GPUs or GPU rental.
- Never publish raw personal photographs, credentials, tokens or private contact data.
- Distinguish code/CI verification from physical-device verification. Do not claim a milestone complete without its acceptance evidence.
