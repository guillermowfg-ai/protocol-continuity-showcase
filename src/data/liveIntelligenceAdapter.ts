import type {
  ApprovedSignal,
  ExcludedSignal,
  HandoffPayload,
  Vertical,
} from './syntheticScenario'

export type ProtocolContextHandoffSynthesis = {
  acknowledgement: string
  approvedContextUsed: string[]
  excludedContext: string[]
  continuitySummary: string
  safeNextStep: string
  explanation: string
  causalClaim: false
  abstentionReason: string | null
}

export type LiveSynthesisMetadata = {
  mode: 'gpt_5_6_live'
  model: string
  schemaVersion: 'protocol_context_handoff_v1'
  generatedAt: string
  requestReference: string
  consentReference: string
  policyVersion: string
}

export type LiveSynthesisPhase = 'idle' | 'loading' | 'success' | 'failure'

export type SanitizedHandoffRequestPreview = {
  sourceVertical: Vertical
  destinationVertical: Vertical
  approvedSignals: Array<Pick<ApprovedSignal, 'key' | 'label' | 'value'>>
  excludedCategories: Array<Pick<ExcludedSignal, 'label'>>
  consentReference: string
  policyVersion: string
  syntheticDemo: true
}

type SafeApiErrorType =
  | 'invalid_request'
  | 'missing_api_key'
  | 'timeout'
  | 'upstream_error'
  | 'server_error'

export type LiveSynthesisResult =
  | {
      status: 'success'
      synthesis: ProtocolContextHandoffSynthesis
      metadata: LiveSynthesisMetadata
    }
  | {
      status: 'unavailable' | 'failure' | 'invalid_request' | 'cancelled'
      message: string
      errorType?: SafeApiErrorType
    }

type SafeApiError = {
  type: SafeApiErrorType
  message: string
}

type HandoffApiSuccess = {
  ok: true
  synthesis: ProtocolContextHandoffSynthesis
  metadata: LiveSynthesisMetadata
}

type HandoffApiFailure = {
  ok: false
  error: SafeApiError
}

type SanitizedHandoffRequest = {
  handoff: HandoffPayload
}

const fallbackMessage =
  'Live GPT-5.6 synthesis unavailable - deterministic demonstration remains active.'

export function createSanitizedHandoffRequestPreview(
  handoff: HandoffPayload,
): SanitizedHandoffRequestPreview {
  return {
    sourceVertical: handoff.sourceVertical,
    destinationVertical: handoff.destinationVertical,
    approvedSignals: handoff.approvedSignals.map(({ key, label, value }) => ({
      key,
      label,
      value,
    })),
    excludedCategories: handoff.excludedSignals.map(({ label }) => ({ label })),
    consentReference: handoff.consentReference,
    policyVersion: handoff.policyVersion,
    syntheticDemo: true,
  }
}

export function createSanitizedHandoffRequest(
  handoff: HandoffPayload,
): SanitizedHandoffRequest {
  return {
    handoff: {
      handoffId: handoff.handoffId,
      consentReference: handoff.consentReference,
      consentTimestamp: handoff.consentTimestamp,
      sourceVertical: handoff.sourceVertical,
      destinationVertical: handoff.destinationVertical,
      approvedSignals: handoff.approvedSignals.map((signal) => ({ ...signal })),
      excludedSignals: handoff.excludedSignals.map((signal) => ({ ...signal })),
      policyVersion: handoff.policyVersion,
      intelligenceMode: handoff.intelligenceMode,
    },
  }
}

export async function requestLiveContinuitySynthesis(
  handoff: HandoffPayload,
  signal?: AbortSignal,
): Promise<LiveSynthesisResult> {
  try {
    const response = await fetch('/api/handoff', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(createSanitizedHandoffRequest(handoff)),
      signal,
    })
    const payload: unknown = await response.json()

    if (isHandoffApiSuccess(payload)) {
      return {
        status: 'success',
        synthesis: payload.synthesis,
        metadata: payload.metadata,
      }
    }

    if (isHandoffApiFailure(payload)) {
      if (payload.error.type === 'missing_api_key') {
        return {
          status: 'unavailable',
          message: payload.error.message || fallbackMessage,
          errorType: payload.error.type,
        }
      }

      if (payload.error.type === 'invalid_request') {
        return {
          status: 'invalid_request',
          message: payload.error.message,
          errorType: payload.error.type,
        }
      }

      return {
        status: 'failure',
        message: payload.error.message || fallbackMessage,
        errorType: payload.error.type,
      }
    }

    return {
      status: response.ok ? 'failure' : 'invalid_request',
      message: fallbackMessage,
    }
  } catch (error) {
    if (isAbortError(error)) {
      return {
        status: 'cancelled',
        message: 'Live GPT-5.6 synthesis cancelled.',
      }
    }

    return {
      status: 'failure',
      message: fallbackMessage,
    }
  }
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string')
}

function isNullableString(value: unknown): value is string | null {
  return value === null || typeof value === 'string'
}

function isSynthesis(value: unknown): value is ProtocolContextHandoffSynthesis {
  if (!isObject(value)) {
    return false
  }

  return (
    typeof value.acknowledgement === 'string' &&
    isStringArray(value.approvedContextUsed) &&
    isStringArray(value.excludedContext) &&
    typeof value.continuitySummary === 'string' &&
    typeof value.safeNextStep === 'string' &&
    typeof value.explanation === 'string' &&
    value.causalClaim === false &&
    isNullableString(value.abstentionReason)
  )
}

function isMetadata(value: unknown): value is LiveSynthesisMetadata {
  if (!isObject(value)) {
    return false
  }

  return (
    value.mode === 'gpt_5_6_live' &&
    typeof value.model === 'string' &&
    value.schemaVersion === 'protocol_context_handoff_v1' &&
    typeof value.generatedAt === 'string' &&
    typeof value.requestReference === 'string' &&
    typeof value.consentReference === 'string' &&
    typeof value.policyVersion === 'string'
  )
}

function isSafeApiError(value: unknown): value is SafeApiError {
  if (!isObject(value)) {
    return false
  }

  return (
    isSafeApiErrorType(value.type) &&
    typeof value.message === 'string'
  )
}

function isSafeApiErrorType(value: unknown): value is SafeApiErrorType {
  return (
    value === 'invalid_request' ||
    value === 'missing_api_key' ||
    value === 'timeout' ||
    value === 'upstream_error' ||
    value === 'server_error'
  )
}

function isHandoffApiSuccess(value: unknown): value is HandoffApiSuccess {
  if (!isObject(value)) {
    return false
  }

  return value.ok === true && isSynthesis(value.synthesis) && isMetadata(value.metadata)
}

function isHandoffApiFailure(value: unknown): value is HandoffApiFailure {
  if (!isObject(value)) {
    return false
  }

  return value.ok === false && isSafeApiError(value.error)
}

function isAbortError(error: unknown): boolean {
  return isObject(error) && error.name === 'AbortError'
}
