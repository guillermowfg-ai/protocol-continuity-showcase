import type { AllowedSignalKey, HandoffPayload } from '../data/syntheticScenario'
import { allowedSignals, excludedSignals, profile } from '../data/syntheticScenario'

type HandoffConsentStepProps = {
  handoff: HandoffPayload | null
  selectedSignals: Record<AllowedSignalKey, boolean>
  onApprove: () => void
  onToggleSignal: (signal: AllowedSignalKey) => void
}

export function HandoffConsentStep({
  handoff,
  selectedSignals,
  onApprove,
  onToggleSignal,
}: HandoffConsentStepProps) {
  const approvedCount = allowedSignals.filter((signal) => selectedSignals[signal.key]).length

  return (
    <section className="step-panel" aria-labelledby="handoff-title">
      <p className="eyebrow">User-governed context</p>
      <h1 id="handoff-title">Continue in Movement & Recovery</h1>
      <p className="lede">
        Before anything crosses verticals, choose exactly which synthetic signals can travel
        from {profile.startingVertical} to {profile.destinationVertical}.
      </p>
      <div className="consent-layout">
        <div>
          <h2>Candidate signals</h2>
          <div className="checkbox-stack">
            {allowedSignals.map((signal) => (
              <label className="checkbox-row" key={signal.key}>
                <input
                  checked={selectedSignals[signal.key]}
                  disabled={handoff !== null}
                  onChange={() => onToggleSignal(signal.key)}
                  type="checkbox"
                />
                <span>
                  <strong>{signal.label}</strong>
                  <small>{signal.value}</small>
                </span>
              </label>
            ))}
          </div>
        </div>
        <div>
          <h2>Always excluded</h2>
          <ul className="locked-list">
            {excludedSignals.map((signal) => (
              <li key={signal.key}>
                <span aria-hidden="true">Locked</span>
                <strong>{signal.label}</strong>
                <small>{signal.reason}</small>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="approval-band">
        <p>
          {handoff
            ? `Approved handoff recorded as ${handoff.consentReference}.`
            : `${approvedCount} of ${allowedSignals.length} allowed signals selected.`}
        </p>
        <button disabled={handoff !== null} onClick={onApprove} type="button">
          Approve contextual handoff
        </button>
      </div>
    </section>
  )
}
