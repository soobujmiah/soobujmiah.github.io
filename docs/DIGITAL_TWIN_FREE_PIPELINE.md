# Personal Digital Twin — Free/Open-Source Production Pipeline

**Status (2027-01-02):** Website environment is deployed; personal Digital Twin production is not started. Feasibility research is documented. A full reconstruction pipeline meeting Android/ARM64, zero-cost and public/commercial licensing constraints has not been verified.
**Budget:** zero paid services, credits, subscriptions, GPU rentals or asset purchases.

## Canonical direction

The intended presenter is the owner's realistic personal 3D Digital Twin, based on owner-provided private references. The fictional JAZARI robot/mascot is cancelled. The deployed procedural Three.js environment is not a Digital Twin and must not be described as one.

Target: recognisable full-body human model, owner-reviewed facial likeness, natural skin/clothing materials, usable humanoid rig, restrained named animation clips, editable source where practical and validated GLB for the web runtime.

## Current feasibility findings

- MediaPipe Face Landmarker on Android is a possible local capture/landmark foundation (478 estimated 3D landmarks, 52 blendshapes and transformation matrices). It does not create a complete head, scalp, ears, rear-head geometry, textured watertight mesh or full body.
- STFR's documented pipeline depends on CUDA/NVIDIA GPU and several command-line reconstruction components; it is not a fit for the current Android/ARM64-only, no-GPU-rental constraints.
- DECA and EMOCA carry non-commercial research restrictions and are not cleared for public/commercial portfolio use.
- Face3Dv3 has unresolved licence and build provenance.
- Blender is the intended open-source authoring tool, but availability in the current execution environment has not been established by this repository audit. Do not claim it is installed or unavailable without a fresh environment check.
- No approved personal mesh, rig, animation or GLB exists in the public repository.
- Raw personal photos must stay private; never commit them to this public repository.

Detailed evidence and caveats: [Android Face Reconstruction Feasibility](ANDROID_FACE_RECONSTRUCTION_FEASIBILITY.md).

## Work stages and gates

1. **Private capture prototype:** evaluate MediaPipe Android capture/landmark flow locally. It is only a data-acquisition and landmark tool, not the final reconstruction.
2. **Geometry strategy:** find or implement a legally compatible head-template/multi-view geometry workflow that can run within the real hardware and zero-budget constraints. Validate output rights and dependencies first.
3. **Owner likeness review:** compare a private head blockout against supplied reference views. Do not proceed to fine detail until the owner approves likeness.
4. **Body and materials:** build body/clothing proportionally from available references; record unknown/assumed features.
5. **Rig and animation:** create and validate a humanoid rig and named, controllable animation clips.
6. **GLB validation:** inspect topology, normals, UVs, materials, skeleton, animation, bounds and payload.
7. **Web integration:** lazy-load the approved GLB into Three.js; preserve keyboard/touch controls, reduced-motion and non-WebGL fallback.
8. **Physical validation:** test actual Android frame pacing, GPU load, thermal behaviour, battery and touch interaction.

## Input and privacy gate

When the geometry stage is genuinely ready, request the minimum required private multi-angle references: front, left/right three-quarter, profile (if available), full body and clothing details. Ask for explicit consent to create a personal digital double and whether the output may be published. Keep raw references outside this public repository. Never infer hidden-side details or claim exact likeness without review.

## Rejected paths

- Rejected procedural humanoid blockout: owner found it unlike the real person; never integrate it as the Digital Twin.
- STFR: incompatible with current no-NVIDIA-GPU/Android-only constraints.
- DECA/EMOCA: licensing not cleared for public/commercial output.
- Face3Dv3: licence/build provenance unresolved.

## Acceptance criteria

- Zero paid services or credits.
- Real editable geometry and materials, not a photo plane, stock avatar or CSS figure.
- Owner-reviewed likeness and recorded limits for unseen geometry.
- Validated humanoid rig and named animation clips.
- Validated GLB, provenance and rights.
- Responsive browser integration with accessible fallback and reduced-motion support.
- Physical Android performance evidence before claiming device acceptance.
