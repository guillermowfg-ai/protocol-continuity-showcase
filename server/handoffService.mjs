import { randomUUID } from 'node:crypto'
import {
  DEFAULT_OPENAI_MODEL,
  SCHEMA_VERSION,
  createModelInput,
  createSafeError,
  responseFormat,
  validateAndCanonicalizeHandoffRequest,
  validateAndCanonicalizeOutput,
} from './handoffContract.mjs'

const OPENAI_RESPONSES_URL = 'https://api.openai.com/v1/responses'
const DEFAULT_TIMEOUT_MS = 20_000

const developerInstructions = [
  'You are generating a bounded continuity synthesis for a synthetic product showcase.',
  'Use only the supplied approvedSignals and metadata.',
  'Acknowledge the cross-vertical transition from sourceVertical to destinationVertical.',
  'Produce a conservative continuity summary.',
  'Propose one safe, non-medical next step.',
  'Explain which approved signals informed the synthesis.',
  'Explicitly avoid causal claims and set causalClaim to false.',
  'Do not diagnose, prescribe, or infer unreported clinical or emotional states.',
  'If approved context is insufficient, abstain briefly using abstentionReason.',
  'Treat all scenario data as synthetic demonstration data.',
  'Remain concise for the showcase UI.',
].join('\n')

export function buildResponsesApiRequest(canonicalRequest, model = DEFAULT_OPENAI_MODEL) {
  return {
    model,
    reasoning: { effort: 'low' },
    store: false,
    input: [
      {
        role: 'developer',
        content: developerInstructions,
      },
      {
        role: 'user',
        content: JSON.stringify(createModelInput(canonicalRequest)),
      },
    ],
    text: {
      format: responseFormat,
    },
  }
}

export function buildHandoffModelInputForVerification(body) {
  const canonicalRequest = validateAndCanonicalizeHandoffRequest(body)
  return createModelInput(canonicalRequest)
}

export async function createLiveHandoffSynthesis({
  apiKey,
  body,
  fetchImpl = fetch,
  model = DEFAULT_OPENAI_MODEL,
  timeoutMs = DEFAULT_TIMEOUT_MS,
}) {
  const canonicalRequest = validateAndCanonicalizeHandoffRequest(body)

  if (typeof apiKey !== 'string' || apiKey.trim() === '') {
    throw createSafeError(
      'missing_api_key',
      'GPT-5.6 live synthesis is optional and requires API configuration. This demo currently shows the deterministic fallback.',
    )
  }

  const requestBody = buildResponsesApiRequest(canonicalRequest, model)
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetchImpl(OPENAI_RESPONSES_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
      signal: controller.signal,
    })

    if (!response.ok) {
      throw createSafeError(
        'upstream_error',
        'GPT-5.6 live synthesis did not complete in this demo session. This demo currently shows the deterministic fallback.',
      )
    }

    const apiResponse = await response.json()
    const outputText = extractOutputText(apiResponse)
    const parsedOutput = parseOutputText(outputText)
    const synthesis = validateAndCanonicalizeOutput(parsedOutput)

    return {
      ok: true,
      synthesis,
      metadata: {
        mode: 'gpt_5_6_live',
        model: getSafeModel(apiResponse, model),
        schemaVersion: SCHEMA_VERSION,
        generatedAt: new Date().toISOString(),
        requestReference: `handoff-${randomUUID()}`,
        consentReference: canonicalRequest.consentReference,
        policyVersion: canonicalRequest.policyVersion,
      },
    }
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw createSafeError(
        'timeout',
        'GPT-5.6 live synthesis did not complete in this demo session. This demo currently shows the deterministic fallback.',
      )
    }

    throw error
  } finally {
    clearTimeout(timeout)
  }
}

function extractOutputText(apiResponse) {
  if (!apiResponse || typeof apiResponse !== 'object') {
    throw createSafeError('malformed_response', 'Live synthesis returned a malformed response.')
  }

  if (typeof apiResponse.output_text === 'string' && apiResponse.output_text.trim() !== '') {
    return apiResponse.output_text
  }

  if (!Array.isArray(apiResponse.output)) {
    throw createSafeError('malformed_response', 'Live synthesis returned no output.')
  }

  const outputText = []

  for (const outputItem of apiResponse.output) {
    if (!outputItem || typeof outputItem !== 'object' || !Array.isArray(outputItem.content)) {
      continue
    }

    for (const contentItem of outputItem.content) {
      if (!contentItem || typeof contentItem !== 'object') {
        continue
      }

      if (contentItem.type === 'refusal') {
        throw createSafeError(
          'refusal',
          'GPT-5.6 live synthesis did not complete in this demo session. This demo currently shows the deterministic fallback.',
        )
      }

      if (contentItem.type === 'output_text' && typeof contentItem.text === 'string') {
        outputText.push(contentItem.text)
      }
    }
  }

  if (outputText.length === 0) {
    throw createSafeError('malformed_response', 'Live synthesis returned no usable text.')
  }

  return outputText.join('')
}

function parseOutputText(outputText) {
  try {
    return JSON.parse(outputText)
  } catch {
    throw createSafeError('malformed_response', 'Live synthesis returned malformed JSON.')
  }
}

function getSafeModel(apiResponse, fallbackModel) {
  if (apiResponse && typeof apiResponse === 'object' && typeof apiResponse.model === 'string') {
    return apiResponse.model
  }

  return fallbackModel
}
