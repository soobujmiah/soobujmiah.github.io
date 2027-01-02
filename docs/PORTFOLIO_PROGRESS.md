# Portfolio Progress

**Production:** https://soobujmiah.github.io/
**Production branch:** `main`
**Production commit:** `35d98f638b17af9e51d75cbc0c3dcc764034613f`
**Foundation PR:** [#1 — merged](https://github.com/soobujmiah/soobujmiah.github.io/pull/1)
**Pages deployment PR:** [#2 — merged](https://github.com/soobujmiah/soobujmiah.github.io/pull/2)
**Documentation reconciliation PR:** [#3 — open, not merged](https://github.com/soobujmiah/soobujmiah.github.io/pull/3)
**Budget:** zero paid services, credits, subscriptions, paid assets or GPU rental.

## Milestones

| Milestone | Status | Evidence / remaining work |
|---|---|---|
| M0 — Repository and policy audit | Complete for GitHub-visible state | Source, dependencies, scripts, CI, route generator, content model and documentation inspected. |
| M1 — Ten-route bilingual architecture | **Live and route-checked** | Five English and five Bangla pages; all ten live routes return HTTP 200 with visible main content and H1. |
| M2 — Content, locale integrity and SEO | Deployed; editorial review remains | Route-specific title/description, canonical URLs, reciprocal hreflang and ten-entry sitemap are present. Native-language editorial review remains. |
| M3 — Cinematic Three.js environment | Deployed; lab audit passed | Procedural WebGL2 environment is lazy-loaded and has a non-WebGL fallback. Lighthouse homepage scores are 100 across all four categories on desktop and mobile emulation. Physical Android GPU/thermal/battery testing remains unperformed. |
| M4 — Personal Digital Twin | **Blocked; current hosted blockout rejected** | The procedural character shown in the hosted 3D workspace is visibly disconnected/cartoon-like and does not resemble the supplied photographs. It is not approved, not a Digital Twin, and must not be integrated. A real photo-to-3D reconstruction pipeline is still needed. |
| M5 — GLB validation and website integration | Not started for an approved model | No approved GLB exists in the public repository. Do not integrate the rejected hosted blockout. |
| M6 — Final QA and release | Foundation verified; follow-up open | Production CI passed. Local repeat run passed 107/107 browser/axe checks. A follow-up CSS overflow fix and strict zero-overflow assertion are prepared on this branch. |

## Verified production foundation

- PR #1 and PR #2 are merged. The GitHub Pages deployment workflow completed successfully.
- All ten approved routes are live: `/`, `/about/`, `/projects/`, `/services/`, `/contact/`, `/bn/`, `/bn/about/`, `/bn/projects/`, `/bn/services/`, `/bn/contact/`.
- All ten routes were checked after deployment for HTTP 200, visible main content and a visible H1.
- Project order is Ternux, ADT, DroidNux, Songjog. LAI is excluded from public portfolio content.
- The live site is the foundation release, not the finished Digital Twin experience.

## Current QA evidence (2027-01-02)

- `npm ci`: passed; npm reported 0 vulnerabilities. Two transitive packages emitted Node engine warnings because sandbox Node was 22.22.1 while their declared minimum is 22.22.2.
- `npm run typecheck`: pass.
- `npm run lint`: pass.
- `npm test`: 11/11 pass.
- `npm run qa`: 107/107 pass after installing Playwright Chromium into a writable sandbox-local path.
- Lighthouse on live homepage, desktop: Performance 100, Accessibility 100, Best Practices 100, SEO 100. FCP 0.9 s, LCP 0.9 s, Speed Index 1.2 s, TBT 20 ms, CLS 0.
- Lighthouse on live homepage, mobile emulation: Performance 100, Accessibility 100, Best Practices 100, SEO 100. FCP 1.3 s, LCP 1.7 s, Speed Index 1.3 s, TBT 20 ms, CLS 0.
- All seven public contact destinations and all four project repository destinations returned HTTP 200 in the link reachability check. This confirms URL reachability only, not account ownership or content correctness.
- The 620.78 kB scene chunk (175.00 kB gzip) remains lazy-loaded and triggers Vite's large-chunk warning. Lighthouse showed no measured homepage regression in this run; do not split/refactor without profiling evidence.
- A 1 px overflow was traced to the rotated decorative orbit on the English and Bangla Services pages. `overflow: clip` was added to the mobile route visual, and QA now requires exactly zero overflow. The rerun passed all 107 checks.

## Digital Twin: explicit rejection and blocker

- The hosted procedural blockout was opened on the owner's Android browser. The screenshot showed disconnected floating primitive parts and a cartoon-like silhouette, not a recognisable likeness.
- The blockout is rejected. Its exported GLB, if present in the private hosted project, is not approved for website use. Previous part counts, rig details and file sizes do not establish likeness or production readiness.
- No face model generated from the owner's photographs has been visually validated. No photorealistic or likeness-complete claim is permitted.
- SnapHead was evaluated as a possible route but is not a suitable cleared solution: its published runtime targets Linux x86-64, the current device is Android ARM64, and its regional shape parameters carry CC BY-NC 4.0 terms. It must not be used for a public/commercial portfolio output without rights resolution.
- No PC is available or connected. Termux/Ternux are the available local environments.
- Next technical path: research and test a genuinely Android/ARM64-compatible, free/open-source multi-view reconstruction route that can run in Termux or an available hosted free execution environment. Verify licence, runtime, memory and output quality before committing to it. If none exists within the free constraint, report the concrete blocker rather than create another generic model.
- Raw reference photographs remain private and must not be committed to this public repository.

## Remaining work

1. Merge and deploy the zero-overflow follow-up only after CI passes and owner approval.
2. Continue real photo-to-3D feasibility work for Android/Termux; no more procedural stand-ins.
3. Obtain an owner-approved realistic head before creating hair/beard details, full body, clothing, rig and animation.
4. Validate an approved GLB (mesh, materials, normals, skeleton, animation clips, bounds and payload), then integrate it into Three.js behind the existing fallback.
5. Run real-device Android GPU, frame pacing, thermal, battery and touch checks when possible.
6. Complete native-language editorial review and verify exact public contact identities with the owner.
7. Preserve Google Search Console verification only if the owner supplies the exact verified token; none is currently available.

No production changes are deployed from this follow-up branch. No paid service, generation credit, subscription or GPU rental was used.


## Android face reconstruction feasibility (2027-01-02)

- Added `docs/ANDROID_FACE_RECONSTRUCTION_FEASIBILITY.md` with an evidence-based comparison of MediaPipe Face Landmarker, STFR, DECA, EMOCA/INFERNO and Face3Dv3.
- Selected the official MediaPipe Android sample as a viable local capture/landmark foundation: 478 3D landmarks, 52 expression blendshapes and facial transform matrices. It is not a complete 3D head and cannot by itself supply scalp, ears, rear head or a watertight production mesh.
- Rejected STFR for this device-only path: despite smartphone-video input and GPL-3.0 code, its published pipeline requires CUDA, a 3090-class GPU (README runtime estimate), and external Wrap registration.
- Rejected DECA/EMOCA for public portfolio use under their stated non-commercial research terms. Face3Dv3 has no declared licence in GitHub metadata and no current build validation.
- Next implementation milestone is a private, on-device capture/landmark prototype. It must remain clearly labelled as a capture tool, not a completed Digital Twin. A separate legally compatible mesh-fitting/reconstruction stage and owner likeness approval remain mandatory.
