# Personal Digital Twin Asset Pipeline

This directory contains source-controlled tooling and planning material for a future owner-approved personal Digital Twin. It does not currently contain a finished personal model.

## Privacy and rights

Raw reference photographs and private images must never be committed to this public repository. Keep them in a private, owner-controlled location. Only owner-approved generated deliverables may be published. Record provenance, licence and publication approval in `docs/ASSET_MANIFEST.md`.

## Current inventory

- `scripts/blender/export_gltf.py` — Blender GLB export helper exists in the repository. It has not yet been executed against an approved personal model.
- `scripts/validate_glb.py` — standard-library GLB container/JSON and buffer-size validator exists. It has not been run against a production Digital Twin because no approved GLB exists.
- `storyboards/home-awakening.md` — environment and future model staging storyboard.
- `references/README.md` — private reference intake and consent guidance.
- No approved `.blend`, personal head/body mesh, rig, animation clips or GLB is present.

## Required reference intake

A single portrait does not contain full 3D information. When the modelling stage is ready, request front, left/right three-quarter and (if available) profile face views; full-body standing reference; hands and intended clothing details. Ask for explicit consent to create a personal digital double and clarify whether the resulting model may be published.

Do not invent facial or body details that cannot be reconstructed from supplied references. Record limitations for missing views. Never place raw references in this public repository.

## Free-first tools

- Blender — modelling, sculpting, retopology, UVs, PBR materials, rigging, animation and GLB export.
- Legally compatible local reconstruction tools — evaluate only after licence, hardware and runtime audit.
- Three.js/WebGL2 — browser rendering.
- GSAP — deterministic motion choreography.
- The existing Python validator — structural GLB checks.

No paid image-to-3D service, hosted GPU, credit-based generation, subscription or rental is permitted. Do not install tools on the owner's host or change permissions without explicit approval.

## Pipeline

1. Audit private references, consent, tool availability, hardware and licences.
2. Create a head/face blockout; compare all supplied views and obtain owner likeness approval.
3. Build full body and clothing with recorded assumptions for unseen features.
4. Create and validate a humanoid rig and named animation actions.
5. Export GLB using the checked-in Blender helper.
6. Validate GLB structure with `python3 assets-source/scripts/validate_glb.py path/to/model.glb --max-mb 8`; this checks the container and basic declarations, not full visual correctness.
7. Review topology, normals, UVs, materials, skeleton, animation, bounds and payload in Blender/a glTF viewer.
8. Integrate lazily in Three.js with accessible DOM content, reduced-motion and non-WebGL fallback.
9. Test on physical Android hardware before claiming device acceptance.

## Export helper

```bash
blender --background /path/to/approved-digital-twin.blend --python assets-source/scripts/blender/export_gltf.py -- /path/to/output.glb
```

The helper is present, but has not been validated against a real approved model in this project. Treat this command as a documented usage example, not completed export evidence.

## GLB validation helper

```bash
python3 assets-source/scripts/validate_glb.py path/to/model.glb --max-mb 8
```

This checks GLB container structure and basic buffer declarations. It does not prove good topology, correct rigging, likeness, animation quality or mobile runtime performance.
