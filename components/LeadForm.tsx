'use client'
import { useEffect, useRef, useState } from 'react'
import { CONTACT, waLink } from '@/components/home/content'
import { getSource, track } from '@/lib/track'

export const NEEDS = [
  { id: 'pharmacy', label: 'Medical store or pharma: website, stock, billing' },
  { id: 'website', label: 'Website or landing page' },
  { id: 'crm', label: 'Custom CRM or internal tool' },
  { id: 'automation', label: 'Meta / WhatsApp automation' },
  { id: 'ai-voice', label: 'AI voice agent' },
  { id: 'web-app', label: 'Web app or customer portal' },
  { id: 'mobile-app', label: 'Mobile app' },
  { id: 'ui-ux', label: 'UI/UX design' },
  { id: 'ecommerce', label: 'Online store' },
  { id: 'seo', label: 'SEO and digital growth' },
  { id: 'video', label: 'Graphic or motion design' },
  { id: 'student-project', label: 'Student project' },
  { id: 'other', label: 'Something else / not sure' },
]

const BUDGETS = {
  INR: ['₹6,999 – ₹25,000', '₹25,000 – ₹1,00,000', '₹1,00,000 – ₹3,00,000', 'Above ₹3,00,000'],
  USD: ['Under $500', '$500 – $2,000', '$2,000 – $5,000', 'Above $5,000'],
}
type Currency = keyof typeof BUDGETS

const EMPTY = { name: '', email: '', phone: '', service: '', budget: '', message: '', website: '' }

/**
 * The one lead form used on the homepage, /contact and the /start ad pages.
 * Sends through EmailJS using the same template fields as before. If sending fails for any
 * reason, the visitor gets a WhatsApp button with everything they typed, so the lead is not lost.
 */
export default function LeadForm({ tone = 'light', need = '', cta = 'Book my free call' }: { tone?: 'light' | 'dark'; need?: string; cta?: string }) {
  const [f, setF] = useState({ ...EMPTY, service: need })
  const [currency, setCurrency] = useState<Currency>('INR')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const form = useRef<HTMLFormElement>(null)
  const result = useRef<HTMLDivElement>(null)

  // /contact?service=crm preselects the need
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get('service')
    if (s && NEEDS.some((n) => n.id === s)) setF((v) => ({ ...v, service: s }))
    if (document.documentElement.dataset.cur === 'usd') setCurrency('USD')
  }, [])
  useEffect(() => { if (status === 'sent' || status === 'failed') result.current?.focus() }, [status])

  const needLabel = NEEDS.find((n) => n.id === f.service)?.label || ''
  const summary = [
    "Hi PerfactWorks, I'd like a free 30-minute call.",
    `Name: ${f.name}`,
    `Need: ${needLabel}`,
    f.budget && `Budget: ${f.budget}`,
    f.message && `Details: ${f.message}`,
  ].filter(Boolean).join('\n')

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setF((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((v) => ({ ...v, [name]: '' }))
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (status === 'sending') return
    const errs: Record<string, string> = {}
    if (!f.name.trim()) errs.name = 'Please add your name'
    if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) errs.email = 'Please add a valid email address'
    if (!f.service) errs.service = 'Pick the closest match'
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) {
      (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus()
      return
    }
    if (f.website) { setStatus('sent'); return } // hidden field: only bots fill it

    setStatus('sending')
    const service = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
    const template = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
    const reply = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_AUTOREPLY_ID
    const key = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
    // Same field names as the existing EmailJS templates
    const params = {
      from_name: f.name.trim(),
      from_email: f.email.trim(),
      phone: f.phone.trim() || 'Not provided',
      company: 'Not provided',
      currency,
      budget: f.budget || 'Not specified',
      service: needLabel,
      message: f.message.trim() || 'No details added',
      to_name: 'PerfactWorks Team',
    }
    try {
      const { default: emailjs } = await import('@emailjs/browser') // only downloaded when someone sends the form
      if (!service || !template || !key) throw new Error('EmailJS is not configured')
      // The source line goes only to you, not into the visitor's auto-reply
      const lead = { ...params, message: `${params.message}\n\n---\nPage: ${window.location.pathname}\nSource: ${getSource()}` }
      await Promise.race([
        emailjs.send(service, template, lead, key),
        new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 15000)),
      ])
      track('generate_lead', { service: f.service, page: window.location.pathname })
      setStatus('sent')
      // A failed auto-reply must not look like a failed enquiry
      if (reply) emailjs.send(service, reply, params, key).catch(() => {})
    } catch (err) {
      console.error('Lead form:', err)
      setStatus('failed')
    }
  }

  const dark = tone === 'dark'
  const field = dark
    ? 'w-full rounded-xl border border-white/15 bg-ink/70 px-4 py-3 text-base text-snow placeholder:text-fog/70 outline-none focus:border-mint focus:ring-2 focus:ring-mint/30'
    : 'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 outline-none focus:border-petrol focus:ring-2 focus:ring-primary-200'
  const label = `mb-1.5 block text-sm font-medium ${dark ? 'text-fog' : 'text-slate-700'}`
  const muted = dark ? 'text-fog' : 'text-slate-500'
  const primary = dark
    ? 'home-btn-primary h-12 w-full px-6'
    : 'inline-flex h-12 w-full items-center justify-center rounded-full bg-petrol px-6 font-bold text-white transition-colors hover:bg-deep disabled:opacity-60'
  const err = (k: string) => errors[k] ? <p id={`lf-${k}-err`} className={`mt-1 text-sm ${dark ? 'text-coral' : 'text-red-700'}`}>{errors[k]}</p> : null
  const aria = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `lf-${k}-err` : undefined })
  const opt = <span className="font-normal opacity-80">(optional)</span>

  if (status === 'sent') {
    return (
      <div ref={result} tabIndex={-1} role="status" className="py-4 outline-none">
        <p className={`text-2xl font-semibold ${dark ? 'font-display text-snow' : 'text-slate-900'}`}>Thanks, we have your request.</p>
        <p className={`mt-3 text-base leading-relaxed ${muted}`}>We reply within one working day to fix a time for your free 30-minute call. Want it sooner? Send us a message on WhatsApp now.</p>
        <a href={waLink(summary)} target="_blank" rel="noopener" className={`mt-6 ${primary}`}>Continue on WhatsApp</a>
      </div>
    )
  }

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="lf-name" className={label}>Your name</label>
        <input id="lf-name" name="name" autoComplete="name" value={f.name} onChange={set} className={field} {...aria('name')} />
        {err('name')}
      </div>
      <div>
        <label htmlFor="lf-email" className={label}>Email</label>
        <input id="lf-email" name="email" type="email" inputMode="email" autoComplete="email" value={f.email} onChange={set} className={field} {...aria('email')} />
        {err('email')}
      </div>
      <div>
        <label htmlFor="lf-phone" className={label}>Phone or WhatsApp {opt}</label>
        <input id="lf-phone" name="phone" type="tel" autoComplete="tel" value={f.phone} onChange={set} className={field} placeholder="With country code" />
      </div>
      <div>
        <label htmlFor="lf-service" className={label}>Service required</label>
        <select id="lf-service" name="service" value={f.service} onChange={set} className={field} {...aria('service')}>
          <option value="" disabled>Choose one</option>
          {NEEDS.map((n) => <option key={n.id} value={n.id}>{n.label}</option>)}
        </select>
        {err('service')}
      </div>
      <div className="sm:col-span-2">
        <div className="flex items-center justify-between">
          <label htmlFor="lf-budget" className={label}>Your budget {opt}</label>
          <button type="button" onClick={() => { setCurrency(currency === 'INR' ? 'USD' : 'INR'); setF((v) => ({ ...v, budget: '' })) }} className={`mb-1.5 text-sm underline underline-offset-2 ${muted}`}>
            Show in {currency === 'INR' ? 'USD' : 'INR'}
          </button>
        </div>
        <select id="lf-budget" name="budget" value={f.budget} onChange={set} className={field}>
          <option value="">Not sure yet</option>
          {BUDGETS[currency].map((b) => <option key={b}>{b}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="lf-message" className={label}>What do you need? {opt}</label>
        <textarea id="lf-message" placeholder="Pages, features, deadline, or a site you like" name="message" rows={3} value={f.message} onChange={set} className={field} />
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="lf-website">Leave this empty</label>
        <input id="lf-website" name="website" tabIndex={-1} autoComplete="off" value={f.website} onChange={set} />
      </div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === 'sending'} className={primary}>{status === 'sending' ? 'Sending…' : cta}</button>
        <p className={`mt-3 text-center text-sm ${muted}`}>
          Reply within one working day. <a href="/privacy" className="underline underline-offset-2">Privacy policy</a>
        </p>
      </div>
      {status === 'failed' && (
        <div ref={result} tabIndex={-1} role="alert" className={`rounded-xl border p-4 text-base outline-none sm:col-span-2 ${dark ? 'border-amber/50 bg-amber/10 text-snow' : 'border-amber-300 bg-amber-50 text-slate-800'}`}>
          <p>The form could not be sent. Your answers are still here: send them on WhatsApp instead, or email {CONTACT.email}.</p>
          <a href={waLink(summary)} target="_blank" rel="noopener" className={`mt-4 ${primary}`}>Send on WhatsApp</a>
        </div>
      )}
    </form>
  )
}
