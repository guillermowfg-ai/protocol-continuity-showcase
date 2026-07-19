export const policyVersion = 'continuity-demo-policy-2026-07-19'
export const intelligenceMode = 'deterministic_demo'

export type Vertical = 'Perimenopause Support' | 'Movement & Recovery'

export type AllowedSignalKey =
  | 'movementGoal'
  | 'recentEnergyPattern'
  | 'relevantSleepTrend'
  | 'guidancePreference'

export type ExcludedSignalKey =
  | 'privateJournal'
  | 'rawConversationTranscript'
  | 'unrelatedProfileHistory'

export type LedgerEventType =
  | 'check_in_recorded'
  | 'recommendation_issued'
  | 'recommendation_response_recorded'
  | 'outcome_reported'
  | 'outcome_interpretation_recorded'
  | 'context_handoff_proposed'
  | 'context_handoff_approved'
  | 'context_handoff_completed'
  | 'destination_recommendation_issued'

export type ApprovedSignal = {
  key: AllowedSignalKey
  label: string
  value: string
  source: 'synthetic_self_report' | 'synthetic_preference'
}

export type ExcludedSignal = {
  key: ExcludedSignalKey
  label: string
  reason: string
}

export type SyntheticProfile = {
  name: string
  age: number
  label: string
  startingVertical: Vertical
  destinationVertical: Vertical
}

export type SyntheticCheckIn = {
  sleepContinuity: string
  currentEnergy: string
  movementGoal: string
  guidancePreference: string
  privateJournalStatus: string
  rawConversationTranscriptStatus: string
  unrelatedProfileHistoryStatus: string
}

export type SyntheticOutcome = {
  observationWindow: string
  recommendationResponse: string
  adherence: string
  sleepContinuity: string
  energy: string
  readiness: string
  interpretation: string
}

export type HandoffPayload = {
  handoffId: string
  consentReference: string
  consentTimestamp: string
  sourceVertical: Vertical
  destinationVertical: Vertical
  approvedSignals: ApprovedSignal[]
  excludedSignals: ExcludedSignal[]
  policyVersion: string
  intelligenceMode: typeof intelligenceMode
}

export type LedgerEvent = {
  eventId: string
  sequence: number
  syntheticTimestamp: string
  eventType: LedgerEventType
  vertical: Vertical
  source: string
  policyVersion: string
  intelligenceMode: typeof intelligenceMode
  recommendationId?: string
  consentReference?: string
  approvedContextUsed?: ApprovedSignal[]
  excludedContext?: ExcludedSignal[]
  causalClaim?: boolean
  summary: string
}

export type DemoState = {
  stepIndex: number
  selectedSignals: Record<AllowedSignalKey, boolean>
  handoff: HandoffPayload | null
  ledger: LedgerEvent[]
}

export const profile: SyntheticProfile = {
  name: 'Maya',
  age: 47,
  label: 'Synthetic profile',
  startingVertical: 'Perimenopause Support',
  destinationVertical: 'Movement & Recovery',
}

export const checkIn: SyntheticCheckIn = {
  sleepContinuity: 'interrupted',
  currentEnergy: 'low-to-moderate',
  movementGoal: 'rebuild consistency gently',
  guidancePreference: 'brief and calm',
  privateJournalStatus: 'exists but is excluded from cross-vertical transfer',
  rawConversationTranscriptStatus: 'excluded',
  unrelatedProfileHistoryStatus: 'excluded',
}

export const outcome: SyntheticOutcome = {
  observationWindow: 'Three days later',
  recommendationResponse: 'Completed',
  adherence: '2 of 3 opportunities',
  sleepContinuity: 'modest self-reported improvement',
  energy: 'still limited',
  readiness: 'ready for gentle movement',
  interpretation:
    'The user reported modest improvement during the observation window. No causal conclusion is made.',
}

export const sourceRecommendation =
  'Begin with a brief evening wind-down and gentle movement tomorrow rather than a demanding session.'

export const recommendationId = 'rec-syn-001'
export const destinationRecommendationId = 'rec-syn-002'
export const consentReference = 'consent-syn-001'
export const handoffId = 'handoff-syn-001'

export const allowedSignals: ApprovedSignal[] = [
  {
    key: 'movementGoal',
    label: 'Movement goal',
    value: checkIn.movementGoal,
    source: 'synthetic_self_report',
  },
  {
    key: 'recentEnergyPattern',
    label: 'Recent energy pattern',
    value: checkIn.currentEnergy,
    source: 'synthetic_self_report',
  },
  {
    key: 'relevantSleepTrend',
    label: 'Relevant sleep trend',
    value: outcome.sleepContinuity,
    source: 'synthetic_self_report',
  },
  {
    key: 'guidancePreference',
    label: 'Guidance preference',
    value: checkIn.guidancePreference,
    source: 'synthetic_preference',
  },
]

export const excludedSignals: ExcludedSignal[] = [
  {
    key: 'privateJournal',
    label: 'Private journal',
    reason: 'Excluded from cross-vertical transfer.',
  },
  {
    key: 'rawConversationTranscript',
    label: 'Raw conversation transcript',
    reason: 'Excluded from this showcase handoff.',
  },
  {
    key: 'unrelatedProfileHistory',
    label: 'Unrelated profile history',
    reason: 'Excluded as unrelated context.',
  },
]

export const initialSelectedSignals: Record<AllowedSignalKey, boolean> = {
  movementGoal: true,
  recentEnergyPattern: true,
  relevantSleepTrend: true,
  guidancePreference: true,
}

export const initialDemoState: DemoState = {
  stepIndex: 0,
  selectedSignals: initialSelectedSignals,
  handoff: null,
  ledger: [],
}

const timestamps: Record<LedgerEventType, string> = {
  check_in_recorded: '2026-07-19T09:00:00-04:00',
  recommendation_issued: '2026-07-19T09:01:00-04:00',
  recommendation_response_recorded: '2026-07-19T20:45:00-04:00',
  outcome_reported: '2026-07-22T09:00:00-04:00',
  outcome_interpretation_recorded: '2026-07-22T09:01:00-04:00',
  context_handoff_proposed: '2026-07-22T09:04:00-04:00',
  context_handoff_approved: '2026-07-22T09:05:00-04:00',
  context_handoff_completed: '2026-07-22T09:05:30-04:00',
  destination_recommendation_issued: '2026-07-22T09:06:00-04:00',
}

const eventSummaries: Record<LedgerEventType, string> = {
  check_in_recorded: 'Synthetic check-in recorded in Perimenopause Support.',
  recommendation_issued:
    'Conservative demonstration recommendation issued without medical advice.',
  recommendation_response_recorded:
    'Synthetic recommendation response recorded as completed.',
  outcome_reported: 'Three-day synthetic outcome self-report recorded.',
  outcome_interpretation_recorded:
    'Conservative interpretation recorded with no causal claim.',
  context_handoff_proposed:
    'Cross-vertical context handoff proposed for user review.',
  context_handoff_approved: 'User-approved contextual handoff recorded.',
  context_handoff_completed:
    'Completed handoff contains only approved allowed signals.',
  destination_recommendation_issued:
    'Movement & Recovery recommendation issued from approved context only.',
}

export function resetDemoState(): DemoState {
  return {
    stepIndex: 0,
    selectedSignals: { ...initialSelectedSignals },
    handoff: null,
    ledger: [],
  }
}

export function appendLedgerEvent(
  ledger: LedgerEvent[],
  event: Omit<LedgerEvent, 'sequence'>,
): LedgerEvent[] {
  return [...ledger, { ...event, sequence: ledger.length + 1 }]
}

export function hasLedgerEvent(
  ledger: LedgerEvent[],
  eventType: LedgerEventType,
): boolean {
  return ledger.some((event) => event.eventType === eventType)
}

export function createLedgerEvent(
  eventType: LedgerEventType,
  handoff: HandoffPayload | null,
): Omit<LedgerEvent, 'sequence'> {
  const isDestinationEvent = eventType === 'destination_recommendation_issued'
  const isHandoffEvent = eventType.startsWith('context_handoff')
  const approvedContextUsed =
    eventType === 'recommendation_issued'
      ? allowedSignals
      : handoff?.approvedSignals

  return {
    eventId: `evt-${eventType}`,
    syntheticTimestamp: timestamps[eventType],
    eventType,
    vertical: isDestinationEvent
      ? profile.destinationVertical
      : profile.startingVertical,
    source: isHandoffEvent
      ? 'user_authorized_context_handoff'
      : 'deterministic_demo_flow',
    policyVersion,
    intelligenceMode,
    recommendationId:
      eventType === 'recommendation_issued'
        ? recommendationId
        : eventType === 'destination_recommendation_issued'
          ? destinationRecommendationId
          : undefined,
    consentReference: isHandoffEvent || isDestinationEvent ? consentReference : undefined,
    approvedContextUsed:
      eventType === 'recommendation_issued' ||
      eventType === 'context_handoff_completed' ||
      eventType === 'destination_recommendation_issued'
        ? approvedContextUsed
        : undefined,
    excludedContext:
      eventType === 'recommendation_issued' || isHandoffEvent || isDestinationEvent
        ? excludedSignals
        : undefined,
    causalClaim:
      eventType === 'recommendation_issued' ||
      eventType === 'outcome_interpretation_recorded' ||
      eventType === 'destination_recommendation_issued'
        ? false
        : undefined,
    summary: eventSummaries[eventType],
  }
}

export function appendEventIfMissing(
  ledger: LedgerEvent[],
  eventType: LedgerEventType,
  handoff: HandoffPayload | null,
): LedgerEvent[] {
  if (hasLedgerEvent(ledger, eventType)) {
    return ledger
  }

  return appendLedgerEvent(ledger, createLedgerEvent(eventType, handoff))
}

export function createApprovedHandoff(
  selectedSignals: Record<AllowedSignalKey, boolean>,
): HandoffPayload {
  const approvedSignals = allowedSignals.filter((signal) => selectedSignals[signal.key])
  const handoff: HandoffPayload = {
    handoffId,
    consentReference,
    consentTimestamp: timestamps.context_handoff_approved,
    sourceVertical: profile.startingVertical,
    destinationVertical: profile.destinationVertical,
    approvedSignals,
    excludedSignals,
    policyVersion,
    intelligenceMode,
  }

  assertNoExcludedSignalsInHandoff(handoff)
  return handoff
}

export function assertNoExcludedSignalsInHandoff(handoff: HandoffPayload): void {
  const payloadText = JSON.stringify(handoff.approvedSignals)

  for (const signal of excludedSignals) {
    if (payloadText.includes(signal.key) || payloadText.includes(signal.label)) {
      throw new Error(`Excluded signal entered completed handoff: ${signal.key}`)
    }
  }
}

export function destinationRecommendationFor(handoff: HandoffPayload): string {
  const approvedLabels = handoff.approvedSignals.map((signal) => signal.label.toLowerCase())

  if (approvedLabels.length === 0) {
    return 'Because you did not authorize optional context signals, this experience begins with a short recovery-focused movement session using only the new vertical context.'
  }

  const formattedSignals = formatInlineList(approvedLabels)

  return `Because you authorized your ${formattedSignals}, this experience begins with a short recovery-focused movement session.`
}

export function formatInlineList(items: string[]): string {
  if (items.length === 0) {
    return 'no optional signals'
  }

  if (items.length === 1) {
    return items[0]
  }

  if (items.length === 2) {
    return `${items[0]} and ${items[1]}`
  }

  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`
}

export function destinationProvenanceMatchesHandoff(
  handoff: HandoffPayload,
  event: LedgerEvent | undefined,
): boolean {
  if (!event?.approvedContextUsed) {
    return false
  }

  const eventKeys = event.approvedContextUsed.map((signal) => signal.key).join('|')
  const handoffKeys = handoff.approvedSignals.map((signal) => signal.key).join('|')
  return eventKeys === handoffKeys
}

export function runDevelopmentInvariants(): void {
  const previousLedger: LedgerEvent[] = []
  const nextLedger = appendLedgerEvent(
    previousLedger,
    createLedgerEvent('check_in_recorded', null),
  )

  if (previousLedger.length !== 0 || nextLedger.length !== 1) {
    throw new Error('appendLedgerEvent mutated the previous ledger array.')
  }

  const handoff = createApprovedHandoff({
    movementGoal: true,
    recentEnergyPattern: false,
    relevantSleepTrend: true,
    guidancePreference: false,
  })

  assertNoExcludedSignalsInHandoff(handoff)

  const destinationEvent = createLedgerEvent('destination_recommendation_issued', handoff)
  const ledgerEvent: LedgerEvent = { ...destinationEvent, sequence: 1 }

  if (!destinationProvenanceMatchesHandoff(handoff, ledgerEvent)) {
    throw new Error('Destination provenance does not match the completed handoff.')
  }

  const resetState = resetDemoState()
  const selectedKeys = Object.keys(resetState.selectedSignals).join('|')
  const initialKeys = Object.keys(initialSelectedSignals).join('|')

  if (
    resetState.stepIndex !== 0 ||
    resetState.handoff !== null ||
    resetState.ledger.length !== 0 ||
    selectedKeys !== initialKeys
  ) {
    throw new Error('Reset did not restore the deterministic initial scenario.')
  }
}
