# Content Migration Map

Canonical source: src/data/site-content.json. Keep English and Bangla content paired. Reframe copy for the new information architecture; do not copy old layout text mechanically or invent new facts.

| Existing source | Destination | Migration rule |
|---|---|---|
| Site name, alternate name, roles and descriptions | Identity / CORE | Preserve canonical identity and truthful role wording |
| Location, timezone, availability | Identity facts / Contact | Preserve both locales and current factual values |
| Process and principles | Philosophy | Preserve all three process steps |
| Languages and skills | About / Ecosystem | Do not inflate proficiency |
| Social channels | Contact | Preserve profile URLs and groupings |
| Service groups and services | Services | Preserve all groups, slugs, descriptions and deliverables |
| Projects | Project index and case studies | Preserve five projects, repository/live links, state and boundaries |
| Experience | Experience timeline | Preserve all seven entries, dates, organizations and work details |
| research.verified | Research / Evidence | Keep evidence context and scope |
| research.experimental | Research / Evidence | Never present as production capability |
| research.notClaimed | Evidence / Limitations | Do not remove caveats |
| English and Bangla page content | Corresponding page templates | Preserve meaning, metadata and locale completeness |
| Project repo, evidence, boundary and state | Case studies / Evidence | Never fabricate metrics or status |
| SEO and route metadata | Static route generator | Preserve canonical, hreflang, JSON-LD, sitemap and 404 |

## Project-specific preservation

- Ternux: preserve native Termux/Linux workflow details and platform/device qualification.
- ADT: preserve Android tooling and ARM64 toolchain scope; do not imply universal device compatibility.
- LAI: preserve Bangla-first local AI runtime and Android automation scope; experimental inference paths remain qualified.
- GGEN: describe implemented creative/document studio scope only.
- Songjog: keep its existing project overview, repository and evidence in the full project index, even though the CORE orbit highlights four projects.

No unsupported benchmark, client, income, performance gain or shipped capability may be added.

## Routes and SEO

Preserve the 48-route bilingual matrix: 2 home routes, 14 shared page routes, 22 service-detail routes and 10 project-detail routes. Keep the retired Ternuxx redirect, canonical URLs, reciprocal hreflang, x-default, JSON-LD, sitemap, robots, 404 and Google Search Console verification assets.

## Language quality

- Bangla UI uses Bangla labels/content; English UI uses English labels/content.
- Proper project names, code identifiers and standard technical terms may remain in their established form.
- Review CORE labels, descriptions, CTA, reset and navigation in both locales.
- Verify Bangla line wrapping and touch layout at 320px and 360px.
