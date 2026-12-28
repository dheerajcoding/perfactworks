'use client'
import { useEffect, useRef, useState } from 'react'

// What the lead wants, for Indian and US visitors. The demo plays through these by itself.
const LEADS = [
  ['Maya', 'Wants to visit a 2 BHK flat', 'Wants a kitchen remodel quote'],
  ['Arjun', 'Needs a dentist appointment', 'Needs a dentist appointment'],
  ['Sara', 'Refill for monthly medicines', 'Needs a roof inspection'],
  ['Dev', 'Asking about JEE evening batch', 'Asking about SAT prep classes'],
]

/** The hero demo: type a name and watch that lead go from form to booked call. Sample data only. */
export default function LeadFlow() {
  const [who, setWho] = useState(0)
  const [auto, setAuto] = useState(true)
  const [name, setName] = useState('Maya')
  const [draft, setDraft] = useState('')
  const [step, setStep] = useState(4) // first paint shows the finished journey
  const stage = useRef<HTMLDivElement>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const play = (n: string) => {
    timers.current.forEach(clearTimeout)
    setName(n)
    setStep(1)
    timers.current = [2, 3, 4].map((s, i) => setTimeout(() => setStep(s), 1100 * (i + 1)))
  }
  // Plays on its own while on screen, until the visitor pauses it or tries it themselves
  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let i = 0, seen = true
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting })
    if (stage.current) io.observe(stage.current)
    const t = setInterval(() => { if (!seen || document.hidden) return; i = (i + 1) % LEADS.length; setWho(i); play(LEADS[i][0]) }, 6500)
    return () => { clearInterval(t); io.disconnect() }
  }, [auto])

  const run = (e: React.FormEvent) => {
    e.preventDefault()
    setAuto(false)
    play(draft.trim().slice(0, 18) || LEADS[who][0])
  }
  const tilt = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !stage.current) return
    const r = e.currentTarget.getBoundingClientRect()
    stage.current.style.setProperty('--rx', String((e.clientX - r.left) / r.width - 0.5))
    stage.current.style.setProperty('--ry', String((e.clientY - r.top) / r.height - 0.5))
  }
  const card = (n: number) => ({ className: 'flow-card', 'data-on': step >= n, 'data-now': step === n })
  const top = (t: string, r: string) => (
    <div className="flow-top flex items-center gap-2.5 text-[13px]"><i className="flow-dot" /><b className="font-semibold">{t}</b><span className="ml-auto text-slate-500">{r}</span></div>
  )
  return (
    <div className="min-w-0">
      <div className="flow" data-paused={!auto} onPointerMove={tilt} role="img" aria-label={`Example: ${name} fills in a form, appears in the CRM, gets a WhatsApp reply and is booked for a call.`}>
        <div ref={stage} className="flow-stage" aria-hidden="true">
          <div {...card(1)}>{top('Website form', 'sent')}<p className="mt-2 text-lg font-semibold">{name}</p><p className="text-sm text-slate-600"><span className="cur-inr">{LEADS[who][1]}</span><span className="cur-usd">{LEADS[who][2]}</span></p></div>
          <div {...card(2)}>{top('Your CRM', 'new lead')}<p className="mt-2 text-lg font-semibold">{name}</p><p className="text-sm text-slate-600">Assigned to sales, follow up today</p></div>
          <div {...card(3)}>{top('WhatsApp', 'delivered')}<p className="mt-2.5 rounded-lg rounded-tl-none bg-[#dcf8c6] px-3 py-2 text-sm">Hi {name}, thanks for your enquiry. Does 4:30 PM work for a call?</p><p className="ml-auto mt-1.5 w-fit rounded-lg rounded-tr-none bg-slate-100 px-3 py-1.5 text-sm">Yes, 4:30 is fine</p></div>
          <div {...card(4)}>{top('Calendar', 'booked')}<p className="mt-2 text-lg font-semibold">Call with {name}</p><p className="text-sm text-slate-600">Today, 4:30 PM</p></div>
        </div>
      </div>
      <form onSubmit={run} className="relative z-10 mt-5 flex max-w-[460px] gap-2">
        <label className="sr-only" htmlFor="demo-name">Type a name to try the demo</label>
        <input id="demo-name" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Type any name" autoComplete="off" className="h-12 min-w-0 flex-1 rounded-[10px] border border-white/40 bg-white/10 px-4 text-white outline-none placeholder:text-white/75 focus:border-white" />
        <button className="btn btn-line">Send test lead</button>
      </form>
      <p className="mt-2 text-sm text-white/80">A demo with sample data. <button type="button" onClick={() => setAuto(!auto)} className="min-h-[32px] underline underline-offset-4">{auto ? 'Pause' : 'Play'} the demo</button></p>
    </div>
  )
}
