import type { ApprovedSignal, ExcludedSignal, HandoffPayload } from './syntheticScenario'
import {
  destinationRecommendationFor,
  excludedSignals,
  intelligenceMode,
  sourceRecommendation,
} from './syntheticScenario'

export type IntelligenceResponse = {
  acknowledgement: string
  approvedContextUsed: ApprovedSignal[]
  excludedContext: ExcludedSignal[]
  continuitySummary: string
  safeNextStep: string
  explanation: string
  causalClaim: false
  abstentionReason: string | null
}

export type IntelligenceAdapter = {
  mode: typeof intelligenceMode
  createSourceRecommendation: () => IntelligenceResponse
  createDestinationRecommendation: (handoff: HandoffPayload) => IntelligenceResponse
}

export const deterministicIntelligenceAdapter: IntelligenceAdapter = {
  mode: intelligenceMode,
  createSourceRecommendation: () => ({
    acknowledgement:
      'This deterministic checkpoint acknowledges the synthetic check-in without diagnosis or treatment advice.',
    approvedContextUsed: [],
    excludedContext: excludedSignals,
    continuitySummary:
      'A conservative recommendation is generated from self-reported sleep continuity, current energy, movement goal, and guidance preference.',
    safeNextStep: sourceRecommendation,
    explanation:
      'The recommendation stays brief and gentle because the synthetic user reported interrupted sleep and low-to-moderate energy.',
    causalClaim: false,
    abstentionReason: null,
  }),
  createDestinationRecommendation: (handoff) => ({
    acknowledgement:
      'The destination vertical uses only the context explicitly approved for handoff.',
    approvedContextUsed: handoff.approvedSignals,
    excludedContext: handoff.excludedSignals,
    continuitySummary:
      'La Protocola keeps the same companion identity while the Movement & Recovery experience adapts to approved context.',
    safeNextStep: destinationRecommendationFor(handoff),
    explanation:
      'The provenance panel and ledger list the authorized signals, excluded signals, consent timestamp, policy version, and deterministic intelligence mode.',
    causalClaim: false,
    abstentionReason: null,
  }),
}
