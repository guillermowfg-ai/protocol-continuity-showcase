# Companion Integration Boundary

## Current Checkpoint

Foundation v0.1 now uses the approved La Protocola 2.5D source-state images as the primary companion visual layer:

- `public/companion/la-protocola-resting-source.png`
- `public/companion/la-protocola-expressive-source.png`

The rendered presentation files are alpha-cleaned derivatives generated from those approved source assets:

- `public/companion/la-protocola-resting-2p5d.png`
- `public/companion/la-protocola-expressive-2p5d.png`

The original approved source assets remain unchanged.

The implementation remains browser-local React. The approved 2.5D layer is the default manifestation. Hybrid Presence v0.1 adds an optional lazy GLB runtime preview that mounts only after user activation.

## State Mapping

The companion keeps one coherent identity while shifting between two visual states:

- Resting: intro, check-in, consent, and ledger review.
- Expressive: recommendation, outcome interpretation, and destination handoff explanation.

The resting state is calm and receptive. The expressive state is more radiant and communicative. The state mapping is intentionally restrained so the companion feels present without distracting from consent, provenance, or ledger review.

## Motion Boundary

The stage uses subtle float and glow motion only. Under `prefers-reduced-motion`, the companion remains visible and static.

## Optional GLB Runtime Preview

Hybrid Presence v0.1 introduces a technical preview for the bundled La Protocola Blender candidate asset:

- `public/companion/models/la-protocola-v0.2.glb`
- `public/companion/models/la-protocola-v0.2-stats.json`

The preview uses React Three Fiber `Canvas` and Drei `useGLTF`. It remains behind an explicit disclosure, unmounts when closed, and falls back to the default 2.5D companion if the runtime path fails.

## Exclusions

This checkpoint does not inspect, copy, or depend on private companion lab assets. It does not add remote assets, a backend service, external API calls, HDRI, postprocessing, physics, floor, pedestal, or user manipulation controls.
