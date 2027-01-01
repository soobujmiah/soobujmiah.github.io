> **CANCELLED CONCEPT — HISTORICAL ONLY:** The fictional JAZARI robot specification was superseded by the owner's later direction for a personal face-based 3D Digital Twin. Do not create, commission, generate or integrate a JAZARI robot from this document. Current requirements are in [PORTFOLIO_DIRECTION_2027-01-01.md](PORTFOLIO_DIRECTION_2027-01-01.md).

# JAZARI — 3D Character, Environment & Cinematic Web Production Specification

**Status:** Proposed implementation specification; owner direction to use real 3D production rather than decorative template effects.
**Applies to:** JAZARI portfolio repository.
**Visual reference:** https://unseen.co/ — inspiration for interaction quality and cinematic craft only. Do not reproduce its identity, layouts, assets, source code or exact scenes.

---

## 1. Non-negotiable creative outcome

Build an original, coherent, real-time 3D portfolio experience in which JAZARI is a designed male humanoid digital companion inside a bespoke engineering environment.

This is not a conventional portfolio with a 3D object floating above cards. The 3D scene, camera, lighting, depth, typography and section transitions must work as one directed experience.

The site still has exactly five primary sections:
1. Home
2. About
3. Projects
4. Services
5. Contact

The human engineer remains the subject of the professional portfolio. JAZARI is the visual guide and narrative companion, not a replacement identity.

**Forbidden shortcuts**
- Do not substitute a static portrait, stock robot image, emoji, CSS-only robot silhouette, or generic dashboard for the actual JAZARI character.
- Do not call a scene “3D” if it is only layered gradients and CSS transforms.
- Do not use random particle backgrounds as a substitute for a designed environment.
- Do not make every section a repeated bordered card grid.
- Do not use a downloaded character without recording its source, licence and modification rights.
- Do not claim Blender/Cinema 4D/Three.js work exists until source files and exported assets are committed and validated.

## 2. Recommended production toolchain

### Primary asset creation
- **Blender**: primary 3D modelling, sculpting, retopology, UVs, PBR materials, rigging, animation, lighting, camera blocking, environment assembly and GLB export.
- **Cinema 4D**: optional alternative for motion-graphics/scene work only if already available and properly licensed. Do not make it a required dependency or purchase it for this project.
- **Krita / Inkscape / GIMP**: optional texture painting, decals, masks, diagrams and 2D finishing.
- **Python + Blender background mode**: reproducible asset generation, batch export, validation helpers and repeatable render scripts.

### Web runtime
- **Three.js + WebGL2**: primary browser 3D runtime.
- **GLSL / ShaderMaterial**: purposeful effects such as holographic scan lines, emissive pulse, controlled distortion, depth haze, energy flow and transition masks. Keep shaders readable and documented.
- **GSAP + ScrollTrigger**: section choreography, timeline sequencing, camera/keyframe interpolation and scroll progress mapping.
- **Lenis**: optional smooth-scroll layer only if it does not break native scrolling, accessibility or ScrollTrigger synchronization. Native scroll must remain usable.
- **GLTFLoader / DRACOLoader / KTX2Loader**: load optimized glTF/GLB, mesh compression and GPU texture formats when justified by measured support.
- Use vanilla TypeScript/Vite or the smallest framework justified by repository evidence. Do not introduce React/Next solely because a reference tutorial uses it.

### Tool availability gate
Before selecting tools, inspect the actual development environment and repository. Record tool names, versions and availability. Do not assume Blender, Cinema 4D, GPU render capability, browser automation or paid asset services are installed. Never install software on the owner's host or request elevated permissions without explicit approval.

## 3. JAZARI character production brief

### 3.1 Silhouette and proportions
Create an original, recognisable male humanoid android:
- Adult human-like proportions; elegant, athletic but not exaggerated.
- Head, neck, torso, shoulders, upper/lower arms, hands, pelvis, upper/lower legs and feet are clearly articulated.
- Face is refined and expressive but unmistakably synthetic.
- Eyes use restrained emerald/cyan emissive elements; avoid oversized cartoon eyes.
- A visible engineering core or energy chamber is integrated into the upper torso.
- Subtle geometric engraving/patterns may reference Islamic geometric craft; no sacred text, religious iconography, costume stereotype or costume-based identity.
- Surface language: graphite ceramic, brushed metal, satin titanium, controlled glass/translucent components, fine seams and small emissive channels.
- Palette: deep graphite/black, muted silver, emerald/teal emission, very limited warm metallic highlights.

### 3.2 Modelling stages
1. Block out silhouette and proportions using simple meshes.
2. Produce primary forms: head shell, face plate, torso, shoulder armour, forearms, hands, hip/leg armour, feet and core.
3. Establish clean topology and deformation-friendly edge loops around joints.
4. Retopologise where sculpt detail creates excessive polygon density.
5. UV unwrap only where texture maps are needed; use procedural materials where cheaper.
6. Build PBR materials: base colour, metallic, roughness, normal and emissive as appropriate.
7. Add small detail meshes only where they improve silhouette or close-up quality.
8. Create LOD variants or simplified mobile mesh if measured performance requires it.
9. Name objects, materials, armature bones and actions consistently.
10. Save the editable Blender source file, not only the exported GLB.

### 3.3 Rig and animation
Create a humanoid armature with:
- Root / pelvis / spine / chest / neck / head.
- Clavicle, upper arm, forearm, wrist and hand bones.
- Finger bones only to the level required by hero gestures.
- Thigh, shin, ankle and foot bones.
- Eye aim or head-look control if feasible.

Minimum animation actions:
- `idle_breathing`: subtle chest/shoulder motion, minimal.
- `awakening`: eyes and core illuminate; head raises/turns toward camera.
- `look_at_viewer`: controlled head/eye tracking, not continuous jitter.
- `present_identity`: one restrained hand gesture reveals identity UI.
- `present_project`: arm/hand gesture toward a floating project object.
- `present_services`: open-palm or hologram interaction.
- `contact_signal`: calm final acknowledgement gesture.

Animation must be authored as named actions/actions clips and exported as glTF animation clips. Avoid procedural bone movement that cannot be paused or synchronised with scroll.

## 4. Environment and world-building

Create one original environment with reusable scene zones rather than five unrelated backgrounds.

### Environment concept: The Engineering Nexus
A quiet, vast, dark architectural space with:
- A central circular or polygonal platform.
- Layered architectural rings / portal geometry.
- Deep spatial background with restrained fog/volumetric impression.
- A few carefully placed structural frames, suspended panels and light sources.
- Subtle geometric motifs embedded into architecture, not pasted everywhere.
- A floor with controlled reflections and contact shadows.
- Distant silhouettes and parallax layers for scale.
- An emerald energy source or core that visually connects to JAZARI.

Environment zones may transform through camera movement:
- Home: awakening chamber / portal.
- About: calm identity and engineering-method area.
- Projects: project artefacts appear as distinct spatial objects or framed scenes.
- Services: capability nodes / modular holographic workbench.
- Contact: quieter communication gateway.

Do not load five separate high-cost worlds if one scene can be transformed with visibility groups, lighting and camera choreography.

## 5. Mesh, depth and composition requirements

Use real geometry with deliberate depth:
- Hero character: foreground focal object.
- Environment structures: midground framing geometry.
- Distant architecture/particles: background scale cues.
- Text and navigation: HTML DOM overlays for legibility, not baked into textures.
- Project objects: custom meshes, modelled artefacts, or carefully designed 3D frames.
- Use depth testing, physically plausible lighting where appropriate, ambient occlusion/baked shading only where performant, and controlled fog/haze.

Mesh standards:
- Prefer clean topology and instancing for repeated geometry.
- Avoid excessive subdivisions and unnecessary hidden geometry.
- Use normal maps for fine detail rather than dense geometry when suitable.
- Use mesh compression (Meshopt or Draco) only after verifying loader compatibility and actual benefit.
- Use texture atlases or shared materials where practical.
- Keep transparent materials limited; overdraw is expensive on mobile.
- Avoid expensive real-time shadow maps for every light; use one controlled key shadow or baked/contact shadow where possible.

## 6. Camera and cinematic direction

Camera motion must tell the story. It must not be random.

Required shot language:
1. **Establishing shot** — wide environment, low-intensity light, JAZARI silhouette at distance.
2. **Dolly-in** — slow controlled push toward the character.
3. **Reveal** — eye/core illumination timed to camera arrival.
4. **Hero orbit/pan** — a small arc around JAZARI to reveal volume and material; avoid dizzying 360-degree spins.
5. **Identity composition** — camera settles; DOM identity typography enters with precise timing.
6. **Section transition** — camera travels through/around a portal or spatial frame into the next zone.
7. **Project showcase** — camera shifts focus to each of the four project artefacts; use depth and parallax.
8. **Final pull-back** — contact environment opens with calm negative space.

Implementation:
- Author camera beats as named timeline labels.
- Map scroll progress to deterministic timeline progress; scrolling backward must reverse cleanly.
- Use easing only at intentional boundaries; avoid fighting native scroll.
- Keep camera roll near zero unless a specific shot requires it.
- Do not animate camera position and target independently in ways that cause unintended drift.
- Add reduced-motion mode: replace long camera travel with short fades/static compositions.
- On mobile, shorten travel distance and reduce parallax amplitude.

## 7. WebGL, shaders and visual effects

Use Three.js/WebGL2 for actual scene rendering. Add GLSL only where it materially improves the experience.

Permitted, purposeful effects:
- Fresnel rim light on character and portal edges.
- Emissive pulse controlled by timeline.
- Holographic scan-line shader on limited surfaces.
- Depth-based atmospheric fade.
- Subtle vertex displacement on a transition membrane or portal.
- Controlled image/plane distortion for project reveal.
- Procedural particles with deterministic count and bounded movement.
- Subtle bloom only if performance and readability remain acceptable.

Shader engineering requirements:
- Keep shader source in named files under the scene module.
- Document uniforms and their controlling timeline values.
- Clamp effect intensity and pixel ratio.
- Provide a non-shader fallback for unsupported hardware.
- Do not make text readability depend on shader output.
- Avoid full-screen multi-pass effects unless measured and budgeted.

## 8. Section-by-section cinematic storyboard

### HOME — The Awakening
- Start with a near-black environment and a readable HTML skip/continue option.
- Reveal distant architectural geometry and a faint emerald core.
- Camera slowly dollies in.
- JAZARI silhouette resolves into the final model.
- Eye and torso core illumination synchronise with a restrained soundless visual cue.
- Character turns toward visitor.
- Identity typography appears in DOM, with the exact title: **An Independent Software and System Engineer**.
- CTA moves visitor into About.
- No autoplay audio.

### ABOUT — Meet the Maintainer
- Camera moves from hero to a side/three-quarter view.
- JAZARI presents a floating engineering workflow hologram.
- Seven steps appear in exact order: Understand → Architect → Build → Test → Diagnose & Resolve → Verify → Document.
- Human profile copy remains semantic HTML and selectable.
- Operations capability receives a distinct visual treatment, not a generic card.

### PROJECTS — The Engineering Universe
Show exactly four projects, in order:
1. Ternux
2. ADT
3. DroidNux
4. Songjog

Each project gets an original spatial artefact/scene, but do not invent product features or metrics. The visitor can select/drag/tap a project; selection moves camera focus and updates DOM details. The same project content must remain accessible without WebGL.

### SERVICES — The Capability Workshop
Present the seven approved service groups through a spatial workbench or modular capability system. Each category must be independently readable and tappable. Keep Android app development separate from Android device support. Keep Windows and Linux computer support together in the cross-platform computer category.

### CONTACT — Open a Connection
- Environment quiets and camera settles.
- JAZARI gives a restrained final acknowledgement.
- Seven exact channels only: GitHub, LinkedIn, Telegram, DEV Community, About.me, email, WhatsApp.
- Preserve the owner's existing WhatsApp conversation destination exactly; never guess or replace it.
- All links remain standard accessible anchors in DOM.

## 9. Repository asset pipeline and required deliverables

All authored assets and source files must live in the repository with a clear provenance trail.

Suggested structure (adapt only after the M1 architecture audit):
```
public/
  assets/
    jazari/
      models/
        jazari-hero.glb
        jazari-mobile.glb
      environments/
        engineering-nexus.glb
      textures/
      posters/
      fallbacks/
      audio/                 # optional; no autoplay
src/
  scene/
    core/
    camera/
    choreography/
    characters/
    environments/
    materials/
    shaders/
    interactions/
    loaders/
    fallbacks/
  motion/
  sections/
  styles/
  content/
assets-source/
  blender/
    jazari-character.blend
    engineering-nexus.blend
  scripts/
    blender/
      build_jazari.py
      export_gltf.py
      validate_assets.py
  storyboards/
  renders/
  licences/
docs/
  ASSET_MANIFEST.md
  JAZARI_3D_PRODUCTION_SPEC.md
```

Required source-controlled deliverables:
- Editable `.blend` source for character and environment.
- Exported `.glb` runtime asset(s).
- Named animation clips.
- Texture sources and exported maps when used.
- Blender Python scripts for repeatable export/validation where practical.
- Storyboard/camera shot list and preview renders.
- `docs/ASSET_MANIFEST.md` with file, source, author, licence, modifications, generation method and intended use.
- Fallback poster/image or lightweight 2D scene.
- No unlicensed third-party model, font, texture, HDRI or sound.

Large binary policy:
- Measure file sizes before committing.
- Prefer optimized GLB and compressed textures.
- Do not commit caches, temporary renders, simulation bakes or duplicate exports.
- If source files exceed Git hosting limits, use Git LFS only after checking availability and owner approval. Never silently move assets to an external service.

## 10. Performance and progressive enhancement

This is an Android-first portfolio. It must work on ordinary mobile devices, not only desktop GPUs.

Required runtime behaviour:
- Semantic HTML content is available before WebGL loads.
- Lazy-load Three.js and heavy models after first paint/when needed.
- Show a designed poster/fallback while loading.
- Cap device pixel ratio (start conservatively; tune by measurements).
- Pause rendering when the canvas is offscreen or the tab is hidden.
- Respect `prefers-reduced-motion`.
- Detect WebGL2 and gracefully disable 3D when unsupported.
- Provide touch controls and keyboard-accessible DOM controls.
- Avoid pointer-only interactions.
- Reduce particles, shadows, post-processing and model detail on mobile/low-tier profile.
- Keep scroll input responsive; never lock the visitor into an animation.
- Do not require audio.
- Ensure all content, links and navigation work if JavaScript/WebGL fails.

Initial budgets to validate and refine with actual measurements:
- Initial HTML/CSS/JS critical path should be lean; do not eagerly download all 3D assets.
- Hero model target: approximately 2–4 MB compressed GLB where visual quality permits.
- Total first-interaction 3D payload target: approximately 5 MB or less before optional project assets.
- Keep mobile render resolution capped and adapt quality based on measured frame time.
- Target stable 30–60 FPS on tested devices; do not promise 60 FPS without measurement.
- Record Lighthouse/Pagespeed and real-device results; no fabricated scores.
- Track LCP, CLS and INP. Treat thresholds as test targets, not guaranteed claims.

## 11. Accessibility and interaction
- DOM text, links and buttons remain semantic.
- Keyboard can navigate all sections and project choices.
- Focus state remains visible above canvas.
- Touch gestures never replace visible controls.
- Reduced-motion mode uses short transitions and static framing.
- Contrast must remain readable over moving backgrounds.
- Provide a visible “Skip animation / Continue” action.
- Sound remains off unless the visitor explicitly enables it.

## 12. Acceptance gates

### Gate A — Asset authenticity
- [ ] Editable Blender source exists.
- [ ] JAZARI is a real articulated 3D humanoid mesh, not a still image.
- [ ] Armature and named animation clips exist.
- [ ] Environment uses real 3D geometry.
- [ ] GLB opens in a glTF viewer and browser loader.
- [ ] Asset manifest records provenance/licences.

### Gate B — Cinematic vertical slice
- [ ] One complete Home scene works end-to-end.
- [ ] Camera dolly/pan/orbit is deterministic and reversible.
- [ ] Character awakening and one gesture are timeline-controlled.
- [ ] At least one real shader effect is present and documented.
- [ ] DOM text remains readable and accessible.
- [ ] Mobile fallback and reduced-motion mode work.

### Gate C — Five-section integration
- [ ] Exactly five sections exist in approved order.
- [ ] Exactly four projects appear in approved order.
- [ ] Seven service categories are correctly separated.
- [ ] Seven contact channels only.
- [ ] Project and service interactions work with mouse, keyboard and touch.
- [ ] No placeholder links or invented claims.

### Gate D — Verification
- [ ] Production build succeeds.
- [ ] Tests/lint/type checks pass where configured.
- [ ] Asset validation passes.
- [ ] Responsive checks cover phone/tablet/desktop.
- [ ] WebGL failure fallback verified.
- [ ] Reduced-motion and keyboard checks completed.
- [ ] Performance measurements recorded on actual devices.
- [ ] SEO metadata, canonical, sitemap and Search Console verification are preserved/integrated using the owner's verified token/file.
- [ ] Progress tracker records commands and evidence.

A screenshot alone is not proof of a 3D implementation. The source model, GLB, animation, scene code and successful runtime evidence are required.

## 13. Execution order — do not skip

1. Re-audit repository and environment; report exact current state.
2. Decide web stack based on actual repository and deployment constraints.
3. Produce JAZARI concept sheets and a model/rig/animation plan.
4. Build Blender blockout and validate proportions/silhouette.
5. Finish character mesh, materials, rig and minimum animation clips.
6. Build the Engineering Nexus environment and camera storyboard.
7. Export GLB and validate model, animation, materials, texture size and file size.
8. Build the Three.js vertical slice with GSAP camera choreography.
9. Verify mobile fallback, touch, keyboard, reduced motion and performance.
10. Extend to About, Projects, Services and Contact.
11. Complete SEO, accessibility, tests and deployment readiness.
12. Update progress after each gate; do not mark unverified work complete.

If Blender/Cinema 4D or a required tool is unavailable, do not fake the result. Record the missing capability, identify a no-cost alternative, and continue with work that can be performed safely. Ask the owner only if a paid tool, purchase, external account, or privileged installation is genuinely required.
