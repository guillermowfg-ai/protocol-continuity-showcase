import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { CheckInStep } from './components/CheckInStep'
import { getCompanionVisualConfig, type CompanionStepId } from './components/companionVisualState'
import { CompanionStage } from './components/CompanionStage'
import { DemoNotice } from './components/DemoNotice'
import { DemoProgress, type DemoStep } from './components/DemoProgress'
import { DestinationStep } from './components/DestinationStep'
import { HandoffConsentStep } from './components/HandoffConsentStep'
import { IntroStep } from './components/IntroStep'
import { LedgerPanel } from './components/LedgerPanel'
import { OutcomeStep } from './components/OutcomeStep'
import { ProvenancePanel } from './components/ProvenancePanel'
import { RecommendationStep } from './components/RecommendationStep'
import type { LiveSynthesisPhase } from './data/liveIntelligenceAdapter'
import type { AllowedSignalKey, DemoState, HandoffPayload, LedgerEvent } from './data/syntheticScenario'
import {
  appendEventIfMissing,
  createApprovedHandoff,
  createLedgerEvent,
  destinationProvenanceMatchesHandoff,
  profile,
  resetDemoState,
  runDevelopmentInvariants,
} from './data/syntheticScenario'

if (import.meta.env.DEV) {
  runDevelopmentInvariants()
}

const steps: Array<DemoStep & { id: CompanionStepId }> = [
  { id: 'intro', label: 'Introduction' },
  { id: 'check-in', label: 'Check-in' },
  { id: 'recommendation', label: 'Recommendation' },
  { id: 'outcome', label: 'Outcome' },
  { id: 'consent', label: 'Consent' },
  { id: 'destination', label: 'Destination' },
  { id: 'ledger', label: 'Ledger' },
]

function appendMilestones(
  ledger: LedgerEvent[],
  eventTypes: Parameters<typeof appendEventIfMissing>[1][],
  handoff: HandoffPayload | null,
): LedgerEvent[] {
  return eventTypes.reduce(
    (nextLedger, eventType) => appendEventIfMissing(nextLedger, eventType, handoff),
    ledger,
  )
}

function createDemoStateForStep(stepIndex: number): DemoState {
  const baseState = resetDemoState()
  let ledger = baseState.ledger
  let handoff: HandoffPayload | null = null

  if (stepIndex >= 2) {
    ledger = appendMilestones(
      ledger,
      ['check_in_recorded', 'recommendation_issued'],
      handoff,
    )
  }

  if (stepIndex >= 3) {
    ledger = appendMilestones(
      ledger,
      ['recommendation_response_recorded'],
      handoff,
    )
  }

  if (stepIndex >= 4) {
    ledger = appendMilestones(
      ledger,
      [
        'outcome_reported',
        'outcome_interpretation_recorded',
        'context_handoff_proposed',
      ],
      handoff,
    )
  }

  if (stepIndex >= 5) {
    handoff = createApprovedHandoff(baseState.selectedSignals)
    ledger = appendMilestones(
      ledger,
      [
        'context_handoff_approved',
        'context_handoff_completed',
        'destination_recommendation_issued',
      ],
      handoff,
    )
  }

  return {
    ...baseState,
    handoff,
    ledger,
    stepIndex,
  }
}

function App() {
  const [demoState, setDemoState] = useState<DemoState>(() => resetDemoState())
  const [liveSynthesisPhase, setLiveSynthesisPhase] = useState<LiveSynthesisPhase>('idle')
  const currentStep = steps[demoState.stepIndex]
  const companionVisualConfig = getCompanionVisualConfig(currentStep.id)
  const activeCompanionVisualConfig =
    currentStep.id === 'destination' && liveSynthesisPhase === 'loading'
      ? {
          visualState: 'expressive' as const,
          stateLabel: 'Live synthesis state',
          stateDescription:
            'Focused and luminous while GPT-5.6 receives only approved handoff context.',
        }
      : currentStep.id === 'destination' && liveSynthesisPhase === 'success'
        ? {
            visualState: 'expressive' as const,
            stateLabel: 'Structured synthesis state',
            stateDescription:
              'Coherent and responsive after the bounded live synthesis returns.',
          }
        : currentStep.id === 'destination' && liveSynthesisPhase === 'failure'
          ? {
              visualState: 'resting' as const,
              stateLabel: 'Deterministic fallback state',
              stateDescription:
                'Steady and continuous while the deterministic demonstration remains active.',
            }
          : companionVisualConfig

  const companionVertical =
    demoState.stepIndex >= 5 ? profile.destinationVertical : profile.startingVertical
  const companionStateText =
    demoState.stepIndex >= 5
      ? 'Identity is continuous; the active environment has adapted to Movement & Recovery.'
      : 'Identity is continuous while context remains inside Perimenopause Support.'

  const destinationEvent = useMemo(
    () =>
      demoState.ledger.find(
        (event) => event.eventType === 'destination_recommendation_issued',
      ),
    [demoState.ledger],
  )

  const provenanceMatches =
    demoState.handoff === null
      ? true
      : destinationProvenanceMatchesHandoff(demoState.handoff, destinationEvent)

  useEffect(() => {
    if (currentStep.id !== 'destination') {
      setLiveSynthesisPhase('idle')
    }
  }, [currentStep.id])

  function goToStep(index: number) {
    setLiveSynthesisPhase('idle')
    setDemoState(createDemoStateForStep(index))
  }

  function handleBack() {
    setDemoState((state) => ({
      ...state,
      stepIndex: Math.max(state.stepIndex - 1, 0),
    }))
  }

  function handleNext() {
    setDemoState((state) => {
      if (state.stepIndex === 0) {
        return { ...state, stepIndex: 1 }
      }

      if (state.stepIndex === 1) {
        return {
          ...state,
          stepIndex: 2,
          ledger: appendMilestones(
            state.ledger,
            ['check_in_recorded', 'recommendation_issued'],
            state.handoff,
          ),
        }
      }

      if (state.stepIndex === 2) {
        return {
          ...state,
          stepIndex: 3,
          ledger: appendMilestones(
            state.ledger,
            ['recommendation_response_recorded'],
            state.handoff,
          ),
        }
      }

      if (state.stepIndex === 3) {
        return {
          ...state,
          stepIndex: 4,
          ledger: appendMilestones(
            state.ledger,
            [
              'outcome_reported',
              'outcome_interpretation_recorded',
              'context_handoff_proposed',
            ],
            state.handoff,
          ),
        }
      }

      if (state.stepIndex === 5) {
        return { ...state, stepIndex: 6 }
      }

      return state
    })
  }

  function handleReset() {
    setLiveSynthesisPhase('idle')
    setDemoState(resetDemoState())
  }

  function handleToggleSignal(signal: AllowedSignalKey) {
    setDemoState((state) => {
      if (state.handoff !== null) {
        return state
      }

      return {
        ...state,
        selectedSignals: {
          ...state.selectedSignals,
          [signal]: !state.selectedSignals[signal],
        },
      }
    })
  }

  function handleApproveHandoff() {
    setDemoState((state) => {
      if (state.handoff !== null) {
        return { ...state, stepIndex: 5 }
      }

      const handoff = createApprovedHandoff(state.selectedSignals)
      const withProposed = appendEventIfMissing(
        state.ledger,
        'context_handoff_proposed',
        null,
      )
      const withApproved = appendEventIfMissing(
        withProposed,
        'context_handoff_approved',
        handoff,
      )
      const withCompleted = appendEventIfMissing(
        withApproved,
        'context_handoff_completed',
        handoff,
      )
      const destinationEventDraft = createLedgerEvent(
        'destination_recommendation_issued',
        handoff,
      )

      return {
        ...state,
        stepIndex: 5,
        handoff,
        ledger: appendEventIfMissing(
          withCompleted,
          destinationEventDraft.eventType,
          handoff,
        ),
      }
    })
  }

  function renderStep() {
    if (demoState.stepIndex === 0) {
      return <IntroStep />
    }

    if (demoState.stepIndex === 1) {
      return <CheckInStep />
    }

    if (demoState.stepIndex === 2) {
      return <RecommendationStep />
    }

    if (demoState.stepIndex === 3) {
      return <OutcomeStep />
    }

    if (demoState.stepIndex === 4) {
      return (
        <HandoffConsentStep
          handoff={demoState.handoff}
          onApprove={handleApproveHandoff}
          onToggleSignal={handleToggleSignal}
          selectedSignals={demoState.selectedSignals}
        />
      )
    }

    if (demoState.stepIndex === 5 && demoState.handoff) {
      return (
        <DestinationStep
          handoff={demoState.handoff}
          onLiveSynthesisPhaseChange={setLiveSynthesisPhase}
        />
      )
    }

    return (
      <section className="step-panel" aria-labelledby="review-title">
        <p className="eyebrow">Continuity review</p>
        <h1 id="review-title">Continuity & Outcome Ledger review</h1>
        <p className="lede">
          The chronological ledger shows the complete recommendation-to-outcome-to-handoff chain.
          Prior events have no edit or delete controls.
        </p>
        <div className="claim-pair">
          <span>Append-only semantics are demonstrated at the application level.</span>
          <span>Reset starts a new deterministic replay; it does not edit prior events.</span>
        </div>
        <p className={provenanceMatches ? 'status-good' : 'status-risk'} role="status">
          {provenanceMatches
            ? 'Destination provenance matches the completed handoff payload.'
            : 'Destination provenance mismatch detected.'}
        </p>
      </section>
    )
  }

  const nextDisabled =
    demoState.stepIndex === steps.length - 1 ||
    demoState.stepIndex === 4 ||
    (demoState.stepIndex === 5 && demoState.handoff === null)

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">The Protocol - Continuity Layer</p>
          <span>{currentStep.label}</span>
        </div>
        <DemoNotice compact />
      </header>

      <DemoProgress
        currentIndex={demoState.stepIndex}
        onSelectStep={goToStep}
        steps={steps}
      />

      <main className="workspace" id="main-content">
        <div className="primary-column">
          <CompanionStage
            stateDescription={activeCompanionVisualConfig.stateDescription}
            stateLabel={activeCompanionVisualConfig.stateLabel}
            stateText={companionStateText}
            vertical={companionVertical}
            visualState={activeCompanionVisualConfig.visualState}
          />
          <div aria-live="polite">{renderStep()}</div>
          <div className="controls" aria-label="Demo controls">
            <button disabled={demoState.stepIndex === 0} onClick={handleBack} type="button">
              Back
            </button>
            <button className="secondary-action" onClick={handleReset} type="button">
              Reset demo
            </button>
            <button disabled={nextDisabled} onClick={handleNext} type="button">
              Next
            </button>
          </div>
        </div>
        <aside className="context-column" aria-label="Context panels">
          <ProvenancePanel handoff={demoState.handoff} />
          <LedgerPanel ledger={demoState.ledger} />
        </aside>
      </main>
    </div>
  )
}

export default App
