import { deterministicIntelligenceAdapter } from '../data/intelligenceAdapter'
import type { HandoffPayload } from '../data/syntheticScenario'

type DestinationStepProps = {
  handoff: HandoffPayload
}

export function DestinationStep({ handoff }: DestinationStepProps) {
  const response = deterministicIntelligenceAdapter.createDestinationRecommendation(handoff)

  return (
    <section className="step-panel" aria-labelledby="destination-title">
      <p className="eyebrow">Movement & Recovery</p>
      <h1 id="destination-title">Destination vertical</h1>
      <p className="lede">{response.safeNextStep}</p>
      <div className="two-column">
        <div>
          <h2>Approved context received</h2>
          {handoff.approvedSignals.length > 0 ? (
            <ul className="provenance-list">
              {handoff.approvedSignals.map((signal) => (
                <li key={signal.key}>
                  <strong>{signal.label}</strong>
                  <span>{signal.value}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p>No optional context signals were approved for this handoff.</p>
          )}
        </div>
        <div>
          <h2>Excluded context not received</h2>
          <ul className="provenance-list muted">
            {handoff.excludedSignals.map((signal) => (
              <li key={signal.key}>
                <strong>{signal.label}</strong>
                <span>{signal.reason}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="safety-copy">
        The destination copy reflects only the completed handoff payload. Excluded fields are not
        copied into destination state.
      </p>
    </section>
  )
}
