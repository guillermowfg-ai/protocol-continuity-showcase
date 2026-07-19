import { outcome } from '../data/syntheticScenario'

export function OutcomeStep() {
  return (
    <section className="step-panel" aria-labelledby="outcome-title">
      <p className="eyebrow">{outcome.observationWindow}</p>
      <h1 id="outcome-title">Synthetic outcome</h1>
      <div className="outcome-strip" role="list">
        <div role="listitem">
          <span>Response</span>
          <strong>{outcome.recommendationResponse}</strong>
        </div>
        <div role="listitem">
          <span>Adherence</span>
          <strong>{outcome.adherence}</strong>
        </div>
        <div role="listitem">
          <span>Sleep continuity</span>
          <strong>{outcome.sleepContinuity}</strong>
        </div>
        <div role="listitem">
          <span>Energy</span>
          <strong>{outcome.energy}</strong>
        </div>
      </div>
      <section className="interpretation" aria-labelledby="interpretation-title">
        <h2 id="interpretation-title">Conservative interpretation</h2>
        <p>{outcome.interpretation}</p>
        <div className="claim-pair">
          <span>Association is recorded.</span>
          <span>Causation is not claimed.</span>
        </div>
      </section>
    </section>
  )
}
