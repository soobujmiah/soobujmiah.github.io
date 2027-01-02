# Asset Manifest

**Last updated:** 2027-01-02
**Policy:** Private source photographs and personal references are never committed to this public repository. Every published asset must have recorded provenance and licence before it is added.

| Asset | Path | Source / author | Licence / rights | Status |
|---|---|---|---|---|
| Portfolio HTML, CSS, TypeScript and custom shaders | `index.html`, `src/style.css`, `src/main.ts`, `src/scene.ts`, `src/shaders.ts` | Original repository code for Sobuj Miah | Repository terms to be confirmed | Implemented and deployed; ten routes checked after production deployment |
| Procedural Engineering Nexus scene and custom GLSL membrane | `src/scene.ts`, `src/shaders.ts` | Original code; no external 3D asset | Original repository code | Implemented; lazy-loaded; WebGL2/fallback checks passed in CI |
| Favicon | `public/favicon.svg` | Original hand-authored SVG | Original / no third-party rights | Implemented; referenced |
| Apple touch icon | `public/apple-touch-icon.png` | Original generated icon (Pillow) | Original / no third-party rights | Implemented; referenced |
| Open Graph image | `public/og-image.png` | Original generated image (Pillow) | Original / no third-party rights | Implemented; referenced by OG/Twitter metadata (1200×630) |
| Robots and sitemap | `public/robots.txt`, `public/sitemap.xml` | Original repository content | n/a | Implemented and deployed |
| Three.js | npm dependency `three@0.182.0` | Three.js authors | MIT | Runtime dependency; lazy-loaded 3D chunk |
| GSAP | npm dependency `gsap@3.14.2` | GreenSock | GSAP standard licence | Runtime dependency; motion choreography |
| TypeScript, Vite, Vitest, Playwright, axe-core, ESLint | dev dependencies | Upstream projects | Upstream open-source licences (see `package-lock.json`) | Development only |
| Typography | CSS system font stacks | Local operating-system fonts | n/a | Implemented; no external font request |
| Personal Digital Twin blockout | Private hosted 3D scene, revision 2 | Procedural geometry created for Sobuj Miah using private owner photo references | Owner-directed work; no third-party model asset | 36 body/face/clothing parts; 15-bone armature; idle action. **Not likeness-approved or integrated.** |
| Digital Twin GLB export | Private hosted scene export, 946,508 bytes | Blender-compatible scene export | Owner-directed work; review required | Exists but not visually inspected, independently validated or added to public repository |
| Private reference photographs | Not in repository | Owner | Private; do not publish raw source | Received in conversation; not committed |
| Additional 3D models, textures, sounds, fonts | None recorded | — | — | Not present |

No Google Fonts runtime dependency is used. If a licensed font or external asset is added later, record its licence, files and provenance here before use.
