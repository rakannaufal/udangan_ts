/**
 * Utilitas pemformatan waktu relatif, inisial nama, penyamaran nama publik, dan label kehadiran.
 */

export function maskPublicName(rawName) {
  const cleaned = String(rawName || '')
    .replace(/\s+/g, ' ')
    .trim()
  if (!cleaned) return ''

  const maskedWords = cleaned.split(' ').map((word) => {
    const chars = Array.from(word)
    const len = chars.length
    if (len <= 1) return '*'
    if (len === 2) return `${chars[0]}*`
    if (len === 3) return `${chars[0]}*${chars[2]}`
    const stars = '*'.repeat(Math.min(len - 2, 4))
    return `${chars[0]}${stars}${chars[len - 1]}`
  })

  return maskedWords.join(' ').slice(0, 50)
}

export function formatRelativeTime(isoString) {
  const timestamp = new Date(isoString).getTime()
  if (Number.isNaN(timestamp)) return ''

  const diffSeconds = Math.max(0, Math.floor((Date.now() - timestamp) / 1000))

  if (diffSeconds < 45) return 'Baru saja'

  const diffMinutes = Math.floor(diffSeconds / 60)
  if (diffMinutes < 60) return `${diffMinutes} menit lalu`

  const diffHours = Math.floor(diffMinutes / 60)
  if (diffHours < 24) return `${diffHours} jam lalu`

  const diffDays = Math.floor(diffHours / 24)
  if (diffDays < 30) return `${diffDays} hari lalu`

  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(timestamp))
}

export function getInitials(name) {
  const cleaned = String(name || '').trim()
  if (!cleaned) return 'T'

  const words = cleaned
    .split(/\s+/)
    .filter((w) => /[A-Za-z0-9]/.test(w[0] || ''))
  if (words.length === 0) return 'T'
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase()
  }

  return `${words[0][0]}${words[1][0]}`.toUpperCase()
}

export function formatAttendanceLabel(status) {
  switch (status) {
    case 'hadir':
      return 'Hadir'
    case 'tidak_hadir':
      return 'Tidak Hadir'
    case 'ragu':
      return 'Masih Ragu'
    default:
      return 'Konfirmasi'
  }
}
