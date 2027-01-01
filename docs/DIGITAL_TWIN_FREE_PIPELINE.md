# Personal Digital Twin — Free/Open-Source Production Pipeline

**Status:** Active direction; replaces the previous fictional JAZARI character concept.
**Budget constraint:** Zero paid services, credits, subscriptions, GPU rentals or asset purchases.

## Canonical creative direction

The portfolio presenter is Sobuj Miah's own realistic 3D digital twin, based on photographs supplied by the owner. Do not create or retain a fictional robot/mascot as the primary presenter. The human engineer remains central.

Target asset: a realistic full-body humanoid with recognisable facial likeness, natural skin and clothing materials, a usable skeleton, and restrained presentation gestures. Required runtime delivery is an optimised GLB plus editable source where possible.

## Free-first toolchain

- Blender: modelling, sculpting, retopology, UVs, PBR materials, rigging, animation, scene assembly and GLB export.
- Open-source local reconstruction/photogrammetry tools: evaluate only after confirming current licence, hardware requirements and actual availability.
- Three.js/WebGL2: browser rendering and interaction.
- GSAP: camera and section choreography.
- glTF Transform: inspect and optimise GLB exports.
- GitHub Actions: repeatable build and static checks, subject to available repository minutes and quotas.

No paid image-to-3D generation endpoint, hosted GPU, credit-based service or subscription may be invoked. A service is not considered free merely because it has an installed plugin or a free account.

## Reconstruction constraints

A single portrait does not contain full 3D information. The production process must not claim exact likeness or hidden-side accuracy without inspection. If more reference views are needed, request front, left/right three-quarter and full-body photos from the owner. Do not publish raw personal photographs in the public repository. Keep reference images private and use only generated/owner-approved deliverables for public assets.

## Milestones

1. **M0 — Source and tool audit:** inspect supplied photos, current environment, free tools, licences and hardware limits. No installation or permission escalation on the owner's host without approval.
2. **M1 — Face/head blockout:** create a first editable head/face model and compare against the owner's references.
3. **M2 — Full body and clothing:** build a proportionally consistent full-body model and PBR materials.
4. **M3 — Rig and motion:** humanoid armature, weight validation and named gestures for identity, projects, services and contact.
5. **M4 — Export and optimise:** validate GLB geometry, materials, animations, bounds and payload size.
6. **M5 — Website integration:** load the approved model into the Three.js scene with scroll-aware camera choreography and a semantic non-WebGL fallback.

## Acceptance

- No paid service or credit is used.
- Face similarity is reviewed against owner-provided references.
- Mesh, materials, rig and animation are real editable 3D assets, not a photo plane or CSS illusion.
- Blender source and validated GLB are retained in the repository when practical.
- Model is optimised and tested on mobile.
- All claims are evidence-based; incomplete gates remain explicitly open.

## Current limitation

The first website foundation may use an original procedural architectural environment while the personal model is being built. It must not render a fake human or imply that a digital twin already exists.
