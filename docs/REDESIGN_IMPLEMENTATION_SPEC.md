# CORE Portfolio Redesign — Implementation Specification

**Status:** Approved for implementation  
**Design direction:** Pure Black / Immersive CORE / Immersive Motion  
**Repository:** soobujmiah/soobujmiah.github.io  
**Base commit:** 7b064b95ef380798deb9c60032c6b16227e12b09  
**Feature branch:** redesign/immersive-core-portfolio

## Design and information architecture

The redesign replaces the graphite/lime/cyan presentation with a Pure Black visual system. CORE is the primary identity and discovery surface, not a replacement for conventional navigation. The home page now presents Philosophy, Ecosystem, selected case studies, Research/Evidence, Services, Experience, Process and Contact as distinct editorial sections. The site remains bilingual and multi-page. The home page now presents Philosophy, Ecosystem, selected case studies, Research/Evidence, Services, Experience, Process and Contact as distinct editorial sections.

| Token | Value | Use |
|---|---|---|
| Void Black | #000000 | Page canvas |
| Deep Surface | #050806 | Navigation and quiet panels |
| Elevated Surface | #0B110D | Cards and raised surfaces |
| Core Green | #0F2C1A | CORE center and selected states |
| Emerald | #00E676 | Active controls and key accents |
| Soft Light | #B7FFD1 | Supporting text |

Typography: Sora display, Inter Latin body, JetBrains Mono technical labels, Anek Bangla Bengali display and Hind Siliguri Bengali body. Spacing uses a 4px scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.

Information architecture: Identity; Philosophy; Ecosystem; Projects; Research; Services; Experience; Evidence; Contact. Existing English and Bangla routes remain valid; no public URL is renamed or removed.

## CORE geometry and interaction

Three concentric orbital groups, four nodes each:
- Inner: Engineering, Software, Local AI, Systems.
- Middle: Ternux, ADT, Droidnux, Lai, Songjog.
- Outer: Services, Research, Evidence, Contact.

Node angles are distributed by 360 degrees divided by node count. Ring radii are 22%, 30%, and 38% of the square stage. Each ring uses one fixed radius and a fixed phase offset. Positions are calculated from node count and ring configuration, never hand-positioned independently.

Selecting a node updates the center title, description and destination link. Reset returns the center to identity. Nodes are real buttons with accessible names and aria-pressed; the center destination is a real link. Conventional site navigation remains available on every route.

## Component-level contract

| Component | Responsibility |
|---|---|
| CoreExperience | Selected-node state, localized node data and CORE composition |
| core-orbit-ring | Decorative concentric geometry; hidden from assistive technology |
| core-node | Selectable button with label, description and pressed state |
| core-center | Live region showing identity or selected node and destination |
| core-controls | Reset action and selection status |
| Header | Persistent navigation and language switch; no light-theme control |
| HomePage | Identity, CORE, profile, service, project, process and contact previews |
| ProjectCard / ProjectDetail | Project links, stack, evidence, status and limitations |
| ResearchPage / EvidencePage | Verified, Experimental and Not claimed boundaries |
| ServiceCard / ServiceDetail | Service groups, deliverables and contact path |
| ExperiencePage | All seven experience entries and source dates |
| ContactPage | Existing verified contact destinations and accessible labels |

## Motion specification

| Layer | Motion | Rules |
|---|---|---|
| Ambient | Subtle CORE halo breathing | Low contrast; never competes with text |
| Structural | Static concentric geometry and selected-node emphasis | No uncontrolled layout changes |
| Storytelling | Existing section reveals and editorial transitions | One-time reveal; no content hidden when motion is disabled |
| Interaction | Focus, hover and selected feedback | Short, predictable transitions |

Reduced-motion disables ambient animation and transitions. CORE remains usable without motion. No WebGL, canvas renderer, Three.js or GSAP dependency is required.

## Content migration map

The canonical source remains src/data/site-content.json. Content is reorganized and reframed rather than copied verbatim.

| Existing source | New destination | Migration rule |
|---|---|---|
| Site identity, roles, descriptions | Identity / CORE | Preserve name and truthful role wording |
| Location, timezone, availability | Identity facts / Contact | Preserve both locales and factual values |
| Process and principles | Philosophy | Preserve all three process steps |
| Languages and skills | About / Ecosystem | Do not inflate proficiency |
| Social channels | Contact | Preserve profile URLs and grouping |
| Service groups and services | Services | Preserve groups, slugs, details and deliverables |
| Projects | Project index and case studies | Preserve the five selected projects, links, status and boundaries |
| Experience | Experience timeline | Preserve all seven entries, dates and work details |
| research.verified | Research / Evidence | Keep evidence context and scope |
| research.experimental | Research / Evidence | Never present as production capability |
| research.notClaimed | Evidence / Limitations | Do not remove caveats |
| English and Bangla page content | Corresponding page templates | Preserve meaning, metadata and locale completeness |
| Project repo, evidence, boundary, state | Case studies / Evidence | Never fabricate metrics or status |
| SEO and route metadata | Static route generator | Preserve canonical, hreflang, JSON-LD, sitemap and 404 |

Ternux, ADT, Droidnux, Lai and Songjog are the complete public project catalogue. Removed projects must not appear in the index, evidence list, CORE nodes or generated project routes. No benchmark, client, income, performance gain or shipped capability may be invented.

Preserve the 48-route bilingual matrix: 2 home routes, 14 shared page routes, 22 service-detail routes and 10 project-detail routes. Redirect retired GGEN and Ternuxx detail URLs to the living project index; ADT is an active project route. Preserve Google Search Console verification assets.

Bangla UI uses Bangla labels/content; English UI uses English labels/content. Proper project names, code identifiers and standard technical terms may remain in their established form.

## Mandatory PR / CI execution plan

1. Checkout the PR head once.
2. Set up Node 24 and npm cache.
3. Run one npm ci.
4. Run npm audit --audit-level=low.
5. Run npm run check for TypeScript and source hygiene.
6. Run npm run build once. This creates the production bundle, generates static routes and executes full route/SEO/content/bundle regression assertions.

Package scripts are adjusted so typecheck is not repeated inside production build and source-only assertions are not repeated before full generated-site assertions.

| Gate | Automated evidence | Manual review |
|---|---|---|
| TypeScript | tsc --noEmit | — |
| Source hygiene | lint-source script | — |
| Content and route regression | verify-portfolio assertions | — |
| Production build | Vite production build | — |
| Static SEO | canonical, hreflang, JSON-LD, sitemap and route checks | Inspect representative routes |
| CORE geometry | deterministic ring radius and angular distribution | Confirm no overlap at narrow widths |
| Accessibility | buttons, aria-pressed, live region, focus-visible, reduced-motion source checks | Keyboard and touch review |
| Responsive | CSS breakpoints and route build | Review 320px, 360px, tablet and desktop |
| Performance | existing compressed-JS budget assertion | Browser review if available |

The PR must include changed-file summary, CI evidence, desktop/mobile screenshots if browser capture is available, and known limitations. Any visual/browser test not executed must be marked not run.

## Acceptance criteria

- [ ] Pure Black theme with emerald/soft-light palette; no light-theme toggle.
- [ ] CORE prominent and integrated with identity.
- [ ] Equal angular spacing and fixed radius within each ring.
- [ ] Selection updates center and destination; reset works.
- [ ] Conventional navigation and language switching remain available.
- [ ] Existing bilingual routes and project/service details are preserved.
- [ ] Evidence boundaries and Search Console assets remain intact.
- [ ] Responsive from 320px; no overlap or horizontal overflow.
- [ ] Keyboard, focus, touch and reduced-motion behavior pass.
- [ ] Typecheck, source hygiene, regression assertions, production build and route verification pass.
- [ ] One feature branch and one consolidated PR; no direct main changes, merge or deployment.
