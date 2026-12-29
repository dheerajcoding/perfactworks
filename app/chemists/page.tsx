import Image from 'next/image'
import { PHARMA_SLUGS, SAMPLES } from '@/components/samples/list'
import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import LeadForm from '@/components/LeadForm'
import PharmacyDemo from '@/components/pharmacy/PharmacyDemo'
import { PROJECTS, CONTACT, PROMISES, waLink } from '@/components/home/content'

export const metadata: Metadata = {
  title: 'Medical Store Website, Stock and Billing System | PerfactWorks',
  description: 'Websites, stock management and GST billing for chemists, medical stores, wholesalers and pharma companies. Covers what UP FSDA asks pharmacies to publish.',
  alternates: { canonical: '/chemists' },
}

// Based on press reports of the UP FSDA order of 1 October 2026 (checked 29 Dec 2026). Re-check before changing.
type Mark = 'Yes' | 'Reports differ'
const RULE: [string, Mark, Mark][] = [
  ['Pharmacy name, drug licence number and licence holder', 'Yes', 'Yes'],
  ['Address of the licensed premises', 'Yes', 'Yes'],
  ['Pharmacist’s name, registration number and photo', 'Yes', 'Yes'],
  ['Medicine stock, updated every week', 'Yes', 'Yes'],
  ['Website address and QR code at the billing counter', 'Yes', 'Yes'],
  ['Brand, generic name and maker, with purchase and patient price', 'Reports differ', 'Yes'],
]
const SOURCES = [
  ['Aaj Tak, 5 Oct 2026', 'https://www.aajtak.in/uttar-pradesh/story/uttar-pradesh-fsda-pharmacy-transparency-pricing-website-ntc-dhrj-rpti-2662219-2026-10-05'],
  ['Amar Ujala, 6 Oct 2026', 'https://www.amarujala.com/lucknow/up-from-november-1-the-price-of-medicines-will-be-made-public-in-pharmacies-information-will-be-updated-on-2026-10-06'],
  ['TeamLease RegTech, 12 Oct 2026', 'https://teamleaseregtech.com/updates/article/60280/fsdaup-directs-every-retail-pharmacy-to-run-a-public-website/'],
]
const GET = [
  ['Your website', 'Licence, pharmacist, address and stock list on your own domain, with a QR code to print for the counter.'],
  ['Stock management', 'Every item by batch and expiry. You see what to reorder and what to return before it expires.'],
  ['GST billing', 'Invoices with batch, expiry and tax. Each bill takes the items out of stock by itself.'],
  ['One update, everywhere', 'Stock on the website comes from the same system. Already have billing software? We can load its Excel or CSV list instead.'],
]
const WHO = [
  ['Medical stores', 'Website, counter QR, billing and expiry alerts.'],
  ['Hospital pharmacies', 'All of that, plus the price list with purchase and patient prices.'],
  ['Wholesalers', 'Orders from chemists, schemes, batch tracking and outstanding payments.'],
  ['Pharma companies', 'Product catalogue, distributor orders and stock across locations.'],
]
const FAQ = [
  ['Is a website compulsory for medical stores?', 'In Uttar Pradesh, press reports say yes: the state’s FSDA ordered it from 1 November 2026. It is a state order. We have not found the same rule for the whole of India, so check with your drug inspector if you are elsewhere.'],
  ['Do I have to sell medicines online?', 'No. The order is about showing information. Selling medicines online falls under separate rules.'],
  ['I use Marg, Tally or another billing software. Do I have to change?', 'No. If it can export your stock to Excel or CSV, we can use that file to update your website.'],
  ['Who updates the stock every week?', 'With our billing system it updates by itself. Otherwise your staff upload one file a week, and we show them how.'],
]

const DESIGNS = PHARMA_SLUGS.map((x) => SAMPLES.find((s) => s.slug === x)!)

export default function Chemists() {
  return (
    <div className="bg-white text-slate-800">
      <Header />
      <main>
        <section className="bg-petrol text-white">
          <div className="shell grid grid-cols-1 items-center gap-12 pb-20 pt-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="min-w-0">
              <h1 className="wide text-[clamp(38px,4.7vw,64px)] leading-[1.05]">Your store’s website, stock and billing in one system</h1>
              <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-white/85">For medical stores, hospital pharmacies, wholesalers and pharma companies. Make a bill, and your stock and website update together.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row"><a href="#book" className="btn btn-white">Get a free demo call</a><a href={waLink('Hi PerfactWorks, I have a medical store / pharma business and want a website, stock and billing system.')} target="_blank" rel="noopener" className="btn btn-line">WhatsApp us</a></div>
            </div>
            <div className="min-w-0"><PharmacyDemo start="bill" /><p className="mt-3 text-sm text-white/80">Working demo with sample data. Save a bill, then open the other two tabs.</p></div>
          </div>
        </section>

        <section id="designs" className="scroll-mt-16 py-16 sm:py-24">
          <div className="shell">
            <h2 className="wide max-w-3xl text-[clamp(30px,4.4vw,56px)] leading-[1.04] text-deep">Pick a design. We make it yours.</h2>
            <p className="mt-4 max-w-[60ch] text-lg text-slate-700">Eleven chemist and pharma websites you can open and play with now. The first three are full 3D. We change the name, colours, medicines and language to match your shop. These are design concepts, shown with sample names and details.</p>
            <div className="mt-11 grid gap-x-8 gap-y-14 md:grid-cols-2">
              {DESIGNS.map((s) => (
                <article key={s.slug}>
                  <Link href={`/samples/${s.slug}`} className="group block overflow-hidden rounded-2xl"><Image src={`/images/sample-${s.slug}.webp`} alt={`${s.industry}: sample website design`} width={800} height={520} className="w-full transition-transform duration-500 group-hover:scale-[1.04]" /></Link>
                  <h3 className="wide mt-5 text-2xl text-deep">{s.industry}</h3>
                  <p className="mt-1 text-lg text-slate-700">{s.does}</p>
                  <p className="mt-4 flex flex-wrap gap-3"><Link href={`/samples/${s.slug}`} className="btn btn-petrol">Open the design</Link><a href={waLink(`Hi PerfactWorks, I like your “${s.name}” design (${s.industry}). I want one like it for my business.`)} target="_blank" rel="noopener" className="btn border border-petrol text-petrol hover:bg-mist">I want this</a></p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-mist py-16 sm:py-24">
          <div className="shell">
            <h2 className="wide max-w-3xl text-[clamp(28px,3.8vw,48px)] leading-[1.06] text-deep">Already live for our clients</h2>
            <p className="mt-4 max-w-[60ch] text-lg text-slate-700">These are real businesses. Open their websites and see how they work.</p>
            <div className="mt-9 grid gap-7 md:grid-cols-3">
              {PROJECTS.filter((p) => p.u && p.img).map((p) => (
                <a key={p.t} href={p.u} target="_blank" rel="noopener" className="group block overflow-hidden rounded-2xl bg-white"><Image src={p.img!} alt={`${p.t} website`} width={1000} height={601} className="w-full" /><span className="block p-5"><b className="text-xl text-deep">{p.t}</b><span className="mt-1 block text-slate-700">{p.d}</span><span className="mt-3 block font-semibold text-petrol underline underline-offset-4">Visit {p.u!.replace('https://', '')}</span></span></a>
              ))}
            </div>
          </div>
        </section>

        <section id="rule" className="py-16 sm:py-24">
          <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <h2 className="wide text-[clamp(30px,3.6vw,46px)] leading-[1.1] text-deep">What Uttar Pradesh asks pharmacies to publish</h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-700">The state’s Food Safety and Drug Administration told every retail pharmacy to run a public website from <b>1 November 2026</b>. We build yours to cover each point.</p>
              <p className="mt-5 text-slate-600">This list follows press reports, not the order itself, so confirm details with your drug inspector. It applies to Uttar Pradesh. Read more: {SOURCES.map(([n, u], i) => <span key={u}>{i > 0 && ', '}<a href={u} target="_blank" rel="noopener" className="text-petrol underline underline-offset-4">{n}</a></span>)}.</p>
            </div>
            <table className="w-full self-start text-left">
              <thead><tr className="border-b-2 border-petrol align-bottom"><th className="py-3 pr-4 font-semibold">On the website</th><th className="w-24 py-3 font-semibold sm:w-32">Medical store</th><th className="w-24 py-3 font-semibold sm:w-32">Hospital pharmacy</th></tr></thead>
              <tbody>{RULE.map(([t, a, b]) => <tr key={t} className="border-b border-slate-300"><td className="py-4 pr-4 text-lg text-deep">{t}</td><td className="py-4">{a}</td><td className="py-4">{b}</td></tr>)}</tbody>
            </table>
          </div>
        </section>

        <section className="bg-mist py-16 sm:py-24">
          <div className="shell">
            <h2 className="wide text-[clamp(30px,3.6vw,46px)] text-deep">What we set up for you</h2>
            <dl className="mt-9 grid gap-x-16 md:grid-cols-2">{GET.map(([t, d]) => <div key={t} className="border-t border-slate-300 py-6"><dt className="wide text-2xl text-deep">{t}</dt><dd className="mt-2 max-w-[52ch] text-slate-700">{d}</dd></div>)}</dl>
            <p className="mt-6"><a href="#designs" className="font-semibold text-petrol underline underline-offset-4">See the designs</a></p>
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className="shell">
            <h2 className="wide text-[clamp(30px,3.6vw,46px)] text-deep">Who it is for</h2>
            <ul className="mt-8 border-t border-slate-300">{WHO.map(([t, d]) => <li key={t} className="grid gap-1 border-b border-slate-300 py-5 md:grid-cols-[300px_1fr]"><b className="wide text-2xl text-deep">{t}</b><span className="text-lg text-slate-700">{d}</span></li>)}</ul>
          </div>
        </section>

        <section id="book" className="scroll-mt-4 bg-mist py-16 sm:py-24">
          <div className="shell grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <h2 className="wide text-[clamp(30px,3.6vw,46px)] leading-[1.1] text-deep">See it with your own medicines</h2>
              <p className="mt-4 text-lg text-slate-700">On a free 30-minute call we show you the system, answer questions and tell you the price. You get it in writing.</p>
              <p className="mt-5 text-lg font-semibold text-deep"><a className="underline underline-offset-4" href={waLink('Hi PerfactWorks, I want a demo for my medical store.')} target="_blank" rel="noopener">WhatsApp {CONTACT.phone}</a></p>
              <dl className="mt-8">{PROMISES.map(([t, d]) => <div key={t} className="border-t border-slate-300 py-4"><dt className="font-semibold text-deep">{t}</dt><dd className="text-slate-700">{d}</dd></div>)}</dl>
            </div>
            <div data-lead-form className="relative overflow-hidden rounded bg-white p-5 sm:p-8"><LeadForm need="pharmacy" cta="Get my free demo call" /></div>
          </div>
        </section>

        <section className="py-16 sm:py-20"><div className="shell max-w-[900px]"><h2 className="wide text-[clamp(28px,3.2vw,40px)] text-deep">Questions chemists ask</h2><div className="mt-5 divide-y divide-slate-300 border-y border-slate-300">{FAQ.map(([q, a]) => <details key={q} className="py-5"><summary className="cursor-pointer text-lg font-semibold text-deep">{q}</summary><p className="mt-2 text-slate-700">{a}</p></details>)}</div></div></section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }) }} />
    </div>
  )
}
