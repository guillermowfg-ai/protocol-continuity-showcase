import { useEffect, useMemo, useRef, useState } from 'react'
import { deterministicIntelligenceAdapter } from '../data/intelligenceAdapter'
import {
  createSanitizedHandoffRequestPreview,
  requestLiveContinuitySynthesis,
  type LiveSynthesisPhase,
  type LiveSynthesisResult,
} from '../data/liveIntelligenceAdapter'
import type { HandoffPayload } from '../data/syntheticScenario'

type DestinationStepProps = {
  handoff: HandoffPayload
  onLiveSynthesisPhaseChange?: (phase: LiveSynthesisPhase) => void
}

export function DestinationStep({
  handoff,
  onLiveSynthesisPhaseChange,
}: DestinationStepProps) {
  const response = deterministicIntelligenceAdapter.createDestinationRecommendation(handoff)
  const requestPreview = useMemo(
    () => createSanitizedHandoffRequestPreview(handoff),
    [handoff],
  )
  const [livePhase, setLivePhase] = useState<LiveSynthesisPhase>('idle')
  const [liveResult, setLiveResult] = useState<LiveSynthesisResult | null>(null)
  const activeRequest = useRef<AbortController | null>(null)

  useEffect(() => {
    onLiveSynthesisPhaseChange?.(livePhase)
  }, [livePhase, onLiveSynthesisPhaseChange])

  useEffect(
    () => () => {
      activeRequest.current?.abort()
    },
    [],
  )

  async function handleGenerateLiveSynthesis() {
    activeRequest.current?.abort()
    const controller = new AbortController()
    activeRequest.current = controller
    setLiveResult(null)
    setLivePhase('loading')

    const result = await requestLiveContinuitySynthesis(handoff, controller.signal)

    if (controller.signal.aborted && result.status === 'cancelled') {
      setLiveResult(result)
      setLivePhase('idle')
      activeRequest.current = null
      return
    }

    activeRequest.current = null
    setLiveResult(result)
    setLivePhase(result.status === 'success' ? 'success' : 'failure')
  }

  function handleCancelLiveSynthesis() {
    activeRequest.current?.abort()
  }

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
      <section className="live-synthesis-panel" aria-labelledby="live-synthesis-title">
        <div>
          <p className="eyebrow">Bounded GPT-5.6 option</p>
          <h2 id="live-synthesis-title">Structured context handoff synthesis</h2>
          <p>
            Only approved handoff context is eligible for live synthesis. Excluded private
            categories remain excluded, the ledger is unchanged, and deterministic output remains
            the fallback.
          </p>
        </div>
        <div className="live-synthesis-actions">
          <button
            disabled={livePhase === 'loading'}
            onClick={handleGenerateLiveSynthesis}
            type="button"
          >
            Generate live continuity synthesis with GPT-5.6
          </button>
          {livePhase === 'loading' ? (
            <button className="secondary-action" onClick={handleCancelLiveSynthesis} type="button">
              Cancel live synthesis
            </button>
          ) : null}
        </div>
        {livePhase === 'loading' ? (
          <p className="live-status" role="status">
            Requesting a server-side GPT-5.6 synthesis from approved context only.
          </p>
        ) : null}
        {liveResult?.status === 'success' ? (
          <div className="live-result" aria-live="polite">
            <div className="live-result-grid">
              <div>
                <h3>Acknowledgement</h3>
                <p>{liveResult.synthesis.acknowledgement}</p>
              </div>
              <div>
                <h3>Continuity summary</h3>
                <p>{liveResult.synthesis.continuitySummary}</p>
              </div>
              <div>
                <h3>Safe next step</h3>
                <p>{liveResult.synthesis.safeNextStep}</p>
              </div>
              <div>
                <h3>Explanation</h3>
                <p>{liveResult.synthesis.explanation}</p>
              </div>
            </div>
            <div className="two-column compact-section">
              <div>
                <h3>Approved context used</h3>
                <ul className="compact-list">
                  {liveResult.synthesis.approvedContextUsed.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Excluded context</h3>
                <ul className="compact-list">
                  {liveResult.synthesis.excludedContext.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <dl className="live-metadata">
              <div>
                <dt>Mode</dt>
                <dd>{liveResult.metadata.mode}</dd>
              </div>
              <div>
                <dt>Model</dt>
                <dd>{liveResult.metadata.model}</dd>
              </div>
              <div>
                <dt>Causal claim</dt>
                <dd>{String(liveResult.synthesis.causalClaim)}</dd>
              </div>
              <div>
                <dt>Request reference</dt>
                <dd>{liveResult.metadata.requestReference}</dd>
              </div>
            </dl>
          </div>
        ) : null}
        {liveResult !== null && liveResult.status !== 'success' && liveResult.status !== 'cancelled' ? (
          <p className="status-risk" role="status">
            {liveResult.message}
          </p>
        ) : null}
        {liveResult?.status === 'cancelled' ? (
          <p className="live-status" role="status">
            {liveResult.message}
          </p>
        ) : null}
        <details className="technical-details">
          <summary>Inspect bounded AI request preview</summary>
          <pre className="request-preview">
            {JSON.stringify(requestPreview, null, 2)}
          </pre>
        </details>
      </section>
    </section>
  )
}
