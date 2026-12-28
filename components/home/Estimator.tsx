'use client'
import { useMemo, useState } from 'react'
import { ESTIMATOR, waLink } from './content'

const inr = (k: number) => {
  const v = Math.round(k) * 1000
  return '₹' + v.toLocaleString('en-IN')
}
const round5 = (k: number) => Math.round(k / 5) * 5

/** Interactive ballpark estimator: type + add-ons + scale → price range and timeline, sendable on WhatsApp */
export default function Estimator() {
  const [type, setType] = useState(ESTIMATOR.types[2].id)
  const [add, setAdd] = useState<string[]>(['dash'])
  const [scale, setScale] = useState(ESTIMATOR.scales[0].id)

  const est = useMemo(() => {
    const t = ESTIMATOR.types.find((x) => x.id === type)!
    const k = ESTIMATOR.scales.find((x) => x.id === scale)!.k
    const chosen = ESTIMATOR.addons.filter((a) => add.includes(a.id))
    const lo = round5((t.lo + chosen.reduce((s, a) => s + a.lo, 0)) * k)
    const hi = round5((t.hi + chosen.reduce((s, a) => s + a.hi, 0)) * k)
    const w = chosen.reduce((s, a) => s + a.w, 0) * (k > 1 ? 1.2 : 1)
    const wLo = Math.ceil(t.w[0] + w * 0.6), wHi = Math.ceil(t.w[1] + w)
    return { t, chosen, lo, hi, wLo, wHi, k }
  }, [type, add, scale])

  const toggle = (id: string) => setAdd((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]))
  const sLabel = ESTIMATOR.scales.find((x) => x.id === scale)!.label
  const msg = [
    'Hi PerfactWorks, I used the estimator on your site.',
    `Project: ${est.t.label}`,
    est.chosen.length ? `Add-ons: ${est.chosen.map((a) => a.label).join(', ')}` : 'Add-ons: none',
    `Users: ${sLabel}`,
    `Ballpark shown: ${inr(est.lo)} – ${inr(est.hi)}, ${est.wLo}–${est.wHi} weeks`,
    'Can we book a call to get a fixed quote?',
  ].join('\n')
  // bar position for the visual range (0..600k scale)
  const max = 600
  const left = Math.min((est.lo / max) * 100, 96), width = Math.max(Math.min(((est.hi - est.lo) / max) * 100, 100 - left), 4)

  const chip = (on: boolean) => `min-h-11 rounded-xl border px-3.5 py-2 text-left text-sm transition-colors ${on ? 'border-mint/70 bg-mint/10 text-snow' : 'border-white/15 bg-ink/50 text-fog hover:border-white/30 hover:text-snow'}`

  return (
    <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
      <div className="home-panel p-6 sm:p-8">
        <fieldset>
          <legend className="mb-3 font-mono text-xs text-mint">1 · What are we building?</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {ESTIMATOR.types.map((t) => (
              <button key={t.id} type="button" aria-pressed={type === t.id} onClick={() => setType(t.id)} className={chip(type === t.id)}>{t.label}</button>
            ))}
          </div>
        </fieldset>
        <fieldset className="mt-7">
          <legend className="mb-3 font-mono text-xs text-mint">2 · Anything extra?</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {ESTIMATOR.addons.map((a) => {
              const on = add.includes(a.id)
              return (
                <button key={a.id} type="button" aria-pressed={on} onClick={() => toggle(a.id)} className={`${chip(on)} flex items-center gap-3`}>
                  <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border ${on ? 'border-mint bg-mint text-ink' : 'border-white/25'}`} aria-hidden="true">{on ? '✓' : ''}</span>
                  {a.label}
                </button>
              )
            })}
          </div>
        </fieldset>
        <fieldset className="mt-7">
          <legend className="mb-3 font-mono text-xs text-mint">3 · How many people will use it?</legend>
          <div className="flex flex-wrap gap-2">
            {ESTIMATOR.scales.map((s) => (
              <button key={s.id} type="button" aria-pressed={scale === s.id} onClick={() => setScale(s.id)} className={chip(scale === s.id)}>{s.label}</button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="home-panel relative flex flex-col overflow-hidden p-6 sm:p-8" aria-live="polite">
        <div className="home-scan pointer-events-none absolute inset-0" aria-hidden="true" />
        <p className="font-mono text-xs text-fog">Ballpark estimate</p>
        <p className="mt-3 font-display text-[clamp(30px,4vw,42px)] leading-none text-snow">
          <span className="whitespace-nowrap">{inr(est.lo)}</span>
          <span className="text-fog"> – </span>
          <span className="whitespace-nowrap">{inr(est.hi)}</span>
        </p>
        <div className="relative mt-5 h-2 rounded-full bg-white/10" aria-hidden="true">
          <div className="absolute h-2 rounded-full bg-gradient-to-r from-primary-500 to-mint transition-all duration-500" style={{ left: `${left}%`, width: `${width}%` }} />
        </div>
        <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
          <div><dt className="font-mono text-[11px] text-fog">Timeline</dt><dd className="mt-1 whitespace-nowrap text-lg text-snow">{est.wLo}–{est.wHi} weeks</dd></div>
          <div><dt className="font-mono text-[11px] text-fog">Payments</dt><dd className="mt-1 text-lg text-snow">Milestones</dd></div>
        </dl>
        <p className="mt-5 text-sm leading-relaxed text-fog">A rough guide only. After a free 30-minute call you get a fixed written quote within 48 hours.</p>
        <div className="mt-auto flex flex-col gap-2 pt-6">
          <a href={waLink(msg)} target="_blank" rel="noopener" className="home-btn-primary h-12" data-magnetic>Send this estimate on WhatsApp</a>
          <a href="/contact" className="home-btn-ghost h-11 text-sm">Prefer email? Use the contact form</a>
        </div>
      </div>
    </div>
  )
}
