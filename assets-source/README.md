# Digital Twin asset pipeline

This directory is reserved for the owner's approved personal Digital Twin source assets and reproducible export tooling.

## Privacy rule

Raw reference photographs and private images are **never** committed to this public repository. Keep them in a private, owner-controlled location. Only generated, owner-approved outputs (editable source where appropriate, validated GLB, and approved renders) may be added, and every asset must be recorded in `docs/ASSET_MANIFEST.md` with provenance and licence.

## Required reference intake

A single portrait does not contain full 3D information. Before modelling, request:

- Neutral, even-front lighting; no heavy filters, beautification or extreme wide-angle distortion.
- Face reference: front, left three-quarter, right three-quarter, and a clean profile if available.
- Full-body reference: standing, arms relaxed, neutral expression, whole body in frame, floor visible.
- Hands: front, back and both sides, enough to model finger proportions.
- Clothing reference: the intended professional outfit or a clear description/material reference.
- Optional: beard/mustache, hair length/style, glasses, and any distinctive features the owner wants represented.
- Written confirmation that the owner consents to these images being used to create a personal digital double and to publish the approved result (or a non-published internal result).

Do not invent facial or body details that cannot be reconstructed from supplied references. If a reference angle is missing, record the limitation and do not claim hidden-side accuracy.

## Tool audit

Check actual availability before use:

- Blender (free, open source) — modelling, sculpting, retopology, UVs, PBR materials, rigging, animation, lighting, camera blocking, GLB export.
- glTF Transform / Blender validator — inspection and optimization.
- A headless or physical mobile browser for runtime checks.
- No paid image-to-3D service, hosted GPU, credit-based generation or rental is permitted.

If Blender is unavailable, stop that operation and use a free alternative; do not substitute a stock or fictional human model. The current website may continue with the original procedural environment while the model work is blocked.

## Pipeline

1. **Audit** — confirm references, rights, hardware, Blender version and free tool availability.
2. **Head/face blockout** — build an editable head and compare against every supplied view; pause for owner review before detail work.
3. **Full body and clothing** — build proportionally consistent body, hands, feet and professional clothing; add PBR materials.
4. **Rig** — humanoid armature with spine, shoulders, arms, hands, legs, feet and head/eye controls; validate weights.
5. **Animate** — named clips: idle breathing, awakening, look-at-viewer, present identity, present project, present services, contact signal. Keep gestures restrained and scroll-synchronizable.
6. **Environment** — build or extend the Engineering Nexus as real geometry, lighting and depth; reuse one scene across sections.
7. **Export and optimize** — GLB with animations, reasonable polygon/texture budget, LOD or mobile variant if measured; validate with the script below.
8. **Integrate** — load lazily in Three.js, keep semantic HTML and a non-WebGL fallback, respect reduced motion and pause offscreen.
9. **Review** — visual and likeness review against references, mobile performance, accessibility and console checks; update the asset manifest.

## Export helper

From Blender's background mode, point the script at the scene/collection and output path:

```bash
blender --background /path/to/approved-digital-twin.blend --python /path/to/export_gltf.py -- /path/to/output.glb
```

The repository does not currently contain an approved `.blend` source or the referenced export helper. Treat this as a template command only; add and verify a real export script before relying on it. Do not use the rejected hosted procedural blockout as the source model.

## GLB validation helper

```bash
python3 assets-source/scripts/validate_glb.py path/to/model.glb --max-mb 8
```

Checks the GLB container, JSON chunk, accessor/buffer consistency, animation clips and optional size budget. Exit code is non-zero on failure.