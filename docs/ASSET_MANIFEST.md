# Asset Manifest

**Last updated:** 2027-01-02
**Policy:** Private source photographs and personal references are never committed to this public repository. Every published asset must have recorded provenance and licence before it is added.

| Asset | Path | Source / author | Licence / rights | Status |
|---|---|---|---|---|
| Portfolio HTML, CSS, TypeScript and custom shaders | `index.html`, `src/style.css`, `src/main.ts`, `src/scene.ts`, `src/shaders.ts` | Original repository code for Sobuj Miah | No `LICENSE` file currently present; repository usage rights are not declared | Implemented; build, typecheck, lint and 40/40 browser QA pass |
| Procedural Engineering Nexus scene and custom GLSL membrane | `src/scene.ts`, `src/shaders.ts` | Original code; no external 3D asset | Repository licence | Implemented; lazy-loaded; WebGL2/fallback verified |
| Favicon | `public/favicon.svg` | Original hand-authored SVG | Original / no third-party rights | Implemented; referenced |
| Apple touch icon | `public/apple-touch-icon.png` | Original generated icon (Pillow) | Original / no third-party rights | Implemented; referenced |
| Open Graph image | `public/og-image.png` | Original generated image (Pillow) | Original / no third-party rights | Implemented; referenced by OG/Twitter metadata (1200×630) |
| Robots and sitemap | `public/robots.txt`, `public/sitemap.xml` | Original repository content | n/a | Implemented; deployed on GitHub Pages |
| Three.js | npm dependency `three@0.182.0` | Three.js authors | MIT | Runtime dependency; lazy chunk 620.45 kB (174.86 kB gzip) |
| GSAP | npm dependency `gsap@3.14.2` | GreenSock | GSAP standard licence | Runtime dependency; choreography |
| TypeScript, Vite, Vitest, Playwright, axe-core, ESLint | dev dependencies | Upstream projects | Upstream open-source licences (see `package-lock.json`/`node_modules`) | Development only; not shipped in the production bundle |
| Typography | CSS system font stacks | Local operating-system fonts | n/a | Implemented; no external font request |
| Personal Digital Twin | Not created | Owner photographs (private) + free Blender workflow | Owner-provided references; output rights to be confirmed | **Blocked** — hosted procedural blockout rejected by owner; no approved likeness mesh, rig, animation, GLB or integration |
| Private reference photographs | Not in repository | Owner | Private; consent/rights required | **Not committed** — kept outside the public repo |
| Additional 3D models, textures, sounds, fonts | None yet | — | — | Not present |

No Google Fonts runtime dependency is used. If a licensed font is added later, record its licence, files and self-hosting/provenance here before use.