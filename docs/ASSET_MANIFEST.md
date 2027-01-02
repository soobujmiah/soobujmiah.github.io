# Asset Manifest

**Last reconciled:** 2027-01-02  
**Policy:** Raw personal photographs and private references are never committed to this public repository. Every published asset must have recorded provenance and rights.

| Asset | Path | Provenance | Rights / licence | Status |
|---|---|---|---|---|
| Portfolio source | `index.html`, `src/*`, `scripts/*` | Repository implementation | No repository `LICENSE` file was found; public visibility does not grant reuse rights. | Implemented; main-branch CI and deployment passed in run 53266284090. |
| Procedural Engineering Nexus scene and GLSL shader | `src/scene.ts`, `src/shaders.ts` | Original repository implementation | No repository-level licence declared. | Deployed; lazy-loaded. Not the owner's Digital Twin. |
| Favicon | `public/favicon.svg` | Original hand-authored SVG | No third-party asset identified. | Present and referenced. |
| Apple touch icon | `public/apple-touch-icon.png` | Original generated icon | No third-party asset identified. | Present and referenced. |
| Open Graph image | `public/og-image.png` | Original generated image | No third-party asset identified. | Present; referenced by social metadata. |
| Robots and sitemap | `public/robots.txt`, `public/sitemap.xml` | Generated/maintained repository content | n/a | Present; deployed. |
| Three.js | npm dependency `three@0.182.0` | Upstream Three.js | MIT (see upstream package) | Runtime dependency; scene chunk about 620.78 kB (about 175 kB gzip), lazy-loaded. |
| GSAP | npm dependency `gsap@3.14.2` | GreenSock | GSAP standard licence; check current terms for any redistribution/use beyond the present package | Runtime dependency; used for motion. |
| TypeScript, Vite, Vitest, Playwright, axe-core, ESLint | `package.json`, `package-lock.json` | Upstream projects | Individual upstream licences; inspect lockfile/package metadata for a full inventory. | Development dependencies; CI passed. |
| Typography | CSS system font stacks | Local system fonts | n/a | No external font fetch configured. |
| Blender GLB export helper | `assets-source/scripts/blender/export_gltf.py` | Repository script | Original script; no repository-level licence declared. | Present; not executed against an approved model. |
| GLB validator | `assets-source/scripts/validate_glb.py` | Repository Python script | Original script; no repository-level licence declared. | Present; no production GLB to validate. |
| Personal Digital Twin | No model asset | Requires private owner references and owner approval | Output rights/consent must be confirmed | **Not created.** No approved mesh, rig, animation or GLB. |
| Private reference photographs | Not in repository | Owner | Private; consent required | **Not committed.** |
| Additional 3D models, textures, audio or external fonts | None identified in current tree | — | — | Not present. |

## Licensing note

The repository has no root `LICENSE` file in the audited tree. Do not describe all repository code as MIT/open source. Before inviting reuse or distributing a code package, the owner should choose and add an appropriate repository licence. This is separate from third-party dependency licences.
