# Portfolio Repository Agent Instructions

This repository is the canonical source of truth for the new Sobuj Miah portfolio.

## Required reading order
1. Read `docs/PORTFOLIO_MASTER_PROMPT.md` before planning or changing portfolio work.
2. Read `docs/README.md` for the documentation map.
3. Read `docs/JAZARI_3D_PRODUCTION_SPEC.md` completely before design or asset implementation.
4. Read `docs/PORTFOLIO_PROGRESS.md` before every work session and update it as work advances.
5. Read `docs/PORTFOLIO_AUDIT_2027-01-01.md` as the initial repository audit baseline, then refresh the audit against current state.
4. Follow the acceptance criteria, non-negotiable decisions, and evidence rules in the master prompt.

## Persistent direction
- Build the approved JAZARI concept using real 3D assets and cinematic WebGL production as specified in `docs/JAZARI_3D_PRODUCTION_SPEC.md`; do not replace it with a generic template, static portrait, CSS-only robot, or fake 3D effect.
- Commit editable Blender source, validated GLB exports, environment assets, animation clips, shaders, camera choreography, asset manifests and fallbacks to the repository. Use Cinema 4D only if already available and properly licensed; Blender is the primary tool.
- Use Three.js/WebGL2 and purposeful GLSL effects, with GSAP ScrollTrigger for deterministic camera/section choreography where supported by the architecture audit.
- Build and verify a mobile-first vertical slice before expanding all five sections.
- Exactly five single-page sections: Home, About, Projects, Services, Contact.
- Exactly four portfolio projects, in this order: Ternux, ADT, DroidNux, Songjog.
- LAI is excluded from the public portfolio and must not be reintroduced as a project, service, card, or active product.
- Preserve the approved project history and distinguish historical sequence from current priority. DroidNux is the primary current engineering focus; Songjog is the next business/product focus.
- Include Office Administration & Business Operations as a concise professional capability, based on real experience, without overstating authority or credentials.
- Include broad computer technical support for Windows and Linux, plus Android device support as distinct from Android app development.
- Public contact channels are limited to GitHub, LinkedIn, Telegram, DEV Community, About.me, email, and WhatsApp.
- Do not invent profile URLs, contact details, project capabilities, metrics, client claims, certifications, education, or completion status. Verify links before publishing.
- Do not use or reconstruct any previous portfolio design, content, structure, or implementation. This is a clean-slate build.

## Execution and progress discipline
- Inspect the current repository, project files, dependencies, and deployment configuration before implementation.
- Work in small, coherent milestones; continue autonomously through dependent steps when safe and within the user's authorization.
- Ask only when an owner decision, missing private information, or consequential ambiguity blocks correct work. Do not repeatedly ask for approval for ordinary implementation details.
- Keep `docs/PORTFOLIO_PROGRESS.md` current: milestone, status, changed paths, evidence, blockers, decisions needed, and next action.
- Record a milestone as verified only when its stated tests/checks have actually run and passed. Clearly distinguish not run, blocked, failed, and passed.
- After changes, run appropriate tests, lint/build checks, link checks, accessibility checks, and responsive/performance checks. Record commands and outcomes.
- Do not merge, publish externally, change DNS, alter account settings, or perform destructive operations without the required owner authorization.
- Keep credentials, tokens, private contact data, and secrets out of the repository.
- Preserve semantic HTML, accessibility, keyboard operation, reduced-motion support, and a functional non-WebGL fallback.
- Prefer progressive enhancement: the page must remain readable and navigable if WebGL, 3D assets, or animation fail.
- Keep the implementation maintainable. Do not introduce unnecessary frameworks, dependencies, or a giant monolithic file merely to imitate a reference.

## Source of truth
When an implementation detail conflicts with the master prompt, the master prompt wins unless the owner gives a newer explicit decision. When current repository evidence conflicts with an old progress note, inspect and record the discrepancy; do not blindly trust stale status.

The agent must preserve this instruction file and the documentation system as part of the project.
