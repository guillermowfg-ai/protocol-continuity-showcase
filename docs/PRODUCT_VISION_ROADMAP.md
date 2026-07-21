# Product Vision Roadmap

The Protocol is a governed continuity layer for specialized AI companions. This roadmap separates what is implemented in the sanitized Build Week showcase from broader production work and future optional vision.

## Implemented In This Showcase

- Persistent companion identity represented by La Protocola across all seven steps.
- Final dark-source 2.5D companion manifestation with resting and expressive states.
- Perimenopause Support source vertical and Movement & Recovery destination vertical.
- User-selected approved context and hard excluded-data categories.
- Governed cross-vertical handoff with provenance and explainability.
- Nine-event application-level Outcome Ledger with no causal claims.
- Bounded server-side GPT-5.6 structured synthesis with deterministic no-key fallback.
- Optional lazy-loaded GLB technical preview proving the Blender-to-browser path.
- Clickable reviewer navigation with coherent deterministic state hydration.
- Responsive desktop/mobile presentation, reduced-motion support and accessible labels.

## Broader Product Work

- Supabase-backed authentication, database, backend and RLS for production users.
- Stripe-backed payments and subscriptions.
- GitHub-based publication, collaboration, review and CI/CD after human approval.
- Lovable-supported rapid product-surface prototyping and visual exploration.
- Broader production voice, memory, sensor and 3D governance layers.

These items are broader-product work. They are not all active dependencies or connected services in the sanitized Build Week runtime.

## Near-Term Roadmap

1. Persistent companion identity: preserve La Protocola across specialized verticals, devices and interaction modes.
2. Voice and personality: define a governed personality policy that is calm, warm, precise, non-clinical, non-alarmist, transparent about what she knows, respectful of silence and concise when the user has low energy.
3. Provider-agnostic voice architecture: keep personality, safety, consent and context authorization inside The Protocol while provider adapters handle speech generation or realtime transport.
4. Multiple specialized verticals: extend beyond the current two-vertical demo while preserving governed handoff.
5. Governed longitudinal memory: add production memory only with consent, provenance, revocation and minimum-necessary transfer.
6. Wearables and sensor integration: start with a fully functional no-device experience, then add authorized mobile health layers and future Oura, WHOOP or other adapters.
7. Premium adaptive 3D: improve optimized geometry, textures, hardware-aware quality, adaptive level of detail, lazy loading and reduced-motion support.
8. Progressive enhancement and performance: keep the functional experience available without WebGL or optional voice/sensor features.
9. Human governance and outcome tracking: keep user-reported outcomes conservative and avoid deterministic clinical conclusions.

## Long-Term Optional Vision

### La Protocola Identity Constraint

La Protocola is intentionally abstract, celestial, luminous and non-human.

She must not become:

- a human avatar;
- a humanoid woman;
- a face;
- an eye;
- a robot character;
- an anthropomorphic body.

Her identity must remain recognizable across 2.5D, premium real-time 3D, mobile, desktop, tablet, voice, augmented reality, virtual reality and future spatial-computing environments. This is a product-identity and IP-strategy constraint. No patent grant is claimed here.

### Voice And Personality Architecture

```mermaid
flowchart TD
  A["La Protocola personality policy"] --> B["Voice orchestration contract"]
  B --> C["VoiceProvider adapter"]
  C --> D["OpenAI generated speech / TTS"]
  C --> E["OpenAI Realtime"]
  C --> F["ElevenLabs"]
  C --> G["Future provider"]
```

Personality, safety policy, consent and context authorization belong to The Protocol. The provider performs speech generation or realtime transport. Changing provider must not change La Protocola's governed identity.

OpenAI speech generation and Realtime capabilities are the preferred first implementation path because current OpenAI docs support both request-based speech generation and low-latency realtime voice interaction. ElevenLabs is a possible future adapter. No voice provider is implemented in this showcase.

La Protocola should never diagnose, prescribe, claim causality or claim human consciousness.

### Wearables And Sensors

Wearables are optional enhancements, not a requirement for using The Protocol.

The progressive path is:

- no-device experience remains fully functional;
- mobile platform health layer when authorized;
- Apple HealthKit / Health Connect-style integration boundary;
- future Oura, WHOOP or other provider adapters;
- user consent before sensor use;
- minimum necessary signal transfer;
- provenance for sensor-derived context;
- no hidden sensor ingestion;
- no deterministic clinical conclusions.

Wearable integrations are not active in this showcase.

### Premium 3D

The final production vision is a premium, living, abstract 3D manifestation. The current GLB proves the Blender-to-browser technical pipeline. It is not presented as final production art.

Performance strategy:

- progressive enhancement;
- hardware-aware quality;
- adaptive level of detail;
- lazy loading;
- optimized geometry and textures;
- reduced-motion support;
- 2.5D premium fallback;
- functional experience without WebGL;
- no requirement that every screen mount real-time 3D.

### AR / VR Immersive Relief

The Protocol is not intended to become a full VR version of the application. The planned feature is La Protocola Immersive Relief: an optional immersive symptom-support layer for users who own compatible devices and choose to use it.

Primary future concept: Cooling Sanctuary.

Purpose:

- support relaxation;
- support perceived cooling;
- help the user pause during moments of vasomotor discomfort;
- support post-episode recovery;
- provide calm spatial audio and visual guidance;
- record user-reported experience conservatively.

Possible future experiences include Resting Sanctuary and Calm Reset.

This future layer is optional, not required for the main app, not medical treatment, not claimed to stop hot flashes, not claimed to reduce body temperature, not clinically validated in this showcase, and makes no therapy claim. Outcomes would be user-reported only. Future clinical evaluation would require separate governance.

In mobile and desktop, La Protocola appears within the interface. In AR or VR, she can become the same recognizable abstract spatial presence guiding an optional immersive experience.

## Official OpenAI References Used

- GPT-5.6 model guidance: `https://developers.openai.com/api/docs/guides/latest-model`
- Models reference: `https://developers.openai.com/api/docs/models`
- Speech generation guide: `https://developers.openai.com/api/docs/guides/text-to-speech`
- Realtime guide: `https://developers.openai.com/api/docs/guides/realtime`
