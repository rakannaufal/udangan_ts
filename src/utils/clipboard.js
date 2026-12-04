/**
 * Salin teks ke clipboard dengan fallback aman untuk peramban mobile lama.
 */
export async function copyToClipboard(text) {
  const value = String(text || '')
  if (!value) return false

  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(value)
      return true
    } catch {
      // Lanjut ke fallback textarea
    }
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = value
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.top = '-9999px'
    textarea.style.left = '-9999px'
    textarea.style.opacity = '0'

    document.body.appendChild(textarea)
    textarea.focus()
    textarea.select()
    textarea.setSelectionRange(0, value.length)

    const success = document.execCommand('copy')
    document.body.removeChild(textarea)
    return Boolean(success)
  } catch {
    return false
  }
}
