'use client'
import Image from 'next/image'
import { useState } from 'react'
import { PROJECTS, Project } from './content'

const FILTERS = ['All', 'Fintech', 'CRM', 'AI', 'Apps'] as const

// Generated cover for projects without a real screenshot: a unique circuit pattern per project
function CodeArt({ p }: { p: Project }) {
  let a = p.seed * 9301 + 49297
  const r = () => ((a = (a * 9301 + 49297) % 233280) / 233280)
  const nodes = Array.from({ length: 9 }, () => [10 + r() * 280, 12 + r() * 116])
  const hue = p.c === 'AI' ? '#f2545b' : p.c === 'Fintech' ? '#ffb547' : '#5eead4'
  return (
    <svg viewBox="0 0 300 140" className="h-full w-full" aria-hidden="true">
      <defs>
        <pattern id={`g${p.seed}`} width="12" height="12" patternUnits="userSpaceOnUse"><path d="M12 0H0V12" fill="none" stroke="rgba(94,234,212,.08)" /></pattern>
        <radialGradient id={`r${p.seed}`} cx="50%" cy="50%" r="60%"><stop offset="0" stopColor={hue} stopOpacity=".25" /><stop offset="1" stopColor={hue} stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="300" height="140" fill={`url(#g${p.seed})`} />
      <rect width="300" height="140" fill={`url(#r${p.seed})`} />
      {nodes.map(([x, y], i) => {
        const [x2, y2] = nodes[(i + 3) % nodes.length]
        return <path key={i} d={`M${x} ${y} H${(x + x2) / 2} V${y2} H${x2}`} fill="none" stroke={hue} strokeOpacity=".45" strokeWidth="1.2" className="home-trace" style={{ animationDelay: `${i * 0.25}s` }} />
      })}
      {nodes.map(([x, y], i) => <circle key={`c${i}`} cx={x} cy={y} r={i % 3 === 0 ? 3.5 : 2} fill={i % 3 === 0 ? hue : '#e9f5f3'} />)}
      <text x="16" y="126" fill="#9db4b1" fontFamily="JetBrains Mono, monospace" fontSize="10">{p.s}</text>
    </svg>
  )
}

export default function Work() {
  const [f, setF] = useState<(typeof FILTERS)[number]>('All')
  const list = PROJECTS.filter((p) => f === 'All' || p.c === f)

  const tilt = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const c = e.currentTarget, r = c.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    c.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 8}deg) rotateX(${(0.5 - y) * 8}deg)`
    c.style.setProperty('--mx', `${x * 100}%`)
    c.style.setProperty('--my', `${y * 100}%`)
  }
  const reset = (e: React.PointerEvent<HTMLElement>) => { e.currentTarget.style.transform = '' }

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {FILTERS.map((x) => (
          <button key={x} type="button" aria-pressed={f === x} onClick={() => setF(x)}
            className={`min-h-11 rounded-full border px-4 text-sm transition-colors ${f === x ? 'border-snow bg-snow text-ink' : 'border-white/15 bg-ink/60 text-fog hover:text-snow'}`}>
            {x === 'Apps' ? 'Apps & sites' : x}
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((p) => (
          <article key={p.t} onPointerMove={tilt} onPointerLeave={reset}
            className="home-card group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-panel/85 backdrop-blur-md transition-transform duration-200">
            <div className="relative h-40 overflow-hidden border-b border-white/10 bg-ink">
              {p.img
                ? <Image src={p.img} alt={`${p.t} screenshot`} fill unoptimized loading="lazy" className="object-cover object-top opacity-90 transition-transform duration-700 group-hover:scale-105" />
                : <CodeArt p={p} />}
              <span className={`absolute right-3 top-3 rounded-full px-2 py-0.5 font-mono text-[11px] backdrop-blur ${p.st === 'In build' ? 'bg-ink/70 text-amber' : 'bg-ink/70 text-mint'}`}>{p.st}</span>
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <span className="font-mono text-xs text-mint">{p.c === 'Apps' ? 'App / site' : p.c}</span>
              <h3 className="font-display text-xl text-snow">{p.t}</h3>
              <p className="text-[15px] leading-relaxed text-fog">{p.d}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-white/10 pt-3">
                <span className="font-mono text-xs text-fog">{p.s}</span>
                {p.u && <a href={p.u} target="_blank" rel="noopener" className="text-sm font-semibold text-mint hover:underline">Live site ↗</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
