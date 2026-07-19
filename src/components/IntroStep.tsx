import { DemoNotice } from './DemoNotice'
import { profile } from '../data/syntheticScenario'

export function IntroStep() {
  return (
    <section className="step-panel" aria-labelledby="intro-title">
      <p className="eyebrow">Foundation v0.1</p>
      <h1 id="intro-title">The Protocol - Continuity Layer</h1>
      <p className="lede">
        One living companion. Multiple specialized verticals. One user-governed context.
      </p>
      <DemoNotice />
      <div className="split-list">
        <div>
          <h2>Synthetic journey</h2>
          <p>
            {profile.name}, age {profile.age}, begins in {profile.startingVertical} and later
            chooses whether approved context may continue into {profile.destinationVertical}.
          </p>
        </div>
        <div>
          <h2>Checkpoint promise</h2>
          <p>
            This is a sanitized Build Week implementation of cross-vertical continuity,
            explainable provenance, and an application-level Outcome Ledger.
          </p>
        </div>
      </div>
    </section>
  )
}
