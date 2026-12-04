export function isWishSubmissionOpen(opensAt, now = Date.now()) {
  const opensAtTimestamp = Date.parse(opensAt)
  return Number.isFinite(opensAtTimestamp) && now >= opensAtTimestamp
}
