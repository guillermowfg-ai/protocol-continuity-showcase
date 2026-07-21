# Showcase Architecture

## Summary

Foundation v0.1 is a single-page deterministic browser demonstration. It uses React, React DOM, TypeScript, Vite, CSS, and browser-local state. The default path does not call a model. The GPT-5.6 checkpoint adds an optional local Node server boundary for a manual live synthesis action.

## Source Layout

```text
src/
  data/
    syntheticScenario.ts
    intelligenceAdapter.ts
    liveIntelligenceAdapter.ts
  components/
    CompanionStage.tsx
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

## Deterministic Flow

The app keeps the current step, selected handoff signals, completed handoff payload, and ledger events in React state. Resetting restores the exact initial state without relying on a page refresh.

## Domain Boundaries

- `syntheticScenario.ts` owns the synthetic profile, allowed signal definitions, excluded signal definitions, ledger factories, handoff creation, and invariant checks.
- `intelligenceAdapter.ts` defines the deterministic local response shape and adapter.
- `liveIntelligenceAdapter.ts` defines the typed browser adapter for the optional same-origin live synthesis request.
- `server/handoffContract.mjs` owns allowed signal validation, excluded signal validation, strict structured-output schema, and canonical model input construction.
- `server/handoffService.mjs` owns the server-side Responses API request, refusal detection, timeout handling, and response validation.
- `api/handoff.mjs` exposes the POST-only same-origin endpoint used by the local dev server.
- Components render the flow and do not mutate ledger history directly.

## Data Handling

All scenario data is deterministic and synthetic. The default app does not persist data outside the active browser session and does not send data to a remote service. If the tester explicitly requests live synthesis, the local server sends only approved synthetic handoff context plus excluded category labels to the OpenAI Responses API with `store:false`.

## GPT-5.6 Request Constraints

The live request uses `model: "gpt-5.6"`, `reasoning.effort: "low"`, `store:false`, strict `text.format` JSON Schema, and no tools, web search, file search, streaming, background mode, `previous_response_id`, or conversation persistence.

## Safety Position

Recommendations are conservative demonstration outputs. They are not medical advice, do not diagnose, do not prescribe treatment, and do not claim causality.
