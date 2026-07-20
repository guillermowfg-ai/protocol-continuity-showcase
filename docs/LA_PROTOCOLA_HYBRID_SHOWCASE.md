# La Protocola Hybrid Showcase

## Purpose

Hybrid Presence v0.1 keeps the approved La Protocola 2.5D manifestation as the default companion surface while adding an optional real-time GLB runtime preview.

The GLB preview is a technical preview only. It demonstrates the browser runtime path for the bundled Blender candidate asset without changing the continuity, consent, provenance, recommendation, outcome, or ledger behavior.

## Default Layer

The primary companion remains:

- `public/companion/la-protocola-resting-2p5d.png`
- `public/companion/la-protocola-expressive-2p5d.png`

Those source-image derivatives are visible immediately, stay in the main companion stage, and remain the public-facing premium manifestation.

## Optional GLB Runtime Preview

The optional preview loads:

- `public/companion/models/la-protocola-v0.2.glb`
- `public/companion/models/la-protocola-v0.2-stats.json`

The runtime path uses React Three Fiber `Canvas` and Drei `useGLTF`. The Canvas is lazy-loaded only after the user opens the 3D runtime disclosure. Closing the disclosure unmounts the preview. If the lazy preview or GLB render path fails, the showcase falls back to a visible unavailable state while the default 2.5D companion remains active.

## Runtime Boundaries

- No private repositories are inspected or copied.
- No backend, network API, remote asset, HDRI, postprocessing, physics, floor, pedestal, or environment map is added.
- No OrbitControls, TransformControls, user manipulation controls, or raw developer controls are exposed.
- Reduced-motion preference keeps the GLB model in a static pose.
- The 3D layer is a visual technical preview and makes no clinical, therapeutic, recommendation, or intelligence claim.

## Verification Targets

Hybrid Presence v0.1 should verify that:

- The 2.5D image loads before any 3D preview is opened.
- The GLB file is not requested during initial page load.
- Opening the disclosure mounts a Canvas and requests the GLB.
- Closing the disclosure unmounts the Canvas.
- Existing continuity workflow behavior remains unchanged.
- `npm run lint` and `npm run build` pass.
