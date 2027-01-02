# Portfolio Progress

**Production:** https://soobujmiah.github.io/
**Production branch:** `main`
**Latest production commit:** `35d98f638b17af9e51d75cbc0c3dcc764034613f`
**Foundation PR:** [#1 — merged](https://github.com/soobujmiah/soobujmiah.github.io/pull/1)
**Deployment PR:** [#2 — merged](https://github.com/soobujmiah/soobujmiah.github.io/pull/2)
**Latest production workflow:** [Run 53257021333 — success](https://github.com/soobujmiah/soobujmiah.github.io/actions/runs/53257021333)
**Budget:** zero paid services, credits, subscriptions, paid assets or GPU rental.

## Milestones

| Milestone | Status | Evidence / remaining work |
|---|---|---|
| M0 — Repository and policy audit | Complete for GitHub-visible state | Main tree, source, dependencies, tests, CI, docs and deployment were inspected. |
| M1 — Ten-route bilingual architecture | **Merged and production checked** | Five English and five Bangla routes; all ten returned HTTP 200 with visible main content and H1 after deployment. |
| M2 — Content, language integrity and SEO | Foundation deployed; editorial review open | Locale-specific content, canonical URLs, reciprocal hreflang and sitemap exist. Native-language editorial review and contact destination verification remain. |
| M3 — Cinematic environment | Foundation deployed; device performance open | Procedural Three.js/WebGL2 scene and motion controls exist. Physical Android GPU, thermal, frame-rate and battery tests have not been run. |
| M4 — Personal Digital Twin blockout | **Hosted scene blockout and rig created; visual approval pending** | Private 3D Jutsu project revision 3 contains 51 editable hero parts, a 15-bone armature and `Sobuj_Idle_Breathing` keyframes. Teal-blue panjabi selected. Face is a procedural blockout, not a likeness-approved sculpt. |
| M5 — GLB validation and website integration | In progress / not verified | A 946,508-byte GLB export exists in the private hosted scene. It has not been downloaded to this repo, independently validated, visually approved or loaded by the website. |
| M6 — Final QA and release | Open | Existing production CI and route checks passed. Lighthouse, production visual audit, physical Android performance and final Digital Twin integration remain. |

## Completed production foundation

- PR #1 merged: bilingual route architecture, content model, static page generation, SEO metadata and Three.js scene foundation.
- PR #2 merged: GitHub Pages deployment runs after the verification job succeeds.
- Production workflow completed successfully: typecheck, lint, tests, build, browser QA and Pages deployment.
- All ten routes were opened after deployment; each returned HTTP 200 with visible main content and an H1.
- The ten route paths are `/`, `/about/`, `/projects/`, `/services/`, `/contact/`, `/bn/`, `/bn/about/`, `/bn/projects/`, `/bn/services/`, and `/bn/contact/`.
- Public project order remains Ternux, ADT, DroidNux, Songjog. LAI remains excluded.
- The existing site foundation is live; it is not yet the final Digital Twin experience.

## Digital Twin work completed in the hosted scene

- Created a private 3D Jutsu project for the owner's Digital Twin. Hosted scene building/editing is free; no GPU rental, paid credit, AI image generation or AI video generation was used.
- Created a full-body procedural silhouette with skin, hair, beard, facial features, dark teal-blue panjabi, trim, buttons, trousers and shoes.
- Created a 15-bone humanoid armature. The separate semantic body/clothing parts are bone-parented.
- Added a named `Sobuj_Idle_Breathing` action with a restrained 120-frame idle cycle.
- Export operation generated a GLB of 1,025,272 bytes and an editable Blender scene of 3,103,394 bytes.
- A 720×900 preview render was generated before the latest face-detail edit, but the current session could not retrieve it for visual inspection. Therefore camera framing, visual likeness, contact and animation readability remain unverified.
- The hosted GLB is not yet part of the public repository. Do not link an expiring signed download URL in website code.

## SnapHead feasibility and legal gate

- Official SnapHead v0.6.1 was reviewed. It supports Linux x86-64 only, requires at least 14 GiB free disk, downloads about 4.06 GiB on first install, and reconstructs from up to five views. Its CLI works locally/offline after installation.
- Current model sandbox preflight: Linux x86_64, 5 CPU cores, about 5.9 GiB total RAM, 30 GiB free disk; required shell tools exist. This is sufficient for the published architecture/disk preflight, but runtime memory sufficiency is not documented or proven.
- Binary/model download could not start because outbound DNS/network is unavailable in the execution container. No package was downloaded or installed.
- No Remote Desktop Commander device is connected, so no owner PC is currently reachable.
- SnapHead code is Apache-2.0, but its regional shape parameters are CC BY-NC 4.0. The output is therefore **not cleared for the public/commercial portfolio**. Do not integrate or publish a SnapHead-derived head until licensing is resolved. It may be evaluated only as a private prototype if the owner accepts the applicable non-commercial terms.
- SnapHead does not generate scalp hairstyle or animation rig; those remain separate Blender work.

## Current limitations and open gates

- The current face uses procedural primitive geometry and has not been sculpted or approved against the supplied photographs. Do not describe it as photorealistic or likeness-complete.
- The hosted scene can export a GLB, but its visual quality and exported animation have not been independently inspected.
- No raw owner photographs are stored in the public repository. Keep them private.
- The website has not yet loaded the Digital Twin GLB; the current procedural Three.js environment remains separate from the character.
- No physical Android GPU, thermal, frame-rate, battery or touch-feel measurements have been performed.
- Lighthouse has not been run.
- Google Search Console verification remains blocked because no verified owner token was found.
- Contact destinations and bilingual copy still need a final owner/editorial review.

## Next actions

1. Resolve a secure x86-64 Linux execution route with at least 14 GiB free disk and working network; connect an owner-controlled PC through Desktop Commander or provide another approved environment.
2. Resolve commercial-use rights for the head reconstruction model before selecting it for public portfolio output.
3. Inspect the hosted scene preview and correct silhouette, face proportions, camera framing and material issues.
2. Improve the face geometry against the supplied references; request additional side/full-body photos only when a specific modelling step needs them.
5. Verify rig parenting, animation samples, GLB export, normals, material compatibility and file size.
6. Transfer the approved GLB into the repository without exposing source photographs; integrate it behind the existing WebGL fallback.
7. Run typecheck, lint, tests, build, Playwright/axe QA, link checks and mobile performance profiling.
8. Review the live site on the owner's Android device; run Lighthouse and final bilingual editorial checks.
9. Merge and deploy any new production changes only after explicit owner approval.
