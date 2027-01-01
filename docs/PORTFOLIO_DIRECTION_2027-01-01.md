# Portfolio Direction — Bilingual Pages, Personal Digital Twin & Free-Only Build

**Effective direction:** 2027-01-01 (latest owner-approved clarification)
**Repository:** soobujmiah/soobujmiah.github.io
**Status:** Current source of truth. This document supersedes the earlier single-page information architecture and fictional JAZARI character specification.

## 1. Creative direction

Build a cinematic, immersive, premium portfolio for Sobuj Miah with a coherent dark/emerald visual identity, holographic depth, meaningful 3D geometry and controlled camera choreography. Android/mobile-first is mandatory.

The central human presenter is the owner's realistic personal 3D Digital Twin based on owner-provided photographs. The fictional JAZARI robot/mascot is cancelled and must not be built or used as the site's identity. Earlier JAZARI documents are historical references only.

Canonical professional title: **An Independent Software and System Engineer**.

Unseen Studio is a quality reference only. Do not copy its identity, layout, assets, source or exact interactions.

## 2. Fixed bilingual information architecture

Build exactly five page types in each language: **10 route pages total**. Contact is a separate page, not a section embedded in another page.

| Page type | English route | Bangla route |
|---|---|---|
| Home — The Awakening | / | /bn/ |
| About — Meet the Maintainer | /about/ | /bn/about/ |
| Projects — The Engineering Universe | /projects/ | /bn/projects/ |
| Services — What We Can Build or Offer | /services/ | /bn/services/ |
| Contact — Open a Connection | /contact/ | /bn/contact/ |

The English and Bangla versions must be complete, equivalent page experiences, not mixed-language content or a partial translation.

### Strict language integrity
- English pages: navigation, buttons, headings, labels, metadata visible in the page, body copy and UI use English only.
- Bangla pages: navigation, buttons, headings, labels, metadata visible in the page, body copy and UI use Bangla script only, except proper product/brand/project names and technical identifiers that cannot reasonably be translated.
- Never mix English UI labels into Bangla pages or Bangla UI labels into English pages.
- Every page has an explicit language switch linking to its equivalent route.
- Set the correct `html[lang]`, canonical URL and reciprocal hreflang alternate links on all 10 routes.
- Each page must work when opened directly, refreshed, bookmarked or crawled. Do not rely on client-side navigation alone.

## 3. Content rules

Exactly four projects, in this order:
1. Ternux
2. ADT
3. DroidNux
4. Songjog

DroidNux is the primary current engineering focus; Songjog is the next business/product focus. LAI is excluded from public portfolio content.

Services must distinguish Android app development from Android device support. Include Windows/Linux computer support, Linux and development environments, AI/LLM integration, software/web work, technical research/planning, office administration/business operations and technical consultation. Do not invent credentials, education, clients, metrics, delivery claims or capabilities.

Preserve verified public channels only: GitHub, LinkedIn, Telegram, DEV Community, About.me, email and WhatsApp. Recheck exact destinations before release.

## 4. Non-negotiable budget policy

**Zero paid services.** Do not use:
- Credit-based image, video or 3D generation.
- Paid API calls, subscriptions, paid plugins or paid asset stores.
- Paid cloud GPU, hosted compute, GPU rentals or premium tiers.
- A service whose free tier is unavailable, exhausted, gated or requires upgrade.

An installed plugin is not proof that its service is free. Check actual entitlement before any external generation operation. If payment or credits are required, stop and use a free/open-source alternative. Never trigger billable work.

Approved default stack:
- Blender for 3D modelling, sculpting, materials, rigging, animation and GLB export.
- Free/open-source reconstruction tools after licence and hardware audit.
- Three.js/WebGL2 for browser rendering.
- GSAP for deterministic motion choreography.
- TypeScript/Vite for a maintainable web runtime.
- GitHub and available free CI/deployment capabilities, subject to quotas.

## 5. Personal Digital Twin production

Target a realistic full-body human model with recognisable face likeness, natural skin/clothing materials, a usable humanoid rig and restrained gestures. Keep editable source assets and a validated GLB export in the repository when practical.

A single photograph does not reveal complete 3D geometry. Never claim exact likeness or accurate hidden-side reconstruction without review. Ask for additional reference angles only when modelling reaches that dependency. Do not commit raw private photographs to this public repository. Only publish approved outputs.

The website may use the existing original procedural architectural environment while the Digital Twin is being developed. It must not show a fake robot, fake person, stock avatar or photo plane as if it were the owner's model.

## 6. Website implementation and quality

- Implement all 10 routes in the table above.
- Keep content semantic and accessible independently of WebGL.
- Provide useful non-WebGL fallback and reduced-motion behaviour.
- Support touch and keyboard navigation; do not rely on hover.
- Optimise for Android/mobile first; pause rendering when offscreen.
- Avoid autoplay audio.
- Verify all external links and public contact destinations.
- Preserve Google Search Console verification only from the owner's verified source. Never invent a token.
- No placeholder links, invented metrics, credentials, clients, project capabilities or completion claims.
- Do not merge, publish, change DNS or alter account settings without required owner authorisation.

## 7. Execution gates

1. Full repository and toolchain audit.
2. Correct 10-route bilingual architecture and content model.
3. Complete English and Bangla content, strict language integrity and SEO/hreflang.
4. Cinematic environment and responsive interaction refinement.
5. Free/open-source Digital Twin reconstruction, face-likeness review, rig and animation.
6. GLB validation, optimisation and Three.js integration.
7. Responsive, accessibility, performance, SEO and deployment verification.

Record exact evidence in `docs/PORTFOLIO_PROGRESS.md`. A code commit is not proof of a successful build; a screenshot is not proof of a working 3D model. Mark only actually tested gates as verified.
