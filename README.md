# The Protocol — Governed Continuity for Specialized AI Companions

One persistent companion. Multiple specialized intelligences. User-governed continuity.

The Protocol Continuity Showcase demonstrates how a persistent companion, La Protocola, can carry only user-approved context between specialized AI verticals. The demo uses synthetic data to show a Perimenopause Support source vertical handing governed context to a Movement & Recovery destination vertical. It explains what traveled, what stayed excluded, why the destination knows it, and how recommendations connect to user-reported outcomes without claiming causality.

## What Is Implemented

- Seven-step deterministic showcase with clickable reviewer navigation.
- Synthetic user and synthetic data only.
- User-selected approved context and hard excluded-data categories.
- Governed cross-vertical handoff from Perimenopause Support to Movement & Recovery.
- Provenance, explainability, and a nine-event application-level Outcome Ledger.
- Bounded server-side GPT-5.6 structured synthesis with strict allowlist/schema validation.
- Safe no-key GPT-5.6 fallback that keeps deterministic output active.
- Final dark-source La Protocola 2.5D manifestation with resting and expressive states.
- Optional lazy-loaded Blender GLB runtime preview, closed by default.
- Responsive desktop/mobile presentation, reduced-motion support, and accessibility-minded labels.

## 60-Second Reviewer Path

1. Start at Introduction.
2. Jump directly to Recommendation.
3. Open Destination to inspect the governed handoff.
4. Inspect the bounded AI request preview.
5. Review the deterministic fallback when no API key is configured.
6. Open Ledger and expand the complete timeline.
7. Optionally open the real-time 3D runtime preview.

The top navigation is intentionally clickable so reviewers can inspect any stage without replaying the complete deterministic journey. Later-step jumps hydrate a coherent synthetic state for that screen.

## Quick Start

```bash
npm install
npm run dev
```

Open the local Vite URL printed by the command.

## GPT-5.6 Optional Setup

The app works without an API key. To test the optional live synthesis path:

```bash
cp .env.example .env
npm run dev:full
```

Set `OPENAI_API_KEY` in `.env` before using `Generate live continuity synthesis with GPT-5.6`. The browser never reads the key; the same-origin Node boundary owns the OpenAI request. The request uses `store:false`, strict structured output, and approved handoff context only.

## Architecture

The showcase uses React, React DOM, TypeScript, Vite, CSS, browser-local state, Node built-ins, Three.js, React Three Fiber, and Drei. It does not use a backend database, authentication, payment processing, production clinical integration, real user data, remote assets, analytics, or the OpenAI SDK.

The runtime boundary is intentionally small:

- `src/data/syntheticScenario.ts` owns synthetic data, allowed/excluded signals, handoff creation, and ledger factories.
- `src/data/intelligenceAdapter.ts` owns deterministic recommendation output.
- `src/data/liveIntelligenceAdapter.ts` owns the typed browser adapter for optional live synthesis.
- `server/handoffContract.mjs` owns server-authoritative validation and canonical model input.
- `server/handoffService.mjs` owns the server-side Responses API request.
- `api/handoff.mjs` exposes the POST-only same-origin endpoint.

## AI-Native Workflow Summary

Built by one non-programmer founder using ChatGPT and Codex as an AI-native product and engineering workflow, with human judgment governing product decisions, safety boundaries and every repository checkpoint.

The project was not built by asking one tool to do everything. ChatGPT/GPT-5.6 supported product reasoning, architecture, specifications, risk analysis, reviewer critique and bounded structured synthesis. Codex handled repository inspection, scoped implementation, documentation, verification and Git-aware checkpoints. Specialized tools such as Blender, Three.js, React Three Fiber, Drei, Git, Node, Vite, PowerShell and Python were used according to their strengths.

See [docs/AI_NATIVE_BUILD_WORKFLOW.md](docs/AI_NATIVE_BUILD_WORKFLOW.md).

## Product Vision Summary

The broader Protocol vision is one persistent, non-human companion identity across multiple specialized intelligences, governed longitudinal memory, voice and personality, optional wearables, premium adaptive 3D, and optional immersive relief experiences. Those roadmap items are documented as roadmap unless they are actually implemented in this sanitized showcase.

See [docs/PRODUCT_VISION_ROADMAP.md](docs/PRODUCT_VISION_ROADMAP.md).

## Repository Map

```text
src/
  data/
    syntheticScenario.ts
    intelligenceAdapter.ts
    liveIntelligenceAdapter.ts
  components/
    CompanionStage.tsx
    companion/
      CompanionModeDisclosure.tsx
      LaProtocola3DCanvas.tsx
      LaProtocola3DModel.tsx
    DemoProgress.tsx
    IntroStep.tsx
    CheckInStep.tsx
    RecommendationStep.tsx
    OutcomeStep.tsx
    HandoffConsentStep.tsx
    DestinationStep.tsx
    LedgerPanel.tsx
    ProvenancePanel.tsx
    DemoNotice.tsx
server/
  handoffContract.mjs
  handoffService.mjs
api/
  handoff.mjs
scripts/
  dev-with-api.mjs
  verify-handoff-contract.mjs
docs/
  *.md
```

## Safety And Transparency

Demonstration with synthetic data. Not medical advice.

No real user data is collected. No data is sent to a remote service unless the tester explicitly chooses optional live GPT-5.6 destination synthesis and configures an API key. The scenario does not include diagnoses, detailed medical history, treatment instructions, hidden sensor ingestion, or causal medical claims.

The broader product concept predates Build Week. This repository and this sanitized implementation were built during Build Week from the protected baseline. This repository does not claim that all of The Protocol was built during the event.

## Limitations

- Browser-local state only.
- Synthetic data only.
- Application-level ledger semantics only; not a production tamper-evident ledger.
- Deterministic local adapter by default, with optional server-side GPT-5.6 synthesis.
- Final dark-source 2.5D companion manifestation with optional lazy GLB technical preview.
- Current GLB proves the Blender-to-browser technical pipeline; it is not final production 3D art.
- No production privacy, audit, model, clinical, payments, authentication, database, or deployment claims.

## Documentation Links

- [Build Week Submission Narrative](docs/BUILD_WEEK_SUBMISSION_NARRATIVE.md)
- [AI-Native Build Workflow](docs/AI_NATIVE_BUILD_WORKFLOW.md)
- [Product Vision Roadmap](docs/PRODUCT_VISION_ROADMAP.md)
- [Submission Asset Manifest](docs/SUBMISSION_ASSET_MANIFEST.md)
- [Demo Video Script](docs/DEMO_VIDEO_SCRIPT.md)
- [Final Submission Checklist](docs/FINAL_SUBMISSION_CHECKLIST.md)
- [GPT-5.6 Structured Handoff](docs/GPT56_STRUCTURED_HANDOFF.md)
- [Cross-Vertical Handoff Contract](docs/CROSS_VERTICAL_HANDOFF_CONTRACT.md)
- [Outcome Ledger Contract](docs/OUTCOME_LEDGER_CONTRACT.md)
- [La Protocola Hybrid Showcase](docs/LA_PROTOCOLA_HYBRID_SHOWCASE.md)
