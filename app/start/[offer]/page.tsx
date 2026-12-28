import { Logo } from '@/components/Header'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Price from '@/components/Price'
import LeadForm from '@/components/LeadForm'
import { CONTACT, FAQS, PROCESS, PROOF_NUMBERS, waLink, WEBSITE_FROM } from '@/components/home/content'
import { OFFERS } from '@/components/home/offers'

// Pages for paid ads: one offer, one form, no menu to wander off into, no 3D so they load quickly.
type Props = { params: Promise<{ offer: string }> }

export const dynamicParams = false
export const generateStaticParams = () => OFFERS.map((o) => ({ offer: o.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { offer } = await params
  const o = OFFERS.find((x) => x.slug === offer)
  if (!o) return {}
  return {
    title: `${o.title} | PerfactWorks`,
    description: o.body,
    alternates: { canonical: `/start/${o.slug}` },
    robots: { index: false, follow: true }, // ad pages: keep them from competing with your service pages
    openGraph: { title: o.title, description: o.body, url: `/start/${o.slug}`, images: ['/og-image.jpg'] },
  }
}

export default async function StartPage({ params }: Props) {
  const { offer } = await params
  const o = OFFERS.find((x) => x.slug === offer)
  if (!o) notFound()

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="border-b border-slate-200">
        <div className="container-custom flex h-16 items-center justify-between gap-4">
          <Logo />
          <a href={waLink(`Hi PerfactWorks, I am interested in: ${o.title}.`)} target="_blank" rel="noopener" className="text-sm font-semibold text-primary-800 underline underline-offset-4">WhatsApp us</a>
        </div>
      </header>

      <main>
        <section className="bg-gradient-to-b from-primary-50/70 to-white">
          <div className="container-custom grid items-start gap-9 py-9 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <h1 className="font-display text-[clamp(32px,5vw,54px)] font-semibold leading-[1.06] tracking-tight text-balance">{o.title}</h1>
              <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-slate-600">{o.body}</p>
              <p className="mt-6 text-lg">{o.slug === 'website' ? <><strong className="text-2xl">From <Price {...WEBSITE_FROM} /></strong> <span className="text-slate-600">Live in {o.info.time}. Fixed quote before we start.</span></> : <><strong>Send us your needs and budget.</strong> <span className="text-slate-600">You get a fixed quote within 48 hours of the call. Usually live in {o.info.time}.</span></>}</p>
              <a href="#book" className="mt-6 inline-flex h-12 w-full items-center justify-center rounded bg-primary-700 px-6 font-semibold text-white sm:w-auto lg:hidden">Book my free call</a>
              <ul className="mt-7 space-y-3">
                {o.points.map((p) => (
                  <li key={p} className="flex gap-3 text-slate-800"><span className="font-bold text-primary-700" aria-hidden="true">✓</span>{p}</li>
                ))}
              </ul>
              <dl className="mt-9 grid grid-cols-2 gap-5 border-t border-slate-200 pt-7 sm:grid-cols-4">
                {PROOF_NUMBERS.map((p) => (
                  <div key={p.l} className="flex flex-col-reverse justify-end"><dt className="text-sm leading-snug text-slate-600">{p.l}</dt><dd className="whitespace-nowrap font-display text-xl font-semibold">{p.v}</dd></div>
                ))}
              </dl>
            </div>
            <div id="book" data-lead-form className="relative scroll-mt-6 overflow-hidden rounded border border-slate-200 bg-white p-5 shadow-teal-lg sm:p-8">
              <h2 className="mb-5 font-display text-2xl font-semibold">Book a free 30-minute call</h2>
              <LeadForm need={o.need} />
            </div>
          </div>
        </section>

        <section className="container-custom py-12 sm:py-16">
          <h2 className="font-display text-3xl font-semibold">Work like this we have built</h2>
          <ul className="mt-7 divide-y divide-slate-200 border-y border-slate-200">
            {o.proof.map((p) => (
              <li key={p.t} className="grid gap-1 py-5 sm:grid-cols-[240px_1fr_auto] sm:gap-6">
                <span className="font-semibold">{p.t}</span>
                <span className="text-slate-600">{p.d}</span>
                {p.u ? <a href={p.u} target="_blank" rel="noopener" className="font-semibold text-primary-800 underline underline-offset-4">See it live</a> : <span className="text-slate-500">{p.st}</span>}
              </li>
            ))}
          </ul>
        </section>

        <section className="container-custom grid gap-12 pb-16 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-display text-3xl font-semibold">How it works</h2>
            <ol className="mt-6 space-y-5">
              {PROCESS.map((p, i) => (
                <li key={p.t} className="flex gap-4">
                  <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-primary-100 text-sm font-bold text-primary-800">{i + 1}</span>
                  <div><h3 className="font-semibold">{p.t}</h3><p className="text-slate-600">{p.d}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold">Common questions</h2>
            <div className="mt-4 divide-y divide-slate-200">
              {FAQS.slice(1).map((q) => (
                <details key={q.q} className="py-4">
                  <summary className="cursor-pointer font-semibold">{q.q}</summary>
                  <p className="mt-2 text-slate-600">{q.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-primary-900 text-white">
          <div className="container-custom flex flex-col items-start justify-between gap-6 py-12 sm:flex-row sm:items-center">
            <p className="font-display text-2xl font-semibold">Get a fixed quote within 48 hours of your call.</p>
            <a href="#book" className="inline-flex h-12 flex-none items-center rounded bg-white px-6 font-semibold text-primary-900">Book my free call</a>
          </div>
        </section>
      </main>

      <footer className="container-custom flex flex-wrap gap-x-6 gap-y-2 py-7 text-sm text-slate-600">
        <span>© {new Date().getFullYear()} PerfactWorks</span>
        <a href={`tel:+${CONTACT.whatsapp}`}>{CONTACT.phone}</a>
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
      </footer>
    </div>
  )
}
