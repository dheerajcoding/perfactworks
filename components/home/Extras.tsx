'use client'
import { useEffect, useState } from 'react'
import { testimonials } from '@/components/sections/Testimonials'
import { FAQS } from './content'

/* ---------- Testimonials: auto-advancing reel with progress bar ---------- */
export function TestimonialReel() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = testimonials.length
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setI((v) => (v + 1) % n), 7000)
    return () => clearTimeout(t)
  }, [i, paused, n])
  const t = testimonials[i]
  return (
    <figure className="home-panel relative overflow-hidden p-7 sm:p-10" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="absolute inset-x-0 top-0 h-[2px] bg-white/10" aria-hidden="true">
        <div key={`${i}-${paused}`} className={`h-full bg-mint ${paused ? 'w-full opacity-40' : 'home-progress'}`} />
      </div>
      <p className="mb-5 font-mono text-xs text-mint">Client words · {i + 1} / {n}</p>
      <blockquote key={i} className="home-fade min-h-[7.5em] font-display text-[clamp(19px,2.3vw,26px)] leading-snug text-snow">“{t.quote}”</blockquote>
      <figcaption className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-primary-400 to-primary-700 font-display text-white" aria-hidden="true">{t.author.split(' ').map((w) => w[0]).join('').slice(0, 2)}</span>
          <span className="text-sm"><span className="block text-snow">{t.author}</span><span className="text-fog">{t.role}, {t.company}</span></span>
        </div>
        <div className="flex gap-2">
          <button type="button" className="home-btn-ghost h-11 w-11 !px-0" onClick={() => setI((v) => (v - 1 + n) % n)} aria-label="Previous testimonial">←</button>
          <button type="button" className="home-btn-ghost h-11 w-11 !px-0" onClick={() => setI((v) => (v + 1) % n)} aria-label="Next testimonial">→</button>
        </div>
      </figcaption>
    </figure>
  )
}

/* ---------- FAQ accordion (+ FAQPage structured data for Google) ---------- */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const schema = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  return (
    <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-panel/80 backdrop-blur-md">
      {FAQS.map((f, k) => (
        <div key={f.q}>
          <h3>
            <button type="button" id={`faq-b${k}`} aria-expanded={open === k} aria-controls={`faq-p${k}`} onClick={() => setOpen(open === k ? null : k)}
              className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left font-display text-[17px] text-snow">
              {f.q}
              <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/15 text-mint transition-transform ${open === k ? 'rotate-45' : ''}`} aria-hidden="true">+</span>
            </button>
          </h3>
          <div id={`faq-p${k}`} role="region" aria-labelledby={`faq-b${k}`} hidden={open !== k} className="px-6 pb-6 text-[15px] leading-relaxed text-fog">{f.a}</div>
        </div>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </div>
  )
}

/* ---------- Studio clock: a human touch next to contact details ---------- */
export function StudioClock() {
  const [now, setNow] = useState<string>('')
  const [open, setOpen] = useState<boolean | null>(null)
  useEffect(() => {
    const tick = () => {
      const d = new Date()
      setNow(d.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' }))
      const h = Number(d.toLocaleString('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', hour12: false }))
      const day = d.toLocaleString('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short' })
      setOpen(day !== 'Sun' && h >= 10 && h < 20)
    }
    tick()
    const t = setInterval(tick, 30000)
    return () => clearInterval(t)
  }, [])
  if (!now) return null
  return (
    <p className="flex items-center gap-2 font-mono text-xs text-fog">
      <i className={`h-2 w-2 rounded-full ${open ? 'bg-emerald-400 shadow-[0_0_0_4px_rgba(52,211,153,.2)]' : 'bg-amber'}`} />
      {now} in New Delhi · {open ? 'studio is open now' : 'studio is closed, we reply next working day'}
    </p>
  )
}
