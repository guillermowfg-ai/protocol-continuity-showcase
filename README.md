# The Protocol - Continuity Layer

One living companion can support multiple specialized verticals when context transfer is explicit, selective, and user-governed.

## Problem

Many digital support experiences reset when a user moves between domains. Useful context is either lost entirely or carried forward without enough explanation and control. The Protocol - Continuity Layer demonstrates a middle path: continuity without uncontrolled context sharing.

## Demonstration

This Foundation v0.1 showcase follows a synthetic user, Maya, age 47. She begins in a Perimenopause Support vertical, records a synthetic check-in, receives a conservative deterministic recommendation, records a later synthetic outcome, and then chooses which contextual signals may continue into Movement & Recovery.

The destination vertical receives only the approved signals. Excluded context remains excluded.
By default, the experience uses deterministic local synthesis. An optional server-side GPT-5.6
structured synthesis can be requested from the destination step when a local `OPENAI_API_KEY`
is configured.

## Why Cross-Vertical Continuity Matters

Continuity lets specialized experiences adapt without forcing the user to restate every preference and recent signal. In this checkpoint, continuity is demonstrated through a companion identity, approved handoff payload, provenance panel, and chronological ledger.

## Why User-Governed Context Matters

The handoff consent step makes each candidate signal individually selectable:

- Movement goal.
- Recent energy pattern.
- Relevant sleep trend.
- Guidance preference.

The demo also shows fields that are always excluded:

- Private journal.
- Raw conversation transcript.
- Unrelated profile history.

## Outcome Ledger

The Continuity & Outcome Ledger shows a deterministic chronological chain:

- Check-in recorded.
- Recommendation issued.
- Recommendation completed.
- Outcome reported.
- Conservative interpretation recorded.
- Handoff proposed.
- Handoff approved.
- Handoff completed.
- Destination recommendation issued.

Application-level append-only demonstration. Not a production tamper-evident ledger.

## Synthetic-Data Notice

Demonstration with synthetic data. Not medical advice.

No real user data is collected. No data is sent to a remote service unless the tester explicitly
chooses the optional live GPT-5.6 destination synthesis. That request is server-side, synthetic,
bounded to approved handoff context, and uses `store:false`. The scenario does not include
diagnoses, detailed medical history, treatment instructions, or causal medical claims.

## Architecture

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
  App.tsx
  App.css
  index.css
server/
  handoffContract.mjs
  handoffService.mjs
api/
  handoff.mjs
scripts/
  dev-with-api.mjs
  verify-handoff-contract.mjs
```

The app uses React, React DOM, TypeScript, Vite, CSS, browser-local state, Three.js, React Three Fiber, and Drei for the optional GLB technical preview. It now includes a small Node server boundary for the optional GPT-5.6 Responses API synthesis. It does not add routing, authentication, analytics, external fonts, remote assets, OpenAI SDK calls, or new package dependencies for the GPT-5.6 checkpoint.

## Current Deterministic Mode

Foundation v0.1 uses `deterministic_demo` mode by default. Recommendations are local, scripted demonstration outputs unless the tester explicitly chooses the destination-step GPT-5.6 action.

## GPT-5.6 Structured Context Handoff

The optional live path calls the OpenAI Responses API from Node only, with `model: "gpt-5.6"`, `reasoning.effort: "low"`, `store:false`, and strict JSON Schema output. No tools, web search, file search, streaming, background mode, or conversation persistence are enabled. See `docs/GPT56_STRUCTURED_HANDOFF.md`.

## La Protocola Hybrid Presence

The current companion uses the final dark-source La Protocola resting and expressive image states as the default premium manifestation. An optional disclosure opens a lazy real-time GLB runtime preview for the bundled Blender candidate asset without changing handoff or ledger contracts.

## Local Setup

```bash
npm install
npm run dev
```

For the optional server-side GPT-5.6 synthesis:

```bash
cp .env.example .env
npm run dev:full
```

Set `OPENAI_API_KEY` in `.env` before using the live synthesis action. Dependencies are defined in `package.json`. Hybrid Presence v0.1 adds only `three`, `@types/three`, `@react-three/fiber`, and `@react-three/drei` for the optional GLB technical preview. The GPT-5.6 checkpoint adds no dependencies.

## Build Command

```bash
npm run build
```

## Handoff Verification

```bash
npm run verify:handoff
```

The verifier checks server-authoritative allowed context, excluded-context rejection, malformed consent rejection, strict no-causal-claim output validation, and that excluded values do not enter the model request body.

## Build Week Transparency

The broader product concept predates Build Week. This repository and this specific sanitized implementation were created during Build Week from the protected baseline:

- Baseline commit: `07c97a0 Initialize Protocol continuity showcase`
- Baseline tag: `buildweek-showcase-baseline-2026-07-19`
- Branches: `buildweek/showcase-v0.1`, `buildweek/companion-glb`

This repository does not claim that all of The Protocol was built during the event.

## Scope Intentionally Kept Private

This public showcase excludes proprietary production architecture, private implementation details, production user data, clinical workflows, security infrastructure, authentication, analytics, backend services, and private companion asset work.

## Limitations

- Browser-local state only.
- Synthetic data only.
- Application-level ledger semantics only.
- Deterministic local adapter by default, with optional server-side GPT-5.6 synthesis.
- Final dark-source companion manifestation with optional lazy GLB technical preview.
- No production privacy, audit, tamper-evidence, model, or security claims.

## Medical-Advice Statement

This showcase is not medical advice. It does not diagnose, prescribe treatment, or claim that any recommendation caused a reported outcome.
