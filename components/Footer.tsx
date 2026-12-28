import Link from 'next/link'
import { Logo } from './Header'
import { CONTACT, waLink } from './home/content'

const COLS = [
  ['Services', [['All services', '/services'], ['For chemists and pharma', '/chemists'], ['Websites and web apps', '/services/web-development'], ['Mobile apps', '/services/app-development'], ['CRM and business systems', '/services/enterprise-systems'], ['SaaS and MVPs', '/services/saas-mvp-development'], ['UI/UX design', '/services/ui-ux-design'], ['AI automation and chatbots', '/services/ai-automation'], ['E-commerce', '/services/ecommerce-development'], ['SEO', '/services/seo-services'], ['Graphics and motion', '/services/graphic-motion-design']]],
  ['Company', [['About', '/about'], ['Case studies', '/case-studies'], ['Sample websites', '/samples'], ['How we work', '/process'], ['Student projects', '/students'], ['Contact', '/contact']]],
] as const

export default function Footer() {
  return (
    <footer className="bg-deep text-white">
      <div className="shell grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" aria-label="PerfactWorks home" className="inline-block rounded-2xl bg-white px-5 py-4"><Logo className="h-[52px]" /></Link>
          <p className="mt-6 max-w-sm text-white/80">Websites, CRMs, automation and AI for businesses in India and the US.</p>
          <ul className="mt-6 space-y-2">
            <li><a className="hover:underline" href={waLink('Hi PerfactWorks, I would like to discuss a project.')} target="_blank" rel="noopener">WhatsApp {CONTACT.phone}</a></li>
            <li><a className="hover:underline" href={`tel:+${CONTACT.whatsapp}`}>Call {CONTACT.phone}</a></li>
            <li><a className="hover:underline" href="https://linkedin.com/in/dheerajkumar-fullstack" target="_blank" rel="noopener">LinkedIn</a></li>
            <li><a className="hover:underline" href="https://github.com/dheerajcoding" target="_blank" rel="noopener">GitHub</a></li>
            <li><a className="hover:underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
          </ul>
        </div>
        {COLS.map(([title, links]) => (
          <div key={title}>
            <h2 className="font-semibold">{title}</h2>
            <ul className="mt-4 space-y-2.5 text-white/80">
              {links.map(([l, h]) => <li key={h}><Link href={h} className="hover:text-white hover:underline">{l}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/15">
        <div className="shell flex flex-wrap gap-x-7 gap-y-2 pb-24 pt-6 text-sm text-white/80 md:pb-7">
          <span>© {new Date().getFullYear()} PerfactWorks</span>
          <Link href="/privacy" className="hover:underline">Privacy</Link>
          <Link href="/terms" className="hover:underline">Terms</Link>
        </div>
      </div>
    </footer>
  )
}
