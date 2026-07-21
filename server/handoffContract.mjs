export const SCHEMA_VERSION = 'protocol_context_handoff_v1'
export const DEFAULT_OPENAI_MODEL = 'gpt-5.6'
export const POLICY_VERSION = 'continuity-demo-policy-2026-07-19'
export const SOURCE_VERTICAL = 'Perimenopause Support'
export const DESTINATION_VERTICAL = 'Movement & Recovery'
export const INTELLIGENCE_MODE = 'deterministic_demo'

const allowedSignalDefinitions = [
  {
    key: 'movementGoal',
    label: 'Movement goal',
    source: 'synthetic_self_report',
  },
  {
    key: 'recentEnergyPattern',
    label: 'Recent energy pattern',
    source: 'synthetic_self_report',
  },
  {
    key: 'relevantSleepTrend',
    label: 'Relevant sleep trend',
    source: 'synthetic_self_report',
  },
  {
    key: 'guidancePreference',
    label: 'Guidance preference',
    source: 'synthetic_preference',
  },
]

const excludedContextDefinitions = [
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

const responseProperties = [
  'acknowledgement',
  'approvedContextUsed',
  'excludedContext',
  'continuitySummary',
  'safeNextStep',
  'explanation',
  'causalClaim',
  'abstentionReason',
]

export const allowedSignalKeys = allowedSignalDefinitions.map((signal) => signal.key)
export const excludedSignalKeys = excludedContextDefinitions.map((signal) => signal.key)
export const excludedContextLabels = excludedContextDefinitions.map((signal) => signal.label)

export const responseFormat = {
  type: 'json_schema',
  name: SCHEMA_VERSION,
  schema: {
    type: 'object',
    properties: {
      acknowledgement: { type: 'string', maxLength: 220 },
      approvedContextUsed: {
        type: 'array',
        maxItems: 4,
        items: { type: 'string', maxLength: 80 },
      },
      excludedContext: {
        type: 'array',
        maxItems: 3,
        items: { type: 'string', maxLength: 80 },
      },
      continuitySummary: { type: 'string', maxLength: 420 },
      safeNextStep: { type: 'string', maxLength: 260 },
      explanation: { type: 'string', maxLength: 520 },
      causalClaim: { type: 'boolean', enum: [false] },
      abstentionReason: {
        anyOf: [
          { type: 'string', maxLength: 220 },
          { type: 'null' },
        ],
      },
    },
    required: responseProperties,
    additionalProperties: false,
  },
  strict: true,
}

const safeErrorStatus = {
  invalid_request: 400,
  method_not_allowed: 405,
  missing_api_key: 503,
  upstream_error: 502,
  timeout: 504,
  refusal: 422,
  malformed_response: 502,
  schema_validation_failed: 502,
  server_error: 500,
}

export function createSafeError(type, message) {
  return {
    safe: true,
    type,
    message,
    status: safeErrorStatus[type] ?? 500,
  }
}

export function isSafeError(error) {
  return Boolean(error && typeof error === 'object' && error.safe === true)
}

function fail(type, message) {
  throw createSafeError(type, message)
}

function isPlainObject(value) {
  return (
    value !== null &&
    typeof value === 'object' &&
    !Array.isArray(value) &&
    Object.getPrototypeOf(value) === Object.prototype
  )
}

function assertOnlyKeys(object, keys, label) {
  const allowed = new Set(keys)

  for (const key of Object.keys(object)) {
    if (!allowed.has(key)) {
      fail('invalid_request', `${label} includes an unsupported field.`)
    }
  }
}

function assertString(value, label, maxLength) {
  if (typeof value !== 'string' || value.trim() === '' || value.length > maxLength) {
    fail('invalid_request', `${label} is malformed.`)
  }
}

function getAllowedSignalDefinition(key) {
  return allowedSignalDefinitions.find((signal) => signal.key === key)
}

function getExcludedSignalDefinition(key) {
  return excludedContextDefinitions.find((signal) => signal.key === key)
}

function validateApprovedSignal(signal, seenKeys) {
  if (!isPlainObject(signal)) {
    fail('invalid_request', 'Approved signals must be objects.')
  }

  assertOnlyKeys(signal, ['key', 'label', 'value', 'source'], 'Approved signal')
  assertString(signal.key, 'Approved signal key', 40)

  if (excludedSignalKeys.includes(signal.key)) {
    fail('invalid_request', 'Excluded signal cannot be approved.')
  }

  const definition = getAllowedSignalDefinition(signal.key)

  if (!definition) {
    fail('invalid_request', 'Unknown approved signal key.')
  }

  if (seenKeys.has(signal.key)) {
    fail('invalid_request', 'Approved signal key appears more than once.')
  }

  seenKeys.add(signal.key)
  assertString(signal.label, 'Approved signal label', 80)
  assertString(signal.value, 'Approved signal value', 180)
  assertString(signal.source, 'Approved signal source', 40)

  if (signal.label !== definition.label || signal.source !== definition.source) {
    fail('invalid_request', 'Approved signal metadata does not match the server contract.')
  }

  for (const excluded of excludedContextDefinitions) {
    if (
      signal.value.includes(excluded.key) ||
      signal.value.includes(excluded.label) ||
      signal.label.includes(excluded.key)
    ) {
      fail('invalid_request', 'Approved signal contains excluded context.')
    }
  }

  return {
    key: definition.key,
    label: definition.label,
    value: signal.value,
  }
}

function validateExcludedSignal(signal, seenKeys) {
  if (!isPlainObject(signal)) {
    fail('invalid_request', 'Excluded signals must be objects.')
  }

  assertOnlyKeys(signal, ['key', 'label', 'reason'], 'Excluded signal')
  assertString(signal.key, 'Excluded signal key', 40)

  const definition = getExcludedSignalDefinition(signal.key)

  if (!definition) {
    fail('invalid_request', 'Unknown excluded signal key.')
  }

  if (seenKeys.has(signal.key)) {
    fail('invalid_request', 'Excluded signal key appears more than once.')
  }

  seenKeys.add(signal.key)
  assertString(signal.label, 'Excluded signal label', 80)
  assertString(signal.reason, 'Excluded signal reason', 120)

  if (signal.label !== definition.label || signal.reason !== definition.reason) {
    fail('invalid_request', 'Excluded signal metadata does not match the server contract.')
  }
}

export function validateAndCanonicalizeHandoffRequest(body) {
  if (!isPlainObject(body)) {
    fail('invalid_request', 'Request body must be a JSON object.')
  }

  assertOnlyKeys(body, ['handoff'], 'Request')

  const handoff = body.handoff

  if (!isPlainObject(handoff)) {
    fail('invalid_request', 'Handoff payload is required.')
  }

  assertOnlyKeys(
    handoff,
    [
      'handoffId',
      'consentReference',
      'consentTimestamp',
      'sourceVertical',
      'destinationVertical',
      'approvedSignals',
      'excludedSignals',
      'policyVersion',
      'intelligenceMode',
    ],
    'Handoff payload',
  )

  assertString(handoff.handoffId, 'Handoff ID', 48)
  assertString(handoff.consentReference, 'Consent reference', 48)
  assertString(handoff.consentTimestamp, 'Consent timestamp', 48)

  if (!/^consent-syn-\d{3}$/.test(handoff.consentReference)) {
    fail('invalid_request', 'Consent reference is malformed.')
  }

  if (handoff.sourceVertical !== SOURCE_VERTICAL) {
    fail('invalid_request', 'Source vertical does not match the server contract.')
  }

  if (handoff.destinationVertical !== DESTINATION_VERTICAL) {
    fail('invalid_request', 'Destination vertical does not match the server contract.')
  }

  if (handoff.policyVersion !== POLICY_VERSION) {
    fail('invalid_request', 'Policy version does not match the server contract.')
  }

  if (handoff.intelligenceMode !== INTELLIGENCE_MODE) {
    fail('invalid_request', 'Intelligence mode does not match the deterministic source contract.')
  }

  if (!Array.isArray(handoff.approvedSignals) || handoff.approvedSignals.length > 4) {
    fail('invalid_request', 'Approved signals are malformed.')
  }

  if (!Array.isArray(handoff.excludedSignals) || handoff.excludedSignals.length !== 3) {
    fail('invalid_request', 'Excluded signals are malformed.')
  }

  const seenApprovedKeys = new Set()
  const approvedByKey = new Map()

  for (const signal of handoff.approvedSignals) {
    const canonicalSignal = validateApprovedSignal(signal, seenApprovedKeys)
    approvedByKey.set(canonicalSignal.key, canonicalSignal)
  }

  const seenExcludedKeys = new Set()

  for (const signal of handoff.excludedSignals) {
    validateExcludedSignal(signal, seenExcludedKeys)
  }

  for (const excludedKey of excludedSignalKeys) {
    if (!seenExcludedKeys.has(excludedKey)) {
      fail('invalid_request', 'Excluded context list is incomplete.')
    }
  }

  const approvedSignals = allowedSignalDefinitions
    .filter((definition) => approvedByKey.has(definition.key))
    .map((definition) => approvedByKey.get(definition.key))

  return {
    sourceVertical: SOURCE_VERTICAL,
    destinationVertical: DESTINATION_VERTICAL,
    approvedSignals,
    excludedCategories: excludedContextLabels,
    consentReference: handoff.consentReference,
    policyVersion: POLICY_VERSION,
    schemaVersion: SCHEMA_VERSION,
    syntheticDemo: true,
  }
}

export function createModelInput(canonicalRequest) {
  return {
    sourceVertical: canonicalRequest.sourceVertical,
    destinationVertical: canonicalRequest.destinationVertical,
    approvedSignals: canonicalRequest.approvedSignals,
    excludedCategories: canonicalRequest.excludedCategories,
    consentReference: canonicalRequest.consentReference,
    policyVersion: canonicalRequest.policyVersion,
    schemaVersion: canonicalRequest.schemaVersion,
    syntheticDemoNotice: 'Synthetic demonstration data only.',
  }
}

export function validateAndCanonicalizeOutput(value) {
  if (!isPlainObject(value)) {
    fail('schema_validation_failed', 'Structured response must be an object.')
  }

  assertOnlyKeys(value, responseProperties, 'Structured response')

  for (const property of responseProperties) {
    if (!(property in value)) {
      fail('schema_validation_failed', 'Structured response is missing a required field.')
    }
  }

  assertString(value.acknowledgement, 'Acknowledgement', 220)
  assertString(value.continuitySummary, 'Continuity summary', 420)
  assertString(value.safeNextStep, 'Safe next step', 260)
  assertString(value.explanation, 'Explanation', 520)

  if (value.causalClaim !== false) {
    fail('schema_validation_failed', 'Structured response attempted a causal claim.')
  }

  if (
    value.abstentionReason !== null &&
    (typeof value.abstentionReason !== 'string' || value.abstentionReason.length > 220)
  ) {
    fail('schema_validation_failed', 'Abstention reason is malformed.')
  }

  const approvedContextUsed = validateStringList(
    value.approvedContextUsed,
    'Approved context used',
    4,
    80,
  )
  const excludedContext = validateStringList(
    value.excludedContext,
    'Excluded context',
    3,
    80,
  )

  return {
    acknowledgement: value.acknowledgement,
    approvedContextUsed,
    excludedContext,
    continuitySummary: value.continuitySummary,
    safeNextStep: value.safeNextStep,
    explanation: value.explanation,
    causalClaim: false,
    abstentionReason: value.abstentionReason,
  }
}

function validateStringList(value, label, maxItems, maxLength) {
  if (!Array.isArray(value) || value.length > maxItems) {
    fail('schema_validation_failed', `${label} must be a bounded array.`)
  }

  return value.map((item) => {
    if (typeof item !== 'string' || item.trim() === '' || item.length > maxLength) {
      fail('schema_validation_failed', `${label} contains a malformed item.`)
    }

    return item
  })
}

export function createPublicErrorResponse(error) {
  const safeError = isSafeError(error)
    ? error
    : createSafeError('server_error', 'The live synthesis request could not be completed.')

  return {
    status: safeError.status,
    body: {
      ok: false,
      error: {
        type: safeError.type,
        message: safeError.message,
      },
    },
  }
}
