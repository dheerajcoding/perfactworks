'use client'
import { useEffect, useRef, useState } from 'react'

// A live-looking terminal that replays one lead moving through a PerfactWorks pipeline.
// Sample events only (labelled on screen); no real customer data.
const SCRIPT: Array<[string, string, string]> = [
  ['ok', 'webhook', 'POST /meta/leadgen → 201 · 38ms'],
  ['ok', 'guard', 'rate-limit ✓ · honeypot ✓ · csrf ✓'],
  ['go', 'crm', 'lead #A91F created · source: Lead Ads'],
  ['go', 'router', 'assigned → Priya (Sales, Delhi)'],
  ['go', 'whatsapp', 'template welcome_v2 → delivered'],
  ['go', 'voice', 'AI agent dialling · call #5521'],
  ['ok', 'voice', 'call ended 02:14 · transcript saved'],
  ['ok', 'crm', 'status → Qualified · follow-up 4:30 PM'],
  ['go', 'socket', 'dashboard updated · 3 managers watching'],
]

export default function PipelineConsole({ className = '' }: { className?: string }) {
  const [lines, setLines] = useState<number>(0)
  const [typed, setTyped] = useState('')
  const box = useRef<HTMLDivElement>(null)
  const visible = useRef(true)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) { setLines(SCRIPT.length); return }
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting }, { threshold: 0.1 })
    if (box.current) io.observe(box.current)
    let i = 0, c = 0, alive = true
    let timer: ReturnType<typeof setTimeout>
    const step = () => {
      if (!alive) return
      if (!visible.current) { timer = setTimeout(step, 400); return }
      const text = SCRIPT[i][2]
      if (c <= text.length) { setTyped(text.slice(0, c)); c += 2; timer = setTimeout(step, 18); return }
      i += 1; c = 0; setLines(i); setTyped('')
      if (i >= SCRIPT.length) { timer = setTimeout(() => { i = 0; setLines(0); step() }, 3200); return }
      timer = setTimeout(step, 520)
    }
    timer = setTimeout(step, 1400)
    return () => { alive = false; clearTimeout(timer); io.disconnect() }
  }, [])

  const row = (k: number, text: string, live = false) => {
    const [kind, tag] = SCRIPT[k]
    return (
      <div key={k + (live ? '-live' : '')} className="flex gap-2 whitespace-nowrap">
        <span className={kind === 'ok' ? 'text-mint' : 'text-amber'}>{kind === 'ok' ? '✓' : '→'}</span>
        <span className="w-[64px] shrink-0 text-fog">{tag}</span>
        <span className="truncate text-snow/90">{text}{live && <span className="home-caret" />}</span>
      </div>
    )
  }

  return (
    <div ref={box} className={`home-panel overflow-hidden !rounded-2xl ${className}`} role="img" aria-label="Animated example of a lead moving through a sales pipeline: captured from Meta Lead Ads, checked, assigned in the CRM, sent a WhatsApp message, called by an AI agent and marked qualified.">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true"><i className="h-2.5 w-2.5 rounded-full bg-coral/80" /><i className="h-2.5 w-2.5 rounded-full bg-amber/80" /><i className="h-2.5 w-2.5 rounded-full bg-mint/80" /></div>
        <span className="font-mono text-[11px] text-fog">perfact pipeline --follow</span>
        <span className="flex items-center gap-1.5 font-mono text-[11px] text-mint"><i className="h-1.5 w-1.5 animate-pulse rounded-full bg-mint" />live demo</span>
      </div>
      <div className="h-[212px] space-y-1.5 p-4 font-mono text-[12px] leading-relaxed" aria-hidden="true">
        {SCRIPT.slice(Math.max(0, lines - 7), lines).map((s, k) => row(Math.max(0, lines - 7) + k, s[2]))}
        {lines < SCRIPT.length && row(lines, typed, true)}
      </div>
      <p className="border-t border-white/10 px-4 py-2 font-mono text-[10px] text-fog/80">Sample events · how a lead moves through a system we build</p>
    </div>
  )
}
