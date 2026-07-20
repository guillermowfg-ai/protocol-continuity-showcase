export type CompanionVisualState = 'resting' | 'expressive'

export type CompanionStepId =
  | 'intro'
  | 'check-in'
  | 'recommendation'
  | 'outcome'
  | 'consent'
  | 'destination'
  | 'ledger'

export type CompanionVisualConfig = {
  visualState: CompanionVisualState
  stateLabel: string
  stateDescription: string
}

const stateByStep: Record<CompanionStepId, CompanionVisualConfig> = {
  intro: {
    visualState: 'resting',
    stateLabel: 'Resting continuity state',
    stateDescription:
      'Calm, receptive, and present while the journey begins.',
  },
  'check-in': {
    visualState: 'resting',
    stateLabel: 'Resting continuity state',
    stateDescription:
      'Grounded and receptive while synthetic self-reported signals are recorded.',
  },
  recommendation: {
    visualState: 'expressive',
    stateLabel: 'Expressive guidance state',
    stateDescription:
      'More radiant and communicative while the conservative recommendation is explained.',
  },
  outcome: {
    visualState: 'expressive',
    stateLabel: 'Expressive interpretation state',
    stateDescription:
      'Open and luminous while the outcome is interpreted without a causal claim.',
  },
  consent: {
    visualState: 'resting',
    stateLabel: 'Resting consent state',
    stateDescription:
      'Calm and receptive while the user decides what context may travel.',
  },
  destination: {
    visualState: 'expressive',
    stateLabel: 'Expressive handoff state',
    stateDescription:
      'Radiant and coherent while Movement & Recovery uses approved context only.',
  },
  ledger: {
    visualState: 'resting',
    stateLabel: 'Resting review state',
    stateDescription:
      'Present and steady while the continuity and outcome chain is reviewed.',
  },
}

export function getCompanionVisualConfig(
  stepId: CompanionStepId,
): CompanionVisualConfig {
  return stateByStep[stepId]
}
