import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import LeadForm from '@/components/LeadForm'
import Price from '@/components/Price'
import CurrencyToggle from '@/components/CurrencyToggle'
import LeadFlow from '@/components/home/LeadFlow'
import { CONTACT, FAQS, FOUNDER, PRICING, PROCESS, PROMISES, waLink } from '@/components/home/content'
import { LiveProjects, OtherProjects } from '@/components/home/Projects'
import { SAMPLES } from '@/components/samples/list'

export const metadata: Metadata = {
  title: 'PerfactWorks | Websites, CRM, WhatsApp Automation and AI for Business',
  description: 'PerfactWorks builds websites, CRMs, WhatsApp automation, AI voice agents and apps for businesses in India and the US. Fixed written quotes, and you own the code.',
  alternates: { canonical: '/' },
}

const QUOTES = [
  { q: 'PerfactWorks built our CA firm website and automated our client tax filing workflows seamlessly.', n: 'Anil Choudhary', r: 'Chartered Accountant, ARS Financial Enterprises' },
  { q: 'The automated pipelines eliminated manual bottlenecks and gave us real-time visibility across our team’s work.', n: 'Giriraj Saboo', r: 'Founder and Director, SAS Aarthik Samadhan LLP' },
  { q: 'It has helped us connect with donors worldwide and amplify our social mission.', n: 'Jyotsana Bora', r: 'Trustee and Founder, RGcare Foundation' },
]

export default function Home() {
  const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
  return (
    <div className="bg-white text-slate-800">
      <Header tone="petrol" />
      <main>
        <section className="overflow-clip bg-petrol text-white">
          <div className="shell grid grid-cols-1 items-center gap-12 pb-16 pt-8 lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:pb-20 lg:pt-10">
            <div>
              <h1 className="wide text-[clamp(38px,5.1vw,68px)] font-extrabold leading-[1.02] text-balance">Get more customers. Answer every one.</h1>
              <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-white/90 sm:text-xl">We build the website that brings enquiries in, and the CRM, WhatsApp automation and AI calling that turn them into sales.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#contact" className="btn btn-white">Book a free 30-minute call</a>
                <a href={waLink('Hi PerfactWorks, I would like to discuss a project.')} target="_blank" rel="noopener" className="btn btn-line">Chat on WhatsApp</a>
              </div>
              <p className="mt-6 text-white/85">30+ projects delivered for clients in India and the US.</p>
            </div>
            <LeadFlow />
          </div>
        </section>

        <section id="work" className="scroll-mt-6 py-16 sm:py-24">
          <div className="shell">
            <h2 className="wide max-w-3xl text-[clamp(30px,4vw,50px)] font-extrabold leading-[1.06] text-deep">Real businesses use what we build</h2>
            <p className="mt-4 max-w-2xl text-lg text-slate-600">These three are live now. Open them and try them.</p>
            <LiveProjects />
          </div>
        </section>

        <section className="lazy bg-[#e3f1f2] py-16 sm:py-24">
          <div className="shell">
            <OtherProjects />
          </div>
        </section>

        <section id="samples" className="lazy py-16 sm:py-24">
          <div className="shell">
            <h2 className="wide max-w-3xl text-[clamp(30px,4vw,50px)] font-extrabold leading-[1.06] text-deep">What we would build for your business</h2>
            <p className="mt-4 max-w-2xl text-lg text-slate-600">Eight sample websites you can open and use. The businesses are made up, so you can see the style and features before you talk to us.</p>
            <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 sm:overflow-visible sm:px-0 lg:grid-cols-4">
              {SAMPLES.map((s) => (
                <Link key={s.slug} href={`/samples/${s.slug}`} prefetch={false} className="group block w-[82%] flex-none snap-center sm:w-auto">
                  <div className="sample-shot border border-slate-200"><Image src={`/images/sample-${s.slug}.webp`} alt={`Sample ${s.industry} website`} width={800} height={520} sizes="(min-width:1024px) 290px, (min-width:640px) 50vw, 100vw" className="w-full" /></div>
                  <h3 className="mt-4 text-xl font-bold text-deep group-hover:underline">{s.industry}</h3>
                  <p className="mt-1 text-slate-700">{s.does}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="prices" className="lazy scroll-mt-6 bg-[#f3f7f8] py-16 sm:py-24">
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <h2 className="wide text-[clamp(30px,4vw,50px)] font-extrabold leading-[1.06] text-deep">Starting prices</h2>
              <CurrencyToggle className="min-h-[44px] font-semibold text-petrol underline underline-offset-4" />
            </div>
            <i className="grow mt-8 block h-[3px] bg-lead" aria-hidden="true" />
            <ul>
              {PRICING.map((p) => (
                <li key={p.t} className="border-b border-slate-300">
                  <Link href={p.start} className="group grid gap-x-8 gap-y-1 py-5 md:grid-cols-[270px_1fr_110px_170px] md:items-baseline">
                    <span className="text-lg font-bold text-deep group-hover:underline">{p.t}</span>
                    <span className="text-slate-700">{p.d}</span>
                    <span className="text-slate-600">{p.time}</span>
                    <span className="md:text-right"><span className="text-slate-600">from </span><b className="wide text-xl text-deep"><Price inr={p.inr} usd={p.usd} /></b>{p.per && <span className="block text-sm text-slate-600">{p.per}</span>}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-slate-700">Need something else built or automated? If it runs on a computer, <a href="#contact" className="font-semibold text-petrol underline underline-offset-4">ask us</a>.</p>
          </div>
        </section>

        <section className="lazy py-16 sm:py-24">
          <div className="shell grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div>
              {FOUNDER.photo && <Image src={FOUNDER.photo} alt={FOUNDER.name} width={440} height={520} className="mb-7 w-full max-w-[340px] rounded-lg" />}
              <h2 className="wide text-[clamp(28px,3.4vw,42px)] font-extrabold leading-[1.08] text-deep">You talk to the person who builds it</h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-700">I’m {FOUNDER.name}, and I run PerfactWorks. I’m on your first call, I write your quote, and I stay responsible for the work after launch. No account managers in between.</p>
              <p className="mt-5 text-slate-700"><b className="text-deep">{FOUNDER.name}</b><br />{FOUNDER.role}<br /><a href={FOUNDER.github} target="_blank" rel="noopener" className="font-semibold text-petrol underline underline-offset-4">See my code on GitHub</a></p>
            </div>
            <dl className="border-t border-slate-300">
              {PROMISES.map(([t, d]) => <div key={t} className="border-b border-slate-300 py-5"><dt className="text-xl font-bold text-deep">{t}</dt><dd className="mt-1 text-slate-700">{d}</dd></div>)}
            </dl>
          </div>
        </section>

        <section className="lazy bg-petrol py-16 text-white sm:py-24">
          <div className="shell">
            <h2 className="wide text-[clamp(28px,3.4vw,42px)] font-extrabold">What clients say</h2>
            <div className="mt-10 grid gap-10 lg:grid-cols-3">
              {QUOTES.map((x) => <figure key={x.n}><blockquote className="text-xl leading-snug">“{x.q}”</blockquote><figcaption className="mt-5 border-t border-white/30 pt-4"><b>{x.n}</b><br /><span className="text-white/85">{x.r}</span></figcaption></figure>)}
            </div>
          </div>
        </section>

        <section className="lazy py-16 sm:py-24">
          <div className="shell grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="wide text-[clamp(28px,3.4vw,42px)] font-extrabold text-deep">How it works</h2>
              <ol className="mt-7 space-y-6">
                {PROCESS.map((p, i) => <li key={p.t} className="grid grid-cols-[36px_1fr] gap-3"><span className="wide text-2xl font-extrabold text-petrol">{i + 1}</span><div><h3 className="text-lg font-bold text-deep">{p.t}</h3><p className="mt-0.5 text-slate-700">{p.d}</p></div></li>)}
              </ol>
            </div>
            <div>
              <h2 className="wide text-[clamp(28px,3.4vw,42px)] font-extrabold text-deep">Common questions</h2>
              <div className="mt-5 divide-y divide-slate-300">
                {FAQS.map((f) => <details key={f.q} className="py-4"><summary className="cursor-pointer text-lg font-semibold text-deep">{f.q}</summary><p className="mt-2 text-slate-700">{f.a}</p></details>)}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-6 bg-[#e3f1f2] py-16 sm:py-24">
          <div className="shell grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <h2 className="wide text-[clamp(30px,4vw,50px)] font-extrabold leading-[1.06] text-deep">Tell us what you need</h2>
              <p className="mt-4 text-lg text-slate-700">A rough idea is enough. We reply within one working day.</p>
              <ul className="mt-7 space-y-2 text-lg font-semibold text-deep">
                <li><a className="underline underline-offset-4" href={waLink('Hi PerfactWorks, I would like to discuss a project.')} target="_blank" rel="noopener">WhatsApp {CONTACT.phone}</a></li>
                <li><a className="underline underline-offset-4" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              </ul>
            </div>
            <div data-lead-form className="relative overflow-hidden rounded-xl bg-white p-5 sm:p-8"><LeadForm /></div>
          </div>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
    </div>
  )
}
