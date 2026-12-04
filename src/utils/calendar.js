import { invitationConfig } from '@/config/invitation'

/**
 * Utilitas pembentuk tautan Google Calendar & berkas .ics (zona waktu Asia/Jakarta).
 */

function toJakartaParts(isoString) {
  const date = new Date(isoString)
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })

  const parts = Object.fromEntries(
    formatter.formatToParts(date).map((part) => [part.type, part.value])
  )

  return `${parts.year}${parts.month}${parts.day}T${parts.hour}${parts.minute}${parts.second}`
}

function escapeIcsText(text) {
  return String(text || '')
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n')
}

export function buildGoogleCalendarUrl(event) {
  const start = toJakartaParts(event.startIso)
  const end = toJakartaParts(event.endIso)
  const coupleTitle = invitationConfig.couple.title || 'Teza & Caca'

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.title} — ${coupleTitle}`,
    dates: `${start}/${end}`,
    details: event.calendarDescription || '',
    location: event.address || '',
    ctz: 'Asia/Jakarta',
  })

  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

export function buildIcsContent(event) {
  const start = toJakartaParts(event.startIso)
  const end = toJakartaParts(event.endIso)
  const coupleTitle = invitationConfig.couple.title || 'Teza & Caca'
  const nowUtc =
    new Date()
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}Z$/, 'Z')

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//Undangan ${escapeIcsText(coupleTitle)}//ID`,
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VTIMEZONE',
    'TZID:Asia/Jakarta',
    'BEGIN:STANDARD',
    'DTSTART:19700101T000000',
    'TZOFFSETFROM:+0700',
    'TZOFFSETTO:+0700',
    'TZNAME:WIB',
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    `UID:${event.id}-teza-caca@undangan`,
    `DTSTAMP:${nowUtc}`,
    `DTSTART;TZID=Asia/Jakarta:${start}`,
    `DTEND;TZID=Asia/Jakarta:${end}`,
    `SUMMARY:${escapeIcsText(`${event.title} — ${coupleTitle}`)}`,
    `DESCRIPTION:${escapeIcsText(event.calendarDescription)}`,
    `LOCATION:${escapeIcsText(event.address)}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ]

  return `${lines.join('\r\n')}\r\n`
}

export function downloadIcsFile(event) {
  const content = buildIcsContent(event)
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')
  link.href = url
  link.download = `${event.id}-teza-caca.ics`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  window.setTimeout(() => {
    URL.revokeObjectURL(url)
  }, 1000)
}
