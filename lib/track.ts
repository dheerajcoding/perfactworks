// Conversion tracking helpers. Nothing loads or fires until you add IDs in .env (see components/Analytics.tsx).

type W = Window & {
  gtag?: (...a: unknown[]) => void
  fbq?: (...a: unknown[]) => void
}

export type LeadEvent = 'generate_lead' | 'whatsapp_click' | 'call_click' | 'email_click'

/** Fires one conversion event to Google (GA4 + Ads) and Meta. Safe to call when neither is set up. */
export function track(event: LeadEvent, params: Record<string, string> = {}) {
  if (typeof window === 'undefined') return
  const w = window as W
  w.gtag?.('event', event, params)
  if (event === 'generate_lead') {
    const ads = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID
    const label = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL
    if (ads && label) w.gtag?.('event', 'conversion', { send_to: `${ads}/${label}` })
    w.fbq?.('track', 'Lead', params)
  } else {
    w.fbq?.('track', 'Contact', { method: event })
  }
}

const KEY = 'pw_source'
const PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']

/** Remembers which ad or site brought this visitor, for this browser tab only. */
export function rememberSource() {
  try {
    if (sessionStorage.getItem(KEY)) return
    const q = new URLSearchParams(window.location.search)
    const parts = PARAMS.filter((p) => q.get(p)).map((p) => `${p.slice(4)}: ${q.get(p)!.slice(0, 80)}`)
    if (q.has('gclid')) parts.push('Google Ads click')
    if (q.has('fbclid')) parts.push('Facebook/Instagram click')
    const ref = document.referrer && new URL(document.referrer).hostname
    if (!parts.length && ref && ref !== window.location.hostname) parts.push(`from ${ref}`)
    sessionStorage.setItem(KEY, `${parts.join(', ') || 'direct'} | first page: ${window.location.pathname}`)
  } catch { /* storage blocked: skip */ }
}

export function getSource() {
  try { return sessionStorage.getItem(KEY) || 'unknown' } catch { return 'unknown' }
}
