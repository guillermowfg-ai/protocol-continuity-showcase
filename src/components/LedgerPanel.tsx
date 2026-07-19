import type { LedgerEvent } from '../data/syntheticScenario'

type LedgerPanelProps = {
  ledger: LedgerEvent[]
}

export function LedgerPanel({ ledger }: LedgerPanelProps) {
  return (
    <section className="side-panel ledger-panel" aria-labelledby="ledger-title">
      <p className="eyebrow">Continuity & Outcome Ledger</p>
      <h2 id="ledger-title">Chronological chain</h2>
      <p className="ledger-note">
        Application-level append-only demonstration. Not a production tamper-evident ledger.
      </p>
      {ledger.length === 0 ? (
        <p>No ledger events have been appended in this deterministic replay yet.</p>
      ) : (
        <ol className="ledger-list">
          {ledger.map((event) => (
            <li key={event.eventId}>
              <div className="ledger-heading">
                <span>#{event.sequence}</span>
                <strong>{event.eventType}</strong>
              </div>
              <p>{event.summary}</p>
              <dl>
                <div>
                  <dt>Timestamp</dt>
                  <dd>{event.syntheticTimestamp}</dd>
                </div>
                <div>
                  <dt>Vertical</dt>
                  <dd>{event.vertical}</dd>
                </div>
                <div>
                  <dt>Source</dt>
                  <dd>{event.source}</dd>
                </div>
                {event.consentReference && (
                  <div>
                    <dt>Consent</dt>
                    <dd>{event.consentReference}</dd>
                  </div>
                )}
                <div>
                  <dt>Policy</dt>
                  <dd>{event.policyVersion}</dd>
                </div>
                {typeof event.causalClaim === 'boolean' && (
                  <div>
                    <dt>Causal claim</dt>
                    <dd>{event.causalClaim ? 'true' : 'false'}</dd>
                  </div>
                )}
              </dl>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
