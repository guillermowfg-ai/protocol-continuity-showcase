# Showcase Architecture

## Summary

Foundation v0.1 is a single-page deterministic browser demonstration. It uses React, React DOM, TypeScript, Vite, CSS, and browser-local state. It does not use routing, backend services, external APIs, analytics, authentication, external fonts, remote assets, or model calls.

## Source Layout

```text
src/
  data/
    syntheticScenario.ts
    intelligenceAdapter.ts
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
```

## Deterministic Flow

The app keeps the current step, selected handoff signals, completed handoff payload, and ledger events in React state. Resetting restores the exact initial state without relying on a page refresh.

## Domain Boundaries

- `syntheticScenario.ts` owns the synthetic profile, allowed signal definitions, excluded signal definitions, ledger factories, handoff creation, and invariant checks.
- `intelligenceAdapter.ts` defines a provider-neutral future intelligence response shape and exposes only a deterministic local adapter in this checkpoint.
- Components render the flow and do not mutate ledger history directly.

## Data Handling

All scenario data is deterministic and synthetic. The app does not persist data outside the active browser session and does not send data to a remote service.

## Safety Position

Recommendations are conservative demonstration outputs. They are not medical advice, do not diagnose, do not prescribe treatment, and do not claim causality.
