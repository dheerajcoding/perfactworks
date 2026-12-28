import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Price from '@/components/Price'
import CurrencyToggle from '@/components/CurrencyToggle'
import { PRICING } from '@/components/home/content'

const MORE = [['SaaS and MVPs', '/services/saas-mvp-development'], ['SEO', '/services/seo-services'], ['Video and motion design', '/services/graphic-motion-design'], ['Mobile apps', '/services/app-development']]
export default function ServicesPage() {
  return (
    <div className="bg-white text-slate-800">
      <Header />
      <main className="shell pb-24 pt-32">
        <h1 className="wide max-w-4xl text-[clamp(36px,5vw,62px)] leading-[1.06] text-deep">What we build, and what it costs to start</h1>
        <Link href="/chemists" className="group mt-10 grid gap-4 bg-petrol p-7 text-white sm:p-10 md:grid-cols-[1fr_auto] md:items-center"><span><span className="wide block text-3xl">Chemists and pharma companies</span><span className="mt-2 block max-w-[58ch] text-lg text-white/85">Website, stock by batch and expiry, and GST billing in one system.</span></span><span className="btn btn-white">See the system</span></Link>
        <ul className="mt-12 border-t-2 border-petrol">{PRICING.map((p) => <li key={p.t} className="border-b border-slate-300"><Link href={p.href} className="group grid gap-x-8 gap-y-1 py-6 md:grid-cols-[290px_1fr_110px_170px] md:items-baseline"><span className="wide text-2xl text-deep group-hover:underline">{p.t}</span><span className="text-slate-700">{p.d}</span><span className="text-slate-600">{p.time}</span><span className="md:text-right"><span className="text-slate-600">from </span><b className="text-lg text-deep"><Price inr={p.inr} usd={p.usd} /></b>{p.per && <span className="block text-sm text-slate-600">{p.per}</span>}</span></Link></li>)}</ul>
        <div className="mt-6 flex flex-wrap justify-between gap-4"><p>Also: {MORE.map(([l, h], i) => <span key={h}>{i > 0 && ', '}<Link href={h} className="text-petrol underline underline-offset-4">{l}</Link></span>)}</p><CurrencyToggle className="font-semibold text-petrol underline underline-offset-4" /></div>
        <p className="mt-14"><Link href="/contact" className="btn btn-petrol">Book a free call</Link></p>
      </main>
      <Footer />
    </div>
  )
}
