# GPT-5.6 Structured Context Handoff

## Purpose

This checkpoint adds an optional live synthesis path for the Protocol Continuity Showcase. The deterministic demonstration remains the default experience; GPT-5.6 is only called after the destination-step action `Generate live continuity synthesis with GPT-5.6`.

## Server Boundary

The browser never reads `OPENAI_API_KEY` and never constructs an OpenAI API request. It posts the completed synthetic handoff to the same-origin endpoint `/api/handoff`. The local Node handler validates the request, canonicalizes it against server-owned signal definitions, and then builds the Responses API request.

The OpenAI request shape is intentionally narrow:

- `POST /v1/responses`
- `model: "gpt-5.6"` by default, overridable by `OPENAI_MODEL`
- `reasoning: { "effort": "low" }`
- `store: false`
- strict JSON Schema through `text.format`
- no tools, no web search, no file search, no streaming, no background mode, no `previous_response_id`, and no conversation persistence

## Context Rules

Only approved handoff signals are eligible for model input:

- Movement goal.
- Recent energy pattern.
- Relevant sleep trend.
- Guidance preference.

Excluded categories remain excluded from model input:

- Private journal.
- Raw conversation transcript.
- Unrelated profile history.

The model input includes excluded category labels only, so the live synthesis can acknowledge that boundaries exist without receiving excluded values, transcripts, journal contents, unrelated history, or exclusion reasons.

## Structured Output

The strict schema requires:

- `acknowledgement`
- `approvedContextUsed`
- `excludedContext`
- `continuitySummary`
- `safeNextStep`
- `explanation`
- `causalClaim: false`
- `abstentionReason`

The server validates the returned object after parsing. Responses that include a refusal, malformed JSON, extra fields, missing fields, or `causalClaim: true` fail closed with a safe error.

## Fallbacks

If `OPENAI_API_KEY` is missing, the UI explains that GPT-5.6 live synthesis is optional and requires API configuration, then keeps the deterministic destination recommendation active. Timeouts, upstream errors, invalid responses, and user cancellation also leave the ledger and deterministic flow unchanged.

## Local Setup

Create `.env` from `.env.example` when live synthesis is needed:

```bash
OPENAI_API_KEY=
OPENAI_MODEL=gpt-5.6
```

Run the local API plus Vite middleware:

```bash
npm run dev:full
```

Run the handoff contract verifier:

```bash
npm run verify:handoff
```

## Non-Goals

This checkpoint does not add production authentication, storage, audit infrastructure, medical advice, clinical workflow, analytics, remote asset loading, OpenAI SDK usage, or dependency changes.

## Official OpenAI References Used

- Responses API reference: `https://developers.openai.com/api/reference/resources/responses/methods/create`
- GPT-5.6 model guidance: `https://developers.openai.com/api/docs/guides/latest-model`
- GPT-5.6 Sol model reference: `https://developers.openai.com/api/docs/models/gpt-5.6-sol`
- Structured Outputs guide: `https://developers.openai.com/api/docs/guides/structured-outputs`
