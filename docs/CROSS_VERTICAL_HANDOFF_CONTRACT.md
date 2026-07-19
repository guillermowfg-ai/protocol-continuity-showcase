# Cross-Vertical Handoff Contract

## Purpose

The handoff contract demonstrates selective, user-governed continuity between verticals. The source vertical is Perimenopause Support. The destination vertical is Movement & Recovery.

## Allowed Candidate Signals

Each allowed signal is individually selectable before approval:

- Movement goal.
- Recent energy pattern.
- Relevant sleep trend.
- Guidance preference.

The default scripted demonstration selects all allowed signals, but testers may deselect any optional signal before approving.

## Always-Excluded Signals

These fields are never selectable and must never enter the completed handoff payload:

- Private journal.
- Raw conversation transcript.
- Unrelated profile history.

## Approval Requirement

The handoff cannot occur until the tester activates the explicit approval action: `Approve contextual handoff`.

## Completed Payload

The completed payload includes:

- Handoff ID.
- Consent reference.
- Synthetic consent timestamp.
- Source vertical.
- Destination vertical.
- Approved signals only.
- Excluded signal labels.
- Policy version.
- Intelligence mode.

## Guard

Source-level checks verify that excluded field keys do not appear in completed handoff payloads. A failed invariant throws during development and prevents a misleading completed handoff state.

## Limitations

This is an application-level demonstration contract. It is not a production privacy, consent, audit, or security implementation.
