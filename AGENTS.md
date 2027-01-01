# Portfolio Repository Agent Instructions

This repository is the canonical source of truth for the Sobuj Miah portfolio.

## Required reading order
1. Read `docs/PORTFOLIO_DIRECTION_2027-01-01.md` first. It is the latest owner-approved direction.
2. Read `docs/PORTFOLIO_MASTER_PROMPT.md` for historical content context only; the current direction overrides its single-page and JAZARI instructions.
3. Read `docs/README.md` for the documentation map.
4. Read `docs/DIGITAL_TWIN_FREE_PIPELINE.md` for the free-only personal Digital Twin workflow.
5. Read `docs/PORTFOLIO_PROGRESS.md` before every work session and update it as work advances.
6. Read `docs/PORTFOLIO_AUDIT_2027-01-01.md` for the initial audit and refresh against current state.

## Persistent direction
- Exactly 10 route pages: Home, About, Projects, Services and Contact in English, plus equivalent five Bangla routes. Contact is a separate page in each language.
- English pages use English UI and copy only. Bangla pages use Bangla-script UI and copy only, except proper project/brand names and unavoidable technical identifiers.
- Every route has a language switch to its equivalent page, correct document language, canonical URL and reciprocal hreflang alternates.
- The primary presenter is the owner's realistic personal 3D Digital Twin, based on owner-provided photographs. The fictional JAZARI robot/mascot is cancelled.
- **Zero paid services:** no credits, paid APIs, subscriptions, premium plugins/assets, hosted paid GPU or GPU rental. Check actual free entitlement before any external operation; stop if payment is required.
- Blender is the primary 3D authoring tool; Three.js/WebGL2 is the browser runtime; GSAP may choreograph camera/section motion.
- Use real geometry, a genuine rig, named animation clips and validated GLB. Do not substitute a static portrait, stock avatar, CSS-only figure or photo plane.
- Exactly four projects, in this order: Ternux, ADT, DroidNux, Songjog.
- LAI is excluded from public portfolio content.
- DroidNux is the primary current engineering focus; Songjog is the next business/product focus.
- Include Office Administration & Business Operations as a concise professional capability, without overstating authority or credentials.
- Include Windows and Linux computer support plus Android device support, distinct from Android app development.
- Public contact channels are limited to GitHub, LinkedIn, Telegram, DEV Community, About.me, email and WhatsApp. Verify exact destinations before publishing.
- Do not invent profile URLs, contact details, project capabilities, metrics, client claims, certifications, education or completion status.
- Do not reuse the previous portfolio design, content, structure or implementation as the visual concept. The current feature-branch foundation may be audited and selectively reused as engineering infrastructure; it is not a binding design reference.

## Execution and progress discipline
- Inspect the complete repository, project files, dependencies, tests, CI and deployment configuration before implementation.
- Work in small, coherent milestones; continue autonomously through dependent steps when safe and within the user's authorization.
- Ask only when an owner decision, missing private information or consequential ambiguity blocks correct work.
- Keep `docs/PORTFOLIO_PROGRESS.md` current: milestone, status, changed paths, evidence, blockers, decisions needed and next action.
- Mark a milestone verified only when its stated tests/checks have actually run and passed. Clearly distinguish not run, blocked, failed and passed.
- Run tests, lint/build checks, link checks, accessibility checks and responsive/performance checks after changes.
- Do not merge PR #1, deploy to production, change DNS, alter account settings or publish externally without required owner authorisation.
- Keep credentials, tokens, private contact data and secrets out of the repository.
- Preserve semantic HTML, accessibility, keyboard operation, reduced-motion support and a functional non-WebGL fallback.
- Prefer progressive enhancement: pages must remain readable and navigable if WebGL, 3D assets or animation fail.
- Keep implementation maintainable; avoid unnecessary frameworks and giant monolithic files.

## Source of truth
`docs/PORTFOLIO_DIRECTION_2027-01-01.md` is authoritative. Historical master prompts and old progress notes do not override it. When repository evidence conflicts with a progress note, inspect and record the discrepancy; do not blindly trust stale status.

## Current implementation state — 2027-01-02 audit
- Existing feature branch `feat/immersive-portfolio-foundation` now contains a static ten-route bilingual architecture, procedural Three.js environment, route data/generator, revised tests and browser QA. CI validation of this new architecture is pending.
- Existing branch is 19 commits ahead of `main`, PR #1 is open/draft, and the latest observed GitHub Actions run passed. No merge or deployment is authorised.
- The new route data and generator implement the ten bilingual routes. Vitest and Playwright checks have been rewritten for the new architecture; await CI before claiming verification.
- The personal Digital Twin has no mesh, rig, animation or GLB. Owner reference photographs are not present in the public repository. Keep them private.
- Google Search Console verification token is not available in repository evidence; do not invent one.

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
