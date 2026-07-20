# Companion Integration Boundary

## Current Checkpoint

Foundation v0.1 now uses the approved La Protocola 2.5D source-state images as the primary companion visual layer:

- `public/companion/la-protocola-resting-source.png`
- `public/companion/la-protocola-expressive-source.png`

The rendered presentation files are alpha-cleaned derivatives generated from those approved source assets:

- `public/companion/la-protocola-resting-2p5d.png`
- `public/companion/la-protocola-expressive-2p5d.png`

The original approved source assets remain unchanged.

The implementation remains browser-local React and CSS. It does not add a 3D engine, backend service, external API, remote asset, or model integration.

## State Mapping

The companion keeps one coherent identity while shifting between two visual states:

- Resting: intro, check-in, consent, and ledger review.
- Expressive: recommendation, outcome interpretation, and destination handoff explanation.

The resting state is calm and receptive. The expressive state is more radiant and communicative. The state mapping is intentionally restrained so the companion feels present without distracting from consent, provenance, or ledger review.

## Motion Boundary

The stage uses subtle float and glow motion only. Under `prefers-reduced-motion`, the companion remains visible and static.

## Future GLB Integration

A future checkpoint may introduce the La Protocola Blender Asset v0.1 and showcase GLB integration. That work should handle:

- 3D asset loading.
- Material and lighting behavior.
- Accessibility-preserving textual state.
- Reduced-motion behavior.
- Performance review.
- Clear separation between visual continuity and clinical claims.

## Exclusions

This checkpoint does not inspect, copy, or depend on private companion lab assets. It does not add a 3D engine or remote assets.
