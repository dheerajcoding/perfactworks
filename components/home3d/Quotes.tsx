'use client'
import { useState } from 'react'
import { AnimatePresence, LazyMotion, m, MotionConfig } from 'framer-motion'

// Real client words only.
const Q = [
  { q: 'PerfactWorks built our CA firm website and automated our client tax filing workflows seamlessly.', n: 'Anil Choudhary', r: 'Chartered Accountant, ARS Financial Enterprises' },
  { q: 'The automated pipelines eliminated manual bottlenecks and gave us real-time visibility across our team’s work.', n: 'Giriraj Saboo', r: 'Founder and Director, SAS Aarthik Samadhan LLP' },
  { q: 'It has helped us connect with donors worldwide and amplify our social mission.', n: 'Jyotsana Bora', r: 'Trustee and Founder, RGcare Foundation' },
]
const feats = () => import('framer-motion').then((r) => r.domAnimation)

export default function Quotes() {
  const [[i, dir], set] = useState([0, 1])
  const go = (d: number) => set(([v]) => [(v + d + Q.length) % Q.length, d])
  const x = Q[i]
  return (
    <LazyMotion features={feats}>
      <MotionConfig reducedMotion="user">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="relative [perspective:1400px]">
            <div className="absolute inset-x-8 -bottom-4 top-6 rounded-[32px] bg-white/50" aria-hidden="true" />
            <div className="glassy relative overflow-hidden rounded-[32px]" aria-live="polite">
              <AnimatePresence initial={false} mode="wait" custom={dir}>
                <m.figure key={i} className="flex min-h-[330px] flex-col justify-between p-7 sm:min-h-[300px] sm:p-12" initial={{ opacity: 0, x: 70 * dir, rotateY: 10 * dir }} animate={{ opacity: 1, x: 0, rotateY: 0 }} exit={{ opacity: 0, x: -70 * dir, rotateY: -10 * dir }} transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}>
                  <blockquote className="text-[clamp(22px,2.7vw,36px)] font-medium leading-[1.25] tracking-[-.015em] text-deep">“{x.q}”</blockquote>
                  <figcaption className="mt-8 flex items-center gap-4"><span className="grid h-12 w-12 flex-none place-items-center rounded-full bg-petrol font-bold text-white" aria-hidden="true">{x.n.split(' ').map((w) => w[0]).join('')}</span><span><b className="text-deep">{x.n}</b><br /><span className="text-slate-700">{x.r}</span></span></figcaption>
                </m.figure>
              </AnimatePresence>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => go(-1)} className="round" aria-label="Previous client"><svg viewBox="0 0 24 24" width="22" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
            <span className="min-w-[56px] text-center font-semibold text-deep">{i + 1} of {Q.length}</span>
            <button type="button" onClick={() => go(1)} className="round" aria-label="Next client"><svg viewBox="0 0 24 24" width="22" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
          </div>
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
