'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const LINKS = [
  ['For chemists', '/chemists'],
  ['Services', '/#services'],
  ['Our work', '/#work'],
  ['Process', '/#process'],
  ['Samples', '/samples'],
  ['Contact', '/contact'],
  ['About', '/about'],
] as const

/** The original PerfactWorks logo. Made for light backgrounds. */
export function Logo({ className = 'h-[38px] sm:h-[44px]' }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/images/logo-mark.webp" alt="PerfactWorks" width={660} height={150} className={`!w-auto max-w-none ${className}`} />
}

/** `glass` floats over the homepage. Every other page uses the white version. */
export default function Header({ tone = 'white' }: { tone?: 'white' | 'glass' }) {
  const [open, setOpen] = useState(false)
  const path = usePathname()
  useEffect(() => setOpen(false), [path])
  return (
    <header className={tone === 'glass' ? 'nav-glass text-slate-800' : 'fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white text-slate-800'}>
      <nav className="shell flex h-[72px] items-center justify-between gap-6" aria-label="Main">
        <Link href="/" aria-label="PerfactWorks home"><Logo /></Link>
        <div className="hidden items-center gap-7 text-[15px] font-medium lg:flex">
          {LINKS.map(([l, h]) => <Link key={h} href={h} className="underline-offset-8 hover:underline">{l}</Link>)}
        </div>
        <div className="flex items-center gap-2">
          <Link href="/contact" className={`btn !min-h-[42px] !px-4 text-[15px] btn-petrol`}>Get a quote</Link>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" className="h-[42px] px-2 text-[15px] font-semibold lg:hidden">{open ? 'Close' : 'Menu'}</button>
        </div>
      </nav>
      {open && (
        <div id="menu" className={`absolute inset-x-0 top-full z-50 bg-white text-slate-900 shadow-xl lg:hidden ${tone === 'glass' ? 'mt-2 overflow-hidden rounded-3xl' : 'border-t border-slate-200'}`}>
          <ul className="shell divide-y divide-slate-200 py-2">
            {[...LINKS, ['All services', '/services'], ['Case studies', '/case-studies'], ['Student projects', '/students']].map(([l, h]) => (
              <li key={h}><Link href={h} onClick={() => setOpen(false)} className="block py-3.5 text-lg font-semibold">{l}</Link></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
