import {
  createPublicErrorResponse,
  createSafeError,
} from '../server/handoffContract.mjs'
import { createLiveHandoffSynthesis } from '../server/handoffService.mjs'

const MAX_BODY_BYTES = 8192

export default async function handler(request, response) {
  await handleHandoffRequest(request, response)
}

export async function handleHandoffRequest(request, response) {
  if (request.method !== 'POST') {
    response.statusCode = 405
    response.setHeader('Allow', 'POST')
    response.setHeader('Content-Type', 'application/json')
    response.end(JSON.stringify({
      ok: false,
      error: {
        type: 'method_not_allowed',
        message: 'POST is required for live handoff synthesis.',
      },
    }))
    return
  }

  try {
    const body = await readJsonBody(request)
    const result = await createLiveHandoffSynthesis({
      apiKey: process.env.OPENAI_API_KEY,
      body,
      model: process.env.OPENAI_MODEL || undefined,
    })

    response.statusCode = 200
    response.setHeader('Content-Type', 'application/json')
    response.end(JSON.stringify(result))
  } catch (error) {
    const publicError = createPublicErrorResponse(error)

    response.statusCode = publicError.status
    response.setHeader('Content-Type', 'application/json')
    response.end(JSON.stringify(publicError.body))
  }
}

async function readJsonBody(request) {
  const contentType = request.headers['content-type'] ?? ''

  if (!String(contentType).toLowerCase().includes('application/json')) {
    throw createSafeError('invalid_request', 'Request must use application/json.')
  }

  let rawBody = ''

  for await (const chunk of request) {
    rawBody += chunk

    if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
      throw createSafeError('invalid_request', 'Request body is too large.')
    }
  }

  try {
    return JSON.parse(rawBody)
  } catch {
    throw createSafeError('invalid_request', 'Request body must be valid JSON.')
  }
}
