# Portfolio Progress — Production State

**Last reconciled:** 2027-01-02  
**Repository:** `soobujmiah/soobujmiah.github.io`  
**Production:** https://soobujmiah.github.io/  
**Production branch:** `main`  
**Production commit:** `4eadb552e4e7714922c856729f1cad004da4a0ee`  
**Latest production workflow:** [Run 53292206921 — CI, browser QA and GitHub Pages deployment succeeded](https://github.com/soobujmiah/soobujmiah.github.io/actions/runs/53292206921)  
**Merged PRs:** #1, #2, #4, #5, #6, #7, #8, #9, #10. **PR #3** is closed as superseded historical blockout work.  
**Budget:** zero paid services, credits, subscriptions, paid assets or GPU rental.

## Executive status

The bilingual portfolio website is deployed and its ten routes have been inspected on the public site. The current production includes the cinematic Three.js/WebGL2 environment, separate English/Bangla routes, an eight-role professional experience timeline, four evidence-linked project cards, seven scoped service categories, separate Contact pages, updated sitemap and both saved Google Search Console verification methods.

The website's core delivery is complete. The full personal Digital Twin and physical-device acceptance are not complete and must not be represented as finished.

## Production acceptance

| Area | Status | Evidence |
|---|---|---|
| Ten bilingual routes | PASS / live | Public browser inspection: all five English and five Bangla routes load with expected locale and H1. |
| Navigation and route rendering | PASS | Header Contact action points to the dedicated locale-specific Contact page; mobile menu and route QA pass in Playwright. |
| Home visual environment | PASS / live | Lazy-loaded Three.js/WebGL2 scene, morphing geometry, reduced-motion support and fallback. This is not a personal avatar. |
| About / professional journey | PASS / live | Eight CV-sourced roles, reverse chronological, with Bangla role/date/location translations. |
| Projects | PASS / live | Ternux, ADT, DroidNux and Songjog each have a repository link and a separate documentation/evidence link. |
| Services | PASS / live | Seven service categories, with scope boundaries and Bangla/English content. |
| Contact | PASS / live | Dedicated English and Bangla pages; WhatsApp destination restored to the owner-confirmed URL. |
| SEO / sitemap | PASS / live | Canonicals, reciprocal language alternates, generated sitemap with ten routes, robots and social metadata. |
| Google Search Console verification artifacts | PASS / live | Exact saved meta token appears once in homepage head; saved HTML verification file returns HTTP 200 with expected text. Dashboard-side property verification is not claimed. |
| CI / build / browser QA | PASS | Typecheck, ESLint, content/architecture tests, production build, Chromium install and Playwright browser QA all succeeded. |
| GitHub Pages deployment | PASS | Run 53292206921 deployment job succeeded. |
| Physical Android acceptance | NOT RUN | No current physical-device frame pacing, GPU, thermal, battery or touch acceptance was run as part of this deployment. |
| Personal Digital Twin | BLOCKED | No owner-approved realistic head/body mesh, rig, animation or GLB exists yet. |

## Route inventory

- English: `/`, `/about/`, `/projects/`, `/services/`, `/contact/`.
- Bangla: `/bn/`, `/bn/about/`, `/bn/projects/`, `/bn/services/`, `/bn/contact/`.
- Project order: Ternux → ADT → DroidNux → Songjog. LAI is intentionally excluded from public portfolio content.
- Bangla page UI is localised; official company/project names and technical identifiers remain in their canonical forms.

## Recent merged work

- **PR #7** — repository-wide documentation/governance reconciliation.
- **PR #8** — fixed the header Contact action to point to the correct locale-specific Contact route.
- **PR #9** — added eight professional roles from the owner's saved December 2026 CV, localised role titles/dates/locations for Bangla, restored the owner-confirmed WhatsApp URL, restored Search Console meta + HTML verification file, and aligned source sitemap to ten routes.
- **PR #10** — added bilingual project case-study detail and separate repository/documentation evidence links for all four projects.

## Public-site verification

The public browser inspection observed:

- English homepage and all eight inner English/Bangla routes returned HTTP 200 with expected page language and visible H1.
- Bengali homepage `/bn/` returned HTTP 200, `lang="bn"`, and a visible Bengali H1.
- About pages each displayed eight numbered professional experience entries.
- Projects pages each displayed four cards, each with repository and separate evidence/documentation links.
- `/sitemap.xml` returned HTTP 200 and listed all ten bilingual routes.
- Homepage contained exactly one `google-site-verification` meta tag with the saved token.
- `/google7974d87a16aa1b38.html` returned HTTP 200 and the expected verification text.

Public browser inspection confirms reachability and rendered content, not employer verification or Search Console dashboard ownership state.

## Digital Twin feasibility and decision

- MediaPipe Face Landmarker Android is a capture/landmark/expression foundation; it does not create a complete textured head or full-body mesh.
- STFR is not viable on the current Android/ARM64-only, no-GPU-rental path because its documented pipeline depends on CUDA and a high-end NVIDIA GPU.
- DECA/EMOCA licensing is not cleared for public/commercial portfolio output; Face3Dv3 licensing/build provenance is unresolved.
- No free, end-to-end, commercially cleared Android/ARM64 reconstruction pipeline has been verified.
- Do not integrate the rejected procedural blockout, stock avatar, fictional robot or photo plane as the owner's Digital Twin.
- The next valid path is private local capture/landmark work followed by a legally compatible multi-view geometry/head-template stage. This is not the same as a completed Digital Twin.
- Raw reference photos remain private and must never enter this public repository.

## Remaining work

1. **Digital Twin reconstruction:** blocked until a realistic, owner-approved model can be produced with a legally cleared pipeline and validated as a proper mesh/GLB.
2. **Physical Android acceptance:** real-device frame pacing, GPU behaviour, thermal, battery, touch and visual review remain unrun. CI/desktop browser tests are not substitutes.
3. **Search Console dashboard:** the verification artifacts are live; the owner must still complete/confirm property verification in Search Console and submit the sitemap if not already done.
4. **Owner visual review:** inspect the deployed pages on the target phone and approve the final visual/content presentation. This is an owner acceptance step, not a CI failure.

## Operating constraints

- Do not alter the owner's device configuration, install software, change permissions, restart services or modify local files.
- No paid APIs, credits, subscriptions, paid assets/plugins, hosted GPUs or GPU rental.
- Never publish raw personal photographs, secrets, tokens or private contact data.
- Distinguish CI/lab verification from physical-device verification. Never claim the Digital Twin is complete before the approved model and integration exist.
