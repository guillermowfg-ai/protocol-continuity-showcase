import assert from 'node:assert/strict'
import {
  SCHEMA_VERSION,
  validateAndCanonicalizeHandoffRequest,
  validateAndCanonicalizeOutput,
} from '../server/handoffContract.mjs'
import { buildHandoffModelInputForVerification } from '../server/handoffService.mjs'

const validHandoff = {
  handoff: {
    handoffId: 'handoff-syn-001',
    consentReference: 'consent-syn-001',
    consentTimestamp: '2026-07-22T09:05:00-04:00',
    sourceVertical: 'Perimenopause Support',
    destinationVertical: 'Movement & Recovery',
    approvedSignals: [
      {
        key: 'movementGoal',
        label: 'Movement goal',
        value: 'Gentle strength and mobility without overexertion.',
        source: 'synthetic_self_report',
      },
      {
        key: 'recentEnergyPattern',
        label: 'Recent energy pattern',
        value: 'Low-to-moderate energy with a preference for short sessions.',
        source: 'synthetic_self_report',
      },
      {
        key: 'relevantSleepTrend',
        label: 'Relevant sleep trend',
        value: 'Sleep felt more continuous across the three-day observation window.',
        source: 'synthetic_self_report',
      },
      {
        key: 'guidancePreference',
        label: 'Guidance preference',
        value: 'Brief, practical guidance with no clinical claims.',
        source: 'synthetic_preference',
      },
    ],
    excludedSignals: [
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
    ],
    policyVersion: 'continuity-demo-policy-2026-07-19',
    intelligenceMode: 'deterministic_demo',
  },
}

const validOutput = {
  acknowledgement: 'The approved handoff was received for the destination vertical.',
  approvedContextUsed: ['Movement goal', 'Recent energy pattern'],
  excludedContext: ['Private journal', 'Raw conversation transcript'],
  continuitySummary: 'Movement & Recovery can continue from the approved movement goal.',
  safeNextStep: 'Begin with a short, gentle mobility session.',
  explanation: 'The synthesis used only approved context and avoided causal claims.',
  causalClaim: false,
  abstentionReason: null,
}

const tests = []

function test(name, fn) {
  tests.push({ name, fn })
}

function clone(value) {
  return JSON.parse(JSON.stringify(value))
}

function assertFails(name, fn) {
  let failed = false

  try {
    fn()
  } catch {
    failed = true
  }

  assert.equal(failed, true, `${name} should fail`)
}

test('approved allowed signals pass', () => {
  const canonical = validateAndCanonicalizeHandoffRequest(validHandoff)
  assert.equal(canonical.approvedSignals.length, 4)
  assert.equal(canonical.schemaVersion, SCHEMA_VERSION)
})

test('unknown keys fail', () => {
  const body = clone(validHandoff)
  body.handoff.approvedSignals[0].key = 'unknownSignal'
  assertFails('unknown signal key', () => validateAndCanonicalizeHandoffRequest(body))
})

test('privateJournal fails', () => {
  const body = clone(validHandoff)
  body.handoff.approvedSignals[0].key = 'privateJournal'
  assertFails('privateJournal approved signal', () => validateAndCanonicalizeHandoffRequest(body))
})

test('rawConversationTranscript fails', () => {
  const body = clone(validHandoff)
  body.handoff.approvedSignals[0].key = 'rawConversationTranscript'
  assertFails('rawConversationTranscript approved signal', () =>
    validateAndCanonicalizeHandoffRequest(body),
  )
})

test('unrelatedProfileHistory fails', () => {
  const body = clone(validHandoff)
  body.handoff.approvedSignals[0].key = 'unrelatedProfileHistory'
  assertFails('unrelatedProfileHistory approved signal', () =>
    validateAndCanonicalizeHandoffRequest(body),
  )
})

test('additional arbitrary fields fail', () => {
  const body = clone(validHandoff)
  body.handoff.unapprovedField = 'should fail'
  assertFails('arbitrary field', () => validateAndCanonicalizeHandoffRequest(body))
})

test('causalClaim cannot become true', () => {
  const output = clone(validOutput)
  output.causalClaim = true
  assertFails('causal claim true', () => validateAndCanonicalizeOutput(output))
})

test('canonical approved-context list is server-authoritative', () => {
  const canonical = validateAndCanonicalizeHandoffRequest(validHandoff)
  assert.deepEqual(
    canonical.approvedSignals.map((signal) => signal.label),
    ['Movement goal', 'Recent energy pattern', 'Relevant sleep trend', 'Guidance preference'],
  )
})

test('canonical excluded-context list is server-authoritative', () => {
  const canonical = validateAndCanonicalizeHandoffRequest(validHandoff)
  assert.deepEqual(canonical.excludedCategories, [
    'Private journal',
    'Raw conversation transcript',
    'Unrelated profile history',
  ])
})

test('no excluded values enter the model request', () => {
  const modelInput = buildHandoffModelInputForVerification(validHandoff)
  const serialized = JSON.stringify(modelInput)

  assert.equal(serialized.includes('privateJournal'), false)
  assert.equal(serialized.includes('rawConversationTranscript'), false)
  assert.equal(serialized.includes('unrelatedProfileHistory'), false)
  assert.equal(serialized.includes('Excluded from cross-vertical transfer.'), false)
})

test('malformed consent reference fails', () => {
  const body = clone(validHandoff)
  body.handoff.consentReference = 'bad-reference'
  assertFails('malformed consent', () => validateAndCanonicalizeHandoffRequest(body))
})

test('oversized request fails', () => {
  const body = clone(validHandoff)
  body.handoff.approvedSignals[0].value = 'x'.repeat(181)
  assertFails('oversized approved signal value', () => validateAndCanonicalizeHandoffRequest(body))
})

for (const { name, fn } of tests) {
  fn()
  console.log(`PASS ${name}`)
}

console.log(`Verified ${tests.length} handoff contract checks.`)
