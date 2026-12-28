'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const LINKS = [
  ['Services', '/services'],
  ['Our work', '/#work'],
  ['Sample websites', '/samples'],
  ['Prices', '/#prices'],
  ['About', '/about'],
] as const

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className={`wide relative text-xl font-extrabold ${light ? 'text-white' : 'text-deep'}`}>
      PerfactWorks
      <i className="absolute -bottom-1 left-0 h-[3px] w-10 rounded-full bg-lead" aria-hidden="true" />
    </span>
  )
}

/** `tone="petrol"` sits on the homepage hero. Every other page uses the white version. */
export default function Header({ tone = 'white' }: { tone?: 'white' | 'petrol' }) {
  const [open, setOpen] = useState(false)
  const path = usePathname()
  useEffect(() => setOpen(false), [path])
  const p = tone === 'petrol'
  return (
    <header className={p ? 'relative z-30 bg-petrol text-white' : 'fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white text-slate-800'}>
      <nav className="shell flex h-[72px] items-center justify-between gap-6" aria-label="Main">
        <Link href="/" aria-label="PerfactWorks home"><Wordmark light={p} /></Link>
        <div className="hidden items-center gap-7 text-[15px] font-medium lg:flex">
          {LINKS.map(([l, h]) => <Link key={h} href={h} className="underline-offset-8 hover:underline">{l}</Link>)}
        </div>
        <div className="flex items-center gap-2">
          <Link href="/contact" className={`btn !min-h-[42px] !px-4 text-[15px] ${p ? 'btn-white' : 'btn-petrol'}`}>Book a call</Link>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" className="h-[42px] px-2 text-[15px] font-semibold lg:hidden">{open ? 'Close' : 'Menu'}</button>
        </div>
      </nav>
      {open && (
        <div id="menu" className="absolute inset-x-0 top-full z-50 border-t border-slate-200 bg-white text-slate-900 shadow-xl lg:hidden">
          <ul className="shell divide-y divide-slate-200 py-2">
            {[...LINKS, ['Case studies', '/case-studies'], ['Student projects', '/students'], ['Contact', '/contact']].map(([l, h]) => (
              <li key={h}><Link href={h} onClick={() => setOpen(false)} className="block py-3.5 text-lg font-semibold">{l}</Link></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
