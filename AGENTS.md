# Portfolio Repository Instructions

This repository is the canonical source for the public portfolio of Sobuj Miah.

## Authoritative documents
1. `docs/PORTFOLIO_DIRECTION_2027-01-01.md` — owner-approved current direction.
2. `docs/PORTFOLIO_PROGRESS.md` — current branch/production state, milestones and evidence.
3. `docs/README.md` — documentation index and historical-document status.
4. `docs/ANDROID_FACE_RECONSTRUCTION_FEASIBILITY.md` and `docs/DIGITAL_TWIN_FREE_PIPELINE.md` — current Digital Twin constraints and pipeline.
5. `docs/ASSET_MANIFEST.md` — asset provenance, licensing and implementation state.

Historical prompts/specifications never override the current direction.

## Owner-approved product requirements
- Exactly ten route pages: Home, About, Projects, Services and Contact in English and Bangla.
- English routes: `/`, `/about/`, `/projects/`, `/services/`, `/contact/`.
- Bangla routes: `/bn/`, `/bn/about/`, `/bn/projects/`, `/bn/services/`, `/bn/contact/`.
- Contact is a separate page in both languages.
- English UI/content is English; Bangla UI/content uses Bangla script except proper names and unavoidable technical identifiers.
- Each page has correct `html[lang]`, equivalent-language switch, canonical URL and reciprocal hreflang.
- Visual direction: original cinematic dark-emerald immersive environment, meaningful 3D geometry, responsive/mobile-first and accessible.
- The intended human presenter is the owner's realistic personal Digital Twin. The fictional JAZARI robot is cancelled. The existing procedural Three.js environment is not a Digital Twin.
- Exactly four public projects in order: Ternux, ADT, DroidNux, Songjog. LAI is excluded.
- DroidNux is the primary engineering focus; Songjog is the next product/business focus.
- Include accurate office administration/business operations experience and Android device / Windows / Linux support without overstating credentials or specialist repair capability.
- Contact channels are limited to GitHub, LinkedIn, Telegram, DEV Community, About.me, email and WhatsApp; do not invent or silently change destinations.
- Zero paid services, credits, subscriptions, premium assets/plugins, hosted paid GPUs or GPU rental.
- Never publish raw personal photographs, credentials, tokens or private contact data.
- Preserve Google Search Console verification only when the exact owner-verified token is available. Do not fabricate it.

## Engineering and release policy
- Inspect repository state, source, dependencies, tests, CI, deployment and docs before changes.
- Make small, coherent changes and preserve backward compatibility.
- Do not alter the owner's Termux/Linux environment, install packages there, change permissions, restart services or modify device configuration.
- Continue safe, authorized work autonomously; ask only for missing owner data/approval that materially blocks correctness.
- Use branch + PR for substantive changes. Run CI and inspect results before merge.
- The owner has explicitly authorized the current full-repository audit, stale-document correction, remaining website work and deployment after verification. This supersedes older PR text that prohibited merge/deploy for this current task only.
- Do not deploy if required CI fails. Merge only the audited change set after checks pass; deploy through the existing main-branch GitHub Actions gate.
- Distinguish code/CI/lab evidence from physical Android validation. Never claim physical-device testing without it.
- Maintain `docs/PORTFOLIO_PROGRESS.md` and QA evidence with exact commit/run IDs and actual results.
- Preserve semantic HTML, keyboard support, visible focus, reduced-motion behaviour and non-WebGL fallback.
- Do not invent credentials, education, clients, metrics, contact ownership, project capabilities or completion claims.

## Current repository state (2027-01-02)
- Default branch: `main`.
- Production commit before this audit branch: `541cf700aad72923b6d029b804415be7bd201090`.
- Latest main push workflow run `53266284090`: verification and GitHub Pages deployment both succeeded.
- Merged PRs: #1, #2, #4, #5 and #6. PR #3 is closed and superseded.
- Ten bilingual routes are deployed. Three.js procedural environment is deployed; it is not the personal Digital Twin.
- No approved personal head/body mesh, rig, animation or GLB is present.
- Google Search Console verification token is not present in repository evidence.
- Current documentation audit is correcting stale historical instructions and updating evidence; website content/contact/editorial and physical Android checks remain separately tracked.

## Verification commands
```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run build
npm run qa
```
CI installs Playwright Chromium using `npx playwright install --with-deps chromium`.
