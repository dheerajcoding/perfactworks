import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Price from '@/components/Price'
import { SERVICE_LIST, WEBSITE_FROM } from '@/components/home/content'

const MORE = [['SaaS and MVPs', '/services/saas-mvp-development'], ['SEO', '/services/seo-services'], ['Video and motion design', '/services/graphic-motion-design'], ['Mobile apps', '/services/app-development']]
export default function ServicesPage() {
  return (
    <div className="bg-white text-slate-800">
      <Header />
      <main className="shell pb-24 pt-32">
        <h1 className="wide max-w-4xl text-[clamp(36px,5vw,62px)] leading-[1.06] text-deep">What we build</h1>
        <Link href="/chemists" className="group mt-10 grid gap-4 bg-petrol p-7 text-white sm:p-10 md:grid-cols-[1fr_auto] md:items-center"><span><span className="wide block text-3xl">Chemists and pharma companies</span><span className="mt-2 block max-w-[58ch] text-lg text-white/85">Website, stock by batch and expiry, and GST billing in one system.</span></span><span className="btn btn-white">See the system</span></Link>
        <ul className="mt-12 border-t-2 border-petrol">{SERVICE_LIST.map((p) => <li key={p.t} className="border-b border-slate-300"><Link href={p.href} className="group grid gap-x-8 gap-y-1 py-6 md:grid-cols-[320px_1fr_130px] md:items-baseline"><span className="wide text-2xl text-deep group-hover:underline">{p.t}</span><span className="text-slate-700">{p.d}{p.href === '/services/web-development' && p.t === 'Business website' && <b className="block text-deep">From <Price {...WEBSITE_FROM} /></b>}</span><span className="text-slate-600 md:text-right">{p.time}</span></Link></li>)}</ul>
        <div className="mt-6 flex flex-wrap justify-between gap-4"><p>Also: {MORE.map(([l, h], i) => <span key={h}>{i > 0 && ', '}<Link href={h} className="text-petrol underline underline-offset-4">{l}</Link></span>)}</p></div>
        <div className="mt-14 rounded-3xl bg-mist p-7 sm:p-10"><h2 className="wide text-3xl text-deep">Tell us your needs and budget</h2><p className="mt-2 max-w-[60ch] text-lg text-slate-700">You get a fixed price in writing within 48 hours of the first call.</p><Link href="/contact" className="btn btn-petrol mt-6">Get my quote</Link></div>
      </main>
      <Footer />
    </div>
  )
}
