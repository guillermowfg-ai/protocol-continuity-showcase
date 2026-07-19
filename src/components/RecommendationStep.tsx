import { deterministicIntelligenceAdapter } from '../data/intelligenceAdapter'
import { allowedSignals, excludedSignals, sourceRecommendation } from '../data/syntheticScenario'

export function RecommendationStep() {
  const response = deterministicIntelligenceAdapter.createSourceRecommendation()

  return (
    <section className="step-panel" aria-labelledby="recommendation-title">
      <p className="eyebrow">System-generated recommendation</p>
      <h1 id="recommendation-title">Conservative next step</h1>
      <blockquote>{sourceRecommendation}</blockquote>
      <p className="safety-copy">
        This is a deterministic demonstration output. It is not medical advice and makes no
        clinical or causal claim.
      </p>
      <div className="two-column">
        <div>
          <h2>Why this recommendation was generated</h2>
          <ul className="provenance-list">
            {allowedSignals.map((signal) => (
              <li key={signal.key}>
                <strong>{signal.label}</strong>
                <span>{signal.value}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Not used</h2>
          <ul className="provenance-list muted">
            {excludedSignals.map((signal) => (
              <li key={signal.key}>
                <strong>{signal.label}</strong>
                <span>{signal.reason}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <details className="technical-details">
        <summary>Structured deterministic adapter response</summary>
        <pre>{JSON.stringify(response, null, 2)}</pre>
      </details>
    </section>
  )
}
