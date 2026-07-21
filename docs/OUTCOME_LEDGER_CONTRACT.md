# Outcome Ledger Contract

## Purpose

The Outcome Ledger presents a chronological recommendation-to-outcome-to-handoff chain using synthetic events.

## Event Types

- `check_in_recorded`
- `recommendation_issued`
- `recommendation_response_recorded`
- `outcome_reported`
- `outcome_interpretation_recorded`
- `context_handoff_proposed`
- `context_handoff_approved`
- `context_handoff_completed`
- `destination_recommendation_issued`

## Required Event Fields

Each event includes:

- Event ID.
- Sequence.
- Synthetic timestamp.
- Event type.
- Vertical.
- Source.
- Policy version.
- Optional recommendation ID.
- Optional consent reference.
- Optional approved context used.
- Optional excluded context.
- Optional causal-claim status.
- Intelligence mode.

## Append-Only Demonstration

`appendLedgerEvent` returns a new ledger array and never mutates the previous ledger array. The UI does not expose controls to edit or delete prior events.

Resetting the whole deterministic demo is allowed and is clearly distinct from editing ledger events.

The optional GPT-5.6 live synthesis action does not add, edit, delete, or reinterpret ledger events. It is displayed as a destination-step synthesis result only. The fixed event-type list above remains unchanged.

## Safety Language

Application-level append-only demonstration. Not a production tamper-evident ledger.
