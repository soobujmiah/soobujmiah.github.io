# Portfolio Repository Agent Instructions

This repository is the canonical source of truth for the Sobuj Miah portfolio.

## Required reading order
1. Read `docs/PORTFOLIO_DIRECTION_2027-01-01.md` first; it is the latest owner-approved direction.
2. Read `docs/PORTFOLIO_MASTER_PROMPT.md` for historical context only; current direction overrides its single-page and JAZARI instructions.
3. Read `docs/README.md` for the documentation map.
4. Read `docs/DIGITAL_TWIN_FREE_PIPELINE.md` for the free-only personal Digital Twin workflow.
5. Read `docs/PORTFOLIO_PROGRESS.md` before each work session and update it as work advances.
6. Read `docs/PORTFOLIO_AUDIT_2027-01-01.md` as historical audit evidence, then reconcile with current GitHub state.

## Persistent direction
- Exactly 10 route pages: Home, About, Projects, Services and Contact in English, plus equivalent five Bangla routes. Contact is a separate page in each language.
- English pages use English UI and copy only. Bangla pages use Bangla-script UI and copy only, except proper project/brand names and unavoidable technical identifiers.
- Every route has an equivalent-language switch, correct document language, canonical URL and reciprocal hreflang alternates.
- The primary presenter is the owner's realistic personal 3D Digital Twin, based on owner-provided photographs. The fictional JAZARI robot/mascot is cancelled.
- **Zero paid services:** no credits, paid APIs, subscriptions, premium plugins/assets, hosted paid GPU or GPU rental. Verify actual free entitlement before external operations; stop if payment is required.
- Blender-compatible authoring, Three.js/WebGL2 browser rendering and GSAP motion are approved. A hosted scene tool may be used only when its scene building/editing/export remains free; never trigger credit-based image/video generation.
- Use real editable geometry, a genuine rig, named animation clips and validated GLB. Do not substitute a static portrait, stock avatar, CSS-only figure or photo plane.
- Exactly four projects, in this order: Ternux, ADT, DroidNux, Songjog. LAI is excluded from public portfolio content.
- DroidNux is the primary current engineering focus; Songjog is the next business/product focus.
- Include Office Administration & Business Operations without overstating authority or credentials.
- Include Windows/Linux computer support and Android device support, distinct from Android app development.
- Public contact channels are limited to GitHub, LinkedIn, Telegram, DEV Community, About.me, email and WhatsApp. Verify exact destinations before publishing.
- Do not invent profile URLs, contact details, project capabilities, metrics, client claims, certifications, education or completion status.
- Do not reuse the previous portfolio design, content, structure or implementation as the visual concept. Existing infrastructure may be selectively reused when it supports the approved direction.

## Execution and progress discipline
- Inspect repository files, dependencies, tests, CI and deployment configuration before implementation.
- Work in coherent milestones and continue autonomously when safe and within the user's authorization.
- Ask only when an owner decision, missing private information or consequential ambiguity blocks correct work.
- Keep `docs/PORTFOLIO_PROGRESS.md` current with milestone, status, changed paths, evidence, blockers and next action.
- Mark work verified only when the relevant checks actually ran and passed.
- Run tests, lint/build, link, accessibility and responsive/performance checks after code changes.
- Production deployment, DNS, account settings and merging new PRs require explicit owner approval. Prior approval applied to the already merged foundation and deployment PRs, not automatically to future changes.
- Keep credentials, tokens, private contact data and source photographs out of this public repository.
- Preserve semantic HTML, accessibility, keyboard operation, reduced-motion support and a functional non-WebGL fallback.
- Pages must remain readable and navigable if WebGL, 3D assets or animation fail.
- Keep implementation maintainable; avoid unnecessary frameworks and monolithic files.

## Source of truth
`docs/PORTFOLIO_DIRECTION_2027-01-01.md` is authoritative. Historical master prompts and old progress notes do not override it. When repository evidence conflicts with a progress note, inspect and record the discrepancy.

## Current implementation state — 2027-01-02
- `main` contains the bilingual ten-route portfolio and GitHub Pages deployment workflow. PR #1 (foundation) and PR #2 (deployment workflow) are merged.
- Production is live at https://soobujmiah.github.io/. The ten English/Bangla routes were checked after deployment and returned HTTP 200 with visible main content and H1.
- Latest production CI run passed typecheck, lint, content tests, production build, Playwright browser QA and GitHub Pages deployment.
- A separate private 3D Jutsu project now contains an editable full-body procedural blockout in a deep teal-blue panjabi, a 15-bone armature and a named idle action. It is not yet a likeness-approved sculpt or integrated website asset.
- The hosted scene has a committed GLB export, but it has not been visually approved, downloaded into the repository, validated against the site's Three.js runtime, or deployed.
- Owner reference photos were supplied privately in this conversation. They must never be committed to this public repository.
- Google Search Console verification token is not available in repository evidence; do not invent one.
- Five private portrait/profile photos are now available in the conversation; never commit them.
- SnapHead v0.6.1 was checked as a candidate. It requires Linux x86-64 and 14 GiB free disk, and downloads ~4.06 GiB. The current execution container meets architecture/disk/CPU preflight but outbound network is unavailable; no install was completed.
- SnapHead regional shape parameters are CC BY-NC 4.0. Do not use its output in the public professional portfolio until commercial rights are cleared. Its scalp hairstyle and animation rig are not included.
- No Desktop Commander device is connected. Do not claim access to the owner's PC.

## Verification commands
```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run build
npm run qa
```
Playwright Chromium must be installed before local browser QA. CI installs it with `npx playwright install --with-deps chromium`.
