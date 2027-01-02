# Personal Digital Twin — Free-Only Production Pipeline

**Budget:** No paid services, credits, subscriptions, GPU rentals, asset purchases or premium plugins.
**Owner references:** Two portrait photographs supplied privately in this conversation. They are not stored in this repository.
**Current stage:** Procedural full-body blockout and rig created in a private hosted 3D scene. Likeness sculpt, visual approval, export validation and website integration remain open.

## Canonical direction

The portfolio presenter is the owner's own realistic 3D Digital Twin, based on owner-provided photographs. The fictional JAZARI robot/mascot is cancelled.

Target deliverable: a recognisable full-body humanoid with natural face and hair geometry, skin/clothing materials, a usable humanoid rig, named restrained gestures, and an optimised GLB plus editable source where practical. A procedural blockout is not the finished likeness.

## Privacy and reference handling

- Owner photographs are private source material. Never commit raw photos, face crops, embeddings or personal reference data to the public repository.
- The two supplied portraits are useful for front-face, hair, beard and clothing reference, but do not reveal complete side/back geometry or full-body proportions.
- The selected clothing direction is a deep teal-blue panjabi, based on the first supplied photo.
- Request side/profile or full-body views only when a specific modelling dependency requires them.
- Do not claim exact likeness or hidden-side accuracy without visual comparison and owner approval.

## Approved no-cost authoring route

- Hosted 3D scene editing was selected because it is available without installing Blender locally or renting a GPU. Scene building, editing and rendering in this route do not spend credits; AI image/video generation from a render is excluded.
- Blender-compatible Python `bpy` authoring in the hosted scene.
- Three.js/WebGL2 for browser rendering; GSAP for camera/section choreography.
- GitHub Actions for repeatable checks, subject to repository quota.
- If a future operation requests payment, credits, subscription or rental, stop and use a genuinely free/open-source alternative. Plugin installation alone is not proof of a free entitlement.

## Current hosted scene

- Project: `Sobuj Miah — Personal Digital Twin` (private hosted project; project link is shared in the conversation, not committed here).
- Committed scene revision: 3.
- Editable hero collection: 51 separate body/face/clothing parts.
- Clothing: deep teal-blue panjabi with collar, placket and buttons; charcoal trousers and dark shoes.
- Materials: procedural Principled BSDF values.
- Armature: 15 bones covering root, spine, head, both arms/hands and both legs/feet.
- Animation: named `Sobuj_Idle_Breathing` action, 120 frames at 30 fps, subtle breathing/head motion.
- Export: GLB 1,025,272 bytes; editable Blender scene 3,103,394 bytes.
- Preview: a 720×900 render was generated. The session could not retrieve the rendered image for agent visual inspection; framing, geometry quality, contact and likeness remain unverified.
- Important: the face is still a primitive-based blockout, not a sculpted realistic likeness. Separate rigid parts are bone-parented; skin deformation/weight painting has not been implemented or validated.

## Production milestones

1. **M0 — Private reference intake:** two portraits received; no raw reference files committed. More views only when needed.
2. **M1 — Full-body silhouette:** first editable full-body blockout created in teal-blue panjabi. Structural creation succeeded; visual approval pending.
3. **M2 — Rig and idle motion:** 15-bone armature and named idle action created. Animation samples and deformation/parenting still require visual audit.
4. **M3 — Likeness sculpt and materials:** not complete. Refine head shape, hairline, eyes, nose, beard and skin detail against private references.
5. **M4 — GLB export validation:** export exists, but normals, materials, bounds, animation playback and target-runtime compatibility have not been independently verified.
6. **M5 — Website integration:** not started. Integrate only an approved, validated GLB into the Three.js scene with lazy loading and a semantic non-WebGL fallback.
7. **M6 — Device QA:** not started. Test Android frame pacing, thermal behaviour, memory and battery impact before enabling the model by default.

## Acceptance criteria

- No paid service, credit, subscription, GPU rental or paid asset is used.
- Face similarity is reviewed against the owner's private references and approved by the owner.
- Mesh, materials, rig and animation are genuine editable 3D assets, not a photo plane or CSS illusion.
- Rig and animation are inspected at rest, peak and final frames; no unintended offsets or intersections.
- GLB is validated for bounds, normals, material compatibility, animation clips and payload size.
- Website integration is lazy-loaded and preserves readable content when WebGL or the model is unavailable.
- Mobile performance is measured on a real Android device.
- Claims reflect only evidence actually obtained; unresolved gates remain open.
