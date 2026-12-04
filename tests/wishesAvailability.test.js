import test from 'node:test'
import assert from 'node:assert/strict'
import { isWishSubmissionOpen } from '../src/utils/wishesAvailability.js'

const opensAt = '2027-01-17T00:00:00+07:00'
const opensAtTimestamp = Date.parse(opensAt)

test('keeps wish submissions closed before H-7', () => {
  assert.equal(isWishSubmissionOpen(opensAt, opensAtTimestamp - 1), false)
})

test('opens wish submissions at the configured H-7 instant', () => {
  assert.equal(isWishSubmissionOpen(opensAt, opensAtTimestamp), true)
})

test('keeps wish submissions open after H-7', () => {
  assert.equal(isWishSubmissionOpen(opensAt, opensAtTimestamp + 1), true)
})

test('fails closed for an invalid opening timestamp', () => {
  assert.equal(isWishSubmissionOpen('not-a-date', opensAtTimestamp + 1), false)
})
