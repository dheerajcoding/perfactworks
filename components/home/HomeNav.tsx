'use client'
import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import { CHAPTERS, CONTACT, waLink } from './content'
// @ts-ignore: plain JS module shared with the 3D scene
import { scroll } from './store'

type Cmd = { label: string; hint: string; run: () => void; group: string }

const jump = (id: string) => window.dispatchEvent(new CustomEvent('home:jump', { detail: id }))

/** Dark navbar for the homepage film + chapter rail + mobile chapter sheet + ⌘K command palette */
export default function HomeNav() {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const [palette, setPalette] = useState(false)
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const [isMac, setIsMac] = useState(false)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform))
    let raf = 0, last = -1, lastSolid = false
    const loop = () => {
      const a = Math.round(scroll.target)
      if (a !== last) { last = a; setActive(a) }
      const sld = window.scrollY > 40
      if (sld !== lastSolid) { lastSolid = sld; setSolid(sld) }
      raf = requestAnimationFrame(loop)
    }
    loop()
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((v) => !v) }
      if (e.key === 'Escape') { setOpen(false); setPalette(false) }
    }
    window.addEventListener('keydown', onKey)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('keydown', onKey) }
  }, [])

  const go = (href: string) => () => { window.location.href = href }
  const cmds: Cmd[] = useMemo(() => [
    ...CHAPTERS.map((c, i) => ({ group: 'Chapters', label: `${String(i + 1).padStart(2, '0')}  ${c.name}`, hint: c.mood, run: () => jump(c.id) })),
    { group: 'On this page', label: 'Selected work', hint: 'Projects', run: () => jump('work') },
    { group: 'On this page', label: 'Estimate my project', hint: 'Price + timeline', run: () => jump('estimate') },
    { group: 'On this page', label: 'Pricing', hint: 'Starting prices', run: () => jump('pricing') },
    { group: 'On this page', label: 'FAQ', hint: 'Questions', run: () => jump('faq') },
    { group: 'Pages', label: 'All services', hint: '/services', run: go('/services') },
    { group: 'Pages', label: 'Web development', hint: '/services/web-development', run: go('/services/web-development') },
    { group: 'Pages', label: 'App development', hint: '/services/app-development', run: go('/services/app-development') },
    { group: 'Pages', label: 'SaaS & MVP development', hint: '/services/saas-mvp-development', run: go('/services/saas-mvp-development') },
    { group: 'Pages', label: 'Enterprise systems (CRM, HRMS)', hint: '/services/enterprise-systems', run: go('/services/enterprise-systems') },
    { group: 'Pages', label: 'SEO services', hint: '/services/seo-services', run: go('/services/seo-services') },
    { group: 'Pages', label: 'Case studies', hint: '/case-studies', run: go('/case-studies') },
    { group: 'Pages', label: 'Process', hint: '/process', run: go('/process') },
    { group: 'Pages', label: 'About', hint: '/about', run: go('/about') },
    { group: 'Pages', label: 'Student projects', hint: '/students', run: go('/students') },
    { group: 'Contact', label: 'Message us on WhatsApp', hint: CONTACT.phone, run: () => window.open(waLink('Hi PerfactWorks, I would like to discuss a project.'), '_blank', 'noopener') },
    { group: 'Contact', label: 'Copy email address', hint: CONTACT.email, run: () => { navigator.clipboard?.writeText(CONTACT.email).catch(() => {}) } },
    { group: 'Contact', label: 'Open the contact form', hint: '/contact', run: go('/contact') },
  ], [])
  const list = cmds.filter((c) => (c.label + ' ' + c.hint + ' ' + c.group).toLowerCase().includes(q.toLowerCase()))

  useEffect(() => { if (palette) { setQ(''); setSel(0); setTimeout(() => input.current?.focus(), 30) } }, [palette])
  useEffect(() => { setSel(0) }, [q])

  const runSel = (c?: Cmd) => { if (!c) return; setPalette(false); setTimeout(c.run, 60) }

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${solid ? 'border-b border-white/10 bg-ink/80 backdrop-blur-md' : ''}`}>
        <nav className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 px-5 md:px-8" aria-label="Main">
          <Link href="/" className="flex items-center gap-2" aria-label="PerfactWorks home">
            <span className="home-logo font-display text-lg font-bold text-snow">Perfact<span className="text-mint">Works</span></span>
          </Link>
          <div className="hidden items-center gap-6 text-[15px] text-fog xl:flex">
            <Link className="hover:text-snow" href="/services">Services</Link>
            <a className="hover:text-snow" href="#work">Work</a>
            <a className="hover:text-snow" href="#estimate">Estimate</a>
            <a className="hover:text-snow" href="#pricing">Pricing</a>
            <Link className="hover:text-snow" href="/case-studies">Case studies</Link>
            <Link className="hover:text-snow" href="/about">About</Link>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setPalette(true)} className="home-btn-ghost hidden h-10 gap-2 px-3 text-sm md:inline-flex" aria-label="Open command menu">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
              <span className="text-fog">Jump to…</span>
              <kbd className="rounded border border-white/15 px-1.5 font-mono text-[11px] text-fog">{isMac ? '⌘' : 'Ctrl'} K</kbd>
            </button>
            <button type="button" className="home-btn-ghost h-10 px-3 text-sm xl:hidden" aria-expanded={open} aria-controls="chapter-sheet" onClick={() => setOpen((v) => !v)}>
              <span className="font-mono text-xs text-mint">{String(active + 1).padStart(2, '0')}</span> Menu
            </button>
            <a href="#contact" className="home-btn-primary h-10 px-4 text-sm" data-magnetic>Book a call</a>
          </div>
        </nav>
        {open && (
          <div id="chapter-sheet" className="max-h-[80vh] overflow-y-auto border-t border-white/10 bg-ink/95 px-5 py-4 backdrop-blur-md xl:hidden">
            <p className="mb-2 font-mono text-xs text-fog">Chapters</p>
            <ol className="grid grid-cols-2 gap-2">
              {CHAPTERS.map((c, i) => (
                <li key={c.id}>
                  <a href={`#${c.id}`} onClick={() => setOpen(false)} className={`flex min-h-11 items-center gap-3 rounded-lg border px-3 text-sm ${i === active ? 'border-mint/60 bg-mint/10 text-snow' : 'border-white/10 text-fog'}`}>
                    <span className="font-mono text-xs text-mint">{String(i + 1).padStart(2, '0')}</span>{c.name}
                  </a>
                </li>
              ))}
            </ol>
            <p className="mb-2 mt-4 font-mono text-xs text-fog">Pages</p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {[['Services', '/services'], ['Case studies', '/case-studies'], ['Process', '/process'], ['About', '/about'], ['Students', '/students'], ['Contact', '/contact']].map(([l, h]) => (
                <Link key={h} href={h} className="flex min-h-11 items-center rounded-lg border border-white/10 px-3 text-fog">{l}</Link>
              ))}
            </div>
          </div>
        )}
      </header>

      <nav aria-label="Chapters" className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 xl:block">
        <ol className="flex flex-col gap-1">
          {CHAPTERS.map((c, i) => (
            <li key={c.id}>
              <a href={`#${c.id}`} className="group flex items-center justify-end gap-3 py-1.5" aria-current={i === active ? 'step' : undefined}>
                <span className={`text-right text-[13px] transition-all duration-300 ${i === active ? 'text-snow opacity-100' : 'text-fog opacity-0 group-hover:opacity-100'}`}>
                  {c.name}
                  <span className="block font-mono text-[10px] text-fog/80">{c.mood}</span>
                </span>
                <span className={`h-[2px] rounded-full transition-all duration-300 ${i === active ? 'w-10 bg-mint' : 'w-4 bg-white/30 group-hover:bg-white/60'}`} />
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {palette && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm" onClick={() => setPalette(false)}>
          <div role="dialog" aria-modal="true" aria-label="Command menu" className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-panel shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3 border-b border-white/10 px-4">
              <span className="font-mono text-mint">›</span>
              <input
                ref={input}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, list.length - 1)) }
                  if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)) }
                  if (e.key === 'Enter') { e.preventDefault(); runSel(list[sel]) }
                }}
                placeholder="Search chapters, pages and actions…"
                className="h-14 w-full bg-transparent text-base text-snow placeholder:text-fog/70 focus:outline-none"
                aria-label="Search commands"
              />
              <kbd className="rounded border border-white/15 px-1.5 font-mono text-[11px] text-fog">Esc</kbd>
            </div>
            <ul className="max-h-[50vh] overflow-y-auto p-2" role="listbox">
              {list.length === 0 && <li className="px-3 py-6 text-center text-sm text-fog">No match. Try “pricing” or “WhatsApp”.</li>}
              {list.map((c, i) => (
                <li key={c.label} role="option" aria-selected={i === sel}>
                  <button type="button" onMouseEnter={() => setSel(i)} onClick={() => runSel(c)}
                    className={`flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-left text-sm ${i === sel ? 'bg-mint/10 text-snow' : 'text-fog'}`}>
                    <span className="flex items-center gap-3"><span className="w-20 shrink-0 font-mono text-[11px] text-mint/80">{c.group}</span>{c.label}</span>
                    <span className="truncate font-mono text-[11px] text-fog/70">{c.hint}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  )
}
