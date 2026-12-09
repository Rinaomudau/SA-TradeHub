// Helpers for WhatsApp / phone links. South African numbers: 082 123 4567 -> 27821234567

export function toInternational(phone) {
  const digits = String(phone || '').replace(/\D/g, '')
  if (!digits) return ''
  if (digits.startsWith('27')) return digits
  if (digits.startsWith('0')) return '27' + digits.slice(1)
  return digits
}

export function whatsappLink(phone, text) {
  const n = toInternational(phone)
  return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ''}`
}

// "Share" opens WhatsApp's contact picker with a ready-made message
export function whatsappShareLink(text) {
  return `https://wa.me/?text=${encodeURIComponent(text)}`
}

export function telLink(phone) {
  const n = toInternational(phone)
  return n ? `tel:+${n}` : ''
}

export function openExternal(url) {
  window.open(url, '_blank', 'noopener,noreferrer')
}
