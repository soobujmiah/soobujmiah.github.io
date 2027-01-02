# Home — The Awakening storyboard

Status: environment shot list approved for the current web foundation. The personal Digital Twin is not yet available; the stage is intentionally left as a lit, empty platform so a future approved model can stand on it without reblocking the scene.

**Hard constraint:** no fictional robot, mascot, stock human or photo plane may be inserted as the presenter. The current 3D layer is an original architectural environment.

## Shot list

| # | Beat | Camera | In-scene action | DOM / interaction | Motion |
|---|---|---|---|---|---|
| 1 | Establishing | Wide, low, near-black. Position (0, 2.4, 15), target (0, 0.9, -5.5) on desktop. | Distant pillars and rings fade into fog; a faint emerald core pulses once. | Loader resolves; hero content is present and readable before the canvas fades in. | Slow 6–8 s ease-in; reduced motion: static frame. |
| 2 | Dolly in | Push to (0.7, 2.1, 12.6), target (0, 1.0, -6.2) around 18% scroll. | Core intensity rises slightly; membrane scan accelerates. | No UI movement. | Deterministic scroll-scrubbed; reverses cleanly. |
| 3 | Reveal | Continue to a near-three-quarter view (x -2.6) around 40% scroll. | Ring rotation and floor reflection sync with the light. | Nothing moves except the scene; text remains readable. | Short eased beats only; no roll. |
| 4 | Hero orbit | Arc to (3.0, 1.6, 12.8), target (0.7, 0.7, -7) around 62% scroll. | Project slates are visible at the far arc, each with its own accent. | Hover/focus on a project row updates the slate highlight through the existing focus control. | Small amplitude; no dizzying spin. |
| 5 | Identity composition | Settle to (0.9, 2.1, 14), target (0.2, 0.9, -6) around 82% scroll. | Core settles to a calm pulse. | Identity typography, CTAs and metadata are in DOM and appear with the scene. | Camera settles; DOM reveal completes independently. |
| 6 | Section transition | Return toward the establishing composition by 100% scroll. | Environment continues; no teleport. | Nav anchor offset clears the fixed header. | Reversible scroll; no scroll locking. |
| 7 | Future: Digital Twin | Approved model stands on the dais; camera uses a short dolly and restrained orbit. | Model idle breathing + awakening + present-identity clip. | The hero remains semantic HTML; the canvas is decorative. | Named Blender clips, not procedural bone drift. |
| 8 | Pull-back | Final wide, calm negative space. | Lights settle; no new spectacle. | Contact/CTAs remain available. | Reduced motion: fade/static. |

## Camera rules

- Keep roll near zero; animate position and look-at together to avoid drift.
- Map scroll progress deterministically and reverse cleanly.
- Shorten travel and reduce parallax on mobile; current mobile camera uses a wider 46° lens and a shorter distance.
- Never trap the visitor in an animation or lock scrolling.
- Respect `prefers-reduced-motion`: static composition, no shader-time drift, no camera travel.

## Audio

Silent by default. No autoplay. If sound is added later, it must be opt-in with a visible control.

## Acceptance for this shot list

- One complete Home scene works end-to-end.
- Camera dolly/pan/orbit is deterministic and reversible.
- At least one real shader effect is present and documented (`src/shaders.ts`).
- DOM text remains readable and accessible over the canvas.
- Mobile fallback and reduced-motion mode work.
- A future approved Digital Twin can be added on the dais without changing the HTML content model.