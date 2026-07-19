import type { HandoffPayload } from '../data/syntheticScenario'

type ProvenancePanelProps = {
  handoff: HandoffPayload | null
}

export function ProvenancePanel({ handoff }: ProvenancePanelProps) {
  if (!handoff) {
    return (
      <section className="side-panel" aria-labelledby="provenance-title">
        <p className="eyebrow">Explainability</p>
        <h2 id="provenance-title">Why does La Protocola know this?</h2>
        <p>
          No cross-vertical handoff has been approved yet. The destination vertical receives no
          prior context until the approval action is activated.
        </p>
      </section>
    )
  }

  return (
    <section className="side-panel" aria-labelledby="provenance-title">
      <p className="eyebrow">Explainability</p>
      <h2 id="provenance-title">Why does La Protocola know this?</h2>
      <dl className="provenance-facts">
        <div>
          <dt>Source vertical</dt>
          <dd>{handoff.sourceVertical}</dd>
        </div>
        <div>
          <dt>Destination vertical</dt>
          <dd>{handoff.destinationVertical}</dd>
        </div>
        <div>
          <dt>Consent timestamp</dt>
          <dd>{handoff.consentTimestamp}</dd>
        </div>
        <div>
          <dt>Consent reference</dt>
          <dd>{handoff.consentReference}</dd>
        </div>
        <div>
          <dt>Policy version</dt>
          <dd>{handoff.policyVersion}</dd>
        </div>
        <div>
          <dt>Intelligence mode</dt>
          <dd>{handoff.intelligenceMode}</dd>
        </div>
      </dl>
      <h3>Approved signals received</h3>
      {handoff.approvedSignals.length > 0 ? (
        <ul className="compact-list">
          {handoff.approvedSignals.map((signal) => (
            <li key={signal.key}>{signal.label}</li>
          ))}
        </ul>
      ) : (
        <p>No optional context signals were approved.</p>
      )}
      <h3>Excluded signals</h3>
      <ul className="compact-list">
        {handoff.excludedSignals.map((signal) => (
          <li key={signal.key}>{signal.label}</li>
        ))}
      </ul>
      <details className="technical-details">
        <summary>Technical handoff payload</summary>
        <pre>{JSON.stringify(handoff, null, 2)}</pre>
      </details>
    </section>
  )
}
