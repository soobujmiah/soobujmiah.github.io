# Portfolio Repository Agent Instructions

This repository is the canonical source of truth for the new Sobuj Miah portfolio.

## Required reading order
1. Read `docs/PORTFOLIO_DIRECTION_2027-01-01.md` first. It is the newest owner-approved direction and overrides conflicting earlier character or paid-service instructions.
2. Read `docs/PORTFOLIO_MASTER_PROMPT.md` for the approved professional content and information architecture, applying the newer direction document wherever they conflict.
3. Read `docs/README.md` for the documentation map.
4. Read `docs/DIGITAL_TWIN_FREE_PIPELINE.md` for the free-only personal Digital Twin production workflow.
5. Read `docs/PORTFOLIO_PROGRESS.md` before every work session and update it as work advances.
6. Read `docs/PORTFOLIO_AUDIT_2027-01-01.md` as the initial repository audit baseline, then refresh the audit against current state.

## Persistent direction
- The primary presenter is the owner's realistic personal 3D Digital Twin, based on owner-provided photographs. The fictional JAZARI robot concept is cancelled and must not be built or used as the site's identity.
- **Zero paid services:** no credits, paid APIs, subscriptions, premium plugins/assets, hosted paid GPU or GPU rental. Check actual free entitlement before any external operation; stop if payment is required.
- Blender is the primary 3D authoring tool; Three.js/WebGL2 is the browser runtime; GSAP may choreograph camera/section motion.
- Use real geometry, a genuine rig, named animation clips and validated GLB. Do not substitute a static portrait, stock avatar, CSS-only figure or photo plane.
- The five-section foundation is implemented; verify changes at desktop, tablet and mobile widths, including reduced motion and the no-WebGL fallback.
- Exactly five single-page sections: Home, About, Projects, Services, Contact.
- Exactly four portfolio projects, in this order: Ternux, ADT, DroidNux, Songjog.
- LAI is excluded from the public portfolio.
- DroidNux is the primary current engineering focus; Songjog is the next business/product focus.
- Include Office Administration & Business Operations as a concise professional capability, based on real experience, without overstating authority or credentials.
- Include Windows and Linux computer support plus Android device support, distinct from Android app development.
- Public contact channels are limited to GitHub, LinkedIn, Telegram, DEV Community, About.me, email and WhatsApp. Verify exact destinations before publishing.
- Do not invent profile URLs, contact details, project capabilities, metrics, client claims, certifications, education or completion status.
- Do not use or reconstruct any previous portfolio design, content, structure or implementation. This is a clean-slate build.

## Execution and progress discipline
- Inspect repository, project files, dependencies and deployment configuration before implementation.
- Work in small, coherent milestones; continue autonomously through dependent steps when safe and within the user's authorization.
- Ask only when an owner decision, missing private information or consequential ambiguity blocks correct work.
- Keep `docs/PORTFOLIO_PROGRESS.md` current: milestone, status, changed paths, evidence, blockers, decisions needed and next action.
- Mark a milestone verified only when its stated tests/checks have actually run and passed. Clearly distinguish not run, blocked, failed and passed.
- Run appropriate tests, lint/build checks, link checks, accessibility checks and responsive/performance checks after changes.
- Do not merge, publish externally, change DNS, alter account settings or perform destructive operations without required owner authorisation.
- Keep credentials, tokens, private contact data and secrets out of the repository.
- Preserve semantic HTML, accessibility, keyboard operation, reduced-motion support and a functional non-WebGL fallback.
- Prefer progressive enhancement: the page must remain readable and navigable if WebGL, 3D assets or animation fail.
- Keep implementation maintainable; avoid unnecessary frameworks and giant monolithic files.

## Source of truth
The newest owner-approved direction in `docs/PORTFOLIO_DIRECTION_2027-01-01.md` overrides conflicting earlier documents. The master prompt remains authoritative for approved content and information architecture where not superseded. When repository evidence conflicts with an old progress note, inspect and record the discrepancy; do not blindly trust stale status.

## Current implementation state — 2027-01-01

- Implemented and verified: five-section Vite/TypeScript/Three.js site, procedural WebGL2 environment with custom shader and scroll choreography, responsive layout, keyboard/menu/reduced-motion behavior, no-WebGL fallback, content/SEO tests, ESLint, CI workflow, and 40/40 Playwright+axe checks at desktop/tablet/mobile. See `docs/QA_EVIDENCE_2027-01-01.md`.
- Not implemented/blocked: personal Digital Twin mesh, rig, animation, GLB and integration. No owner reference photographs were found and Blender is not installed in the sandbox. Do not fabricate a likeness or substitute a fictional/stock human. See `docs/DIGITAL_TWIN_FREE_PIPELINE.md` and `assets-source/`.
- Google Search Console verification token is not available; do not invent one. Production deployment has not been performed.
- Release gates: do not merge PR #1; do not deploy to production; keep all work on `feat/immersive-portfolio-foundation`; no paid services.

## Verification commands

```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run build
npm run qa
```

`npm run qa` requires Playwright Chromium (`npx playwright install chromium`) and writes a git-ignored `qa/report.json` and screenshots.
