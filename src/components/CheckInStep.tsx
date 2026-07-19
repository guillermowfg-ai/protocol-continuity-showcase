import { checkIn, profile } from '../data/syntheticScenario'

export function CheckInStep() {
  return (
    <section className="step-panel" aria-labelledby="checkin-title">
      <p className="eyebrow">{profile.label}</p>
      <h1 id="checkin-title">Synthetic check-in</h1>
      <p className="lede">
        Self-reported signals are labeled separately from excluded private context.
      </p>
      <div className="signal-grid">
        <article className="signal-item">
          <span>Self-reported</span>
          <h2>Sleep continuity</h2>
          <p>{checkIn.sleepContinuity}</p>
        </article>
        <article className="signal-item">
          <span>Self-reported</span>
          <h2>Current energy</h2>
          <p>{checkIn.currentEnergy}</p>
        </article>
        <article className="signal-item">
          <span>Self-reported</span>
          <h2>Movement goal</h2>
          <p>{checkIn.movementGoal}</p>
        </article>
        <article className="signal-item">
          <span>Preference</span>
          <h2>Guidance style</h2>
          <p>{checkIn.guidancePreference}</p>
        </article>
      </div>
      <div className="excluded-band">
        <h2>Excluded from cross-vertical transfer</h2>
        <ul>
          <li>Private journal: {checkIn.privateJournalStatus}</li>
          <li>Raw conversation transcript: {checkIn.rawConversationTranscriptStatus}</li>
          <li>Unrelated profile history: {checkIn.unrelatedProfileHistoryStatus}</li>
        </ul>
      </div>
    </section>
  )
}
