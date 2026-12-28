import Image from 'next/image'
import Link from 'next/link'
import Header from './Header'
import Footer from './Footer'
import Price from './Price'
import { SERVICE_LIST, PROCESS, PROJECTS, WEBSITE_FROM, waLink } from './home/content'

type Props = { title: string; intro: string; items: [string, string][]; kind?: string; need: string; work?: string[]; note?: string }

/** One layout for every service page. Edit the words in app/services/<name>/page.tsx */
export default function ServicePage({ title, intro, items, kind, need, work = [], note }: Props) {
  const p = SERVICE_LIST.find((x) => x.t === kind)
  const jobs = work.map((w) => PROJECTS.find((x) => x.t === w)!).filter(Boolean)
  return (
    <div className="bg-white text-slate-800">
      <Header />
      <main>
        <section className="shell grid gap-12 pb-20 pt-32 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20">
          <div><h1 className="wide text-[clamp(36px,5vw,62px)] leading-[1.06] text-deep">{title}</h1><p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-slate-700 sm:text-xl">{intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link href={`/contact?service=${need}`} className="btn btn-petrol">Get my quote</Link><a href={waLink(`Hi PerfactWorks, I want to ask about: ${title}.`)} target="_blank" rel="noopener" className="btn border border-petrol text-petrol hover:bg-mist">Ask on WhatsApp</a></div></div>
          <dl className="self-end border-t-2 border-petrol">{need === 'website' && <div className="border-b border-slate-300 py-4"><dt className="text-slate-600">Websites from</dt><dd className="wide text-3xl text-deep"><Price {...WEBSITE_FROM} /></dd></div>}{p && <div className="border-b border-slate-300 py-4"><dt className="text-slate-600">Usual time</dt><dd className="wide text-3xl text-deep">{p.time}</dd></div>}<div className="border-b border-slate-300 py-4"><dt className="text-slate-600">Your quote</dt><dd className="text-lg font-semibold text-deep">Send us your needs and budget. You get a fixed price in writing within 48 hours of the call.</dd></div></dl>
        </section>
        <section className="bg-mist py-20"><div className="shell"><h2 className="wide text-[clamp(28px,3.4vw,42px)] text-deep">What you get</h2><dl className="mt-8 grid gap-x-16 md:grid-cols-2">{items.map(([t, d]) => <div key={t} className="border-t border-slate-300 py-6"><dt className="wide text-2xl text-deep">{t}</dt><dd className="mt-2 max-w-[54ch] text-slate-700">{d}</dd></div>)}</dl>{note && <p className="mt-6 text-slate-600">{note}</p>}</div></section>
        {jobs.length > 0 && <section className="py-20"><div className="shell"><h2 className="wide text-[clamp(28px,3.4vw,42px)] text-deep">Work like this</h2><div className="mt-8 grid gap-10 md:grid-cols-2">{jobs.map((j) => <div key={j.t}>{j.img && <div className="mb-5 h-[230px] overflow-hidden border border-slate-200 sm:h-[300px]"><Image src={j.img} alt={`${j.t} screen`} width={1000} height={601} className="w-full" /></div>}<h3 className="wide text-2xl text-deep">{j.t}</h3><p className="mt-1 text-slate-700">{j.d}</p>{j.u && <a href={j.u} target="_blank" rel="noopener" className="mt-2 inline-block font-semibold text-petrol underline underline-offset-4">Visit {j.u.replace('https://', '')}</a>}</div>)}</div></div></section>}
        <section className="bg-petrol py-20 text-white"><div className="shell"><h2 className="wide text-[clamp(28px,3.4vw,42px)]">How it works</h2><ol className="mt-8 grid gap-8 md:grid-cols-4">{PROCESS.map((s, i) => <li key={s.t} className="border-t border-white/30 pt-5"><span className="wide text-2xl text-gold">{i + 1}</span><h3 className="mt-1 text-lg font-semibold">{s.t}</h3><p className="mt-1 text-white/85">{s.d}</p></li>)}</ol><Link href={`/contact?service=${need}`} className="btn btn-white mt-12">Book a free call</Link></div></section>
      </main>
      <Footer />
    </div>
  )
}
