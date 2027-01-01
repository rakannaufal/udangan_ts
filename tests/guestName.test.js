import test from 'node:test'
import assert from 'node:assert/strict'
import { getGuestName } from '../src/utils/guestName.js'

test('reads a different guest name from each link', () => {
  assert.equal(getGuestName('?to=Bapak%20Andi'), 'Bapak Andi')
  assert.equal(getGuestName('?to=Ibu+Sari'), 'Ibu Sari')
})

test('preserves accents and ampersands in guest names', () => {
  assert.equal(getGuestName('?to=Ibu%20Am%C3%A9lia%20%26%20Keluarga'), 'Ibu Amélia & Keluarga')
})

test('keeps the recipient out of the request and prefers the fragment over older links', () => {
  const url = new URL('https://example.org/#to=Ibu+Sari+%26+keluarga+di+Dumai')
  assert.equal(url.search, '')
  assert.equal(getGuestName(url.search, url.hash), 'Ibu Sari & keluarga di Dumai')
  assert.equal(getGuestName('?to=Andi', url.hash), 'Ibu Sari & keluarga di Dumai')
  assert.equal(getGuestName('?to=Andi', '#acara'), 'Andi')
  assert.equal(getGuestName('?to=Andi', '#to='), '')
})

test('removes invisible control characters from display names', () => {
  assert.equal(getGuestName('', '#to=Ibu%00%20%E2%80%AESari'), 'Ibu Sari')
})

test('returns no guest name for missing or blank values', () => {
  assert.equal(getGuestName(''), '')
  assert.equal(getGuestName('?to='), '')
  assert.equal(getGuestName('?to=++%09'), '')
})

test('trims surrounding spaces and collapses repeated whitespace', () => {
  assert.equal(getGuestName('?to=++Ibu%0A+Sari++'), 'Ibu Sari')
})

test('limits the displayed name to 80 characters without splitting a Unicode character', () => {
  const displayedName = `${'a'.repeat(79)}𠮷`
  assert.equal(getGuestName(`?to=${encodeURIComponent(`${displayedName}abc`)}`), displayedName)
})
