const MAX_GUEST_NAME_LENGTH = 80

export function getGuestName(search, hash = '') {
  // New invitations keep names in the fragment, outside HTTP requests.
  const name = new URLSearchParams(hash.slice(1)).get('to') ??
    new URLSearchParams(search).get('to') ?? ''
  const normalized = name.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, ' ')
    .trim().replace(/\s+/g, ' ')
  return Array.from(normalized).slice(0, MAX_GUEST_NAME_LENGTH).join('').trimEnd()
}
