# Android / Termux Face Reconstruction Feasibility

**Assessment date:** 2027-01-02  
**Target device:** Redmi Turbo 4 Pro, Snapdragon 8s Gen 4, Android 16, ARM64  
**Constraints:** zero paid services, no rented GPU, no private-photo upload to third-party services, public/commercial portfolio rights required.

## Decision

No verified, end-to-end, free and commercially cleared photo-to-production-head pipeline has been established for the current Android/ARM64-only environment. Do not generate another primitive stand-in and do not integrate a face mesh until its visual quality and rights are reviewed.

The best immediate on-device building block is Google's MediaPipe Face Landmarker Android sample. It can process a still image or camera stream and provides 478 estimated 3D facial landmarks, 52 expression blendshapes and facial transformation matrices. This is useful for capture guidance, landmark fitting, facial animation and validation. It is **not** a complete head reconstruction: it does not infer the scalp, ears/back of head, hidden geometry or a fully textured, watertight production mesh.

## Candidate assessment

| Candidate | What it provides | Environment / rights | Decision |
|---|---|---|---|
| [MediaPipe Face Landmarker Android sample](https://github.com/google-ai-edge/mediapipe-samples/tree/main/examples/face_landmarker/android) | Android camera/gallery inference; 478 3D landmarks, 52 ARKit blendshapes and transform matrices | Android 9+ sample; Android Studio, SDK 36, JDK 17+; CPU/GPU delegate option. Google sample repository is Apache-2.0; verify model asset terms before redistribution. | **Use as capture/landmark foundation**, not as the final head mesh. |
| [STFR](https://github.com/yxuhan/STFR) | Textured, topologically consistent 3D facial geometry from a smartphone video | GPL-3.0 repository, but its pipeline requires CUDA, COLMAP, 2DGS, tiny-cuda-nn, DAViD matting and Wrap command-line registration. README reports about 21 minutes on an NVIDIA RTX 3090. Wrap is an external dependency whose commercial terms and availability must be resolved. | **Reject for current environment**: no Android/ARM64 runtime; relies on high-end NVIDIA GPU and external proprietary dependency. |
| [DECA](https://github.com/YadiraF/DECA) | Detailed, animatable 3D face from a single image | PyTorch research pipeline; repository and model are restricted to non-commercial scientific research. | **Reject for public/commercial portfolio** unless rights change in writing. |
| [EMOCA / INFERNO](https://github.com/radekd91/emoca) | Expression-aware monocular face reconstruction | Research code/model terms; GPU-heavy PyTorch/PyTorch3D installation. EMOCA README itself points users to INFERNO as its successor. | **Not selected**: no verified ARM64 Android path and non-commercial research restrictions need resolution. |
| [Face3Dv3 Android](https://github.com/fwzhuangCg/Face3Dv3) | Older Android 3D Morphable Model implementation from a single image | Public repository has no declared licence in GitHub metadata; old Java/OpenCV project, no current build/device evidence. | **Reject until licence and build provenance are established.** |

## Recommended implementation sequence

1. **Capture utility (Android):** use MediaPipe Face Landmarker to guide neutral front, left/right three-quarter and profile capture. Keep processing local; do not upload photographs.
2. **Landmark QA:** inspect 478 landmarks, pose matrices and expression blendshapes across the captured views. Reject blurred, occluded or inconsistent captures.
3. **Geometry route:** find or implement a legally compatible head-template fitting and multi-view geometry workflow. The fitting must include explicit scalp, ears, jaw, neck and back-of-head construction; landmarks alone are insufficient.
4. **Authoring:** refine the approved mesh and materials in Blender; keep raw references private.
5. **Approval gate:** compare front, profile and three-quarter renders against the owner's supplied references. Do not proceed to hair/beard detail, body, rig or animation until the head likeness is approved.
6. **Export/integration:** export GLB; validate topology, normals, UVs, materials, skeleton, animation and file size; lazy-load in Three.js with the existing fallback.
7. **Device QA:** profile on the actual Android phone for frame pacing, GPU load, thermal behaviour, battery use and touch interaction.

## Why this remains a blocker

- MediaPipe supplies landmarks and facial motion coefficients, not a complete personal head.
- The strongest smartphone-video candidate found (STFR) still expects a CUDA/NVIDIA workstation-class pipeline and an external registration dependency.
- DECA/EMOCA are not cleared for commercial portfolio use under their stated research-only terms.
- The older Android Face3Dv3 repository has no declared licence and no current build validation.
- No connected PC or approved free GPU execution environment is available. No paid or rented compute is permitted.

## Next gate

The next engineering action is a small, local Android/Termux capture-and-landmark prototype using the official MediaPipe sample, followed by a legally cleared mesh-fitting decision. This prototype may validate capture and landmarks; it must not be presented as the final Digital Twin. A realistic, likeness-approved production head still requires a separate geometry solution and owner review.

## Sources

- Google AI Edge Face Landmarker: https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker
- Official Android sample: https://github.com/google-ai-edge/mediapipe-samples/tree/main/examples/face_landmarker/android
- STFR README and declared pipeline/dependencies: https://github.com/yxuhan/STFR
- DECA repository and licence: https://github.com/YadiraF/DECA
- EMOCA repository and successor note: https://github.com/radekd91/emoca
- Face3Dv3 repository: https://github.com/fwzhuangCg/Face3Dv3
