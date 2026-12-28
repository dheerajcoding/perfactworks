import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { FOUNDER, PROMISES } from '@/components/home/content'

const DO = ['Business websites', 'CRMs and internal tools', 'WhatsApp and Meta automation', 'AI voice agents', 'Web apps with payments', 'Mobile apps', 'HR and attendance systems', 'Hosting and support']

export default function AboutPage() {
  return (
    <div className="bg-white text-slate-800">
      <Header />
      <main>
        <section className="shell grid gap-12 pb-20 pt-32 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <h1 className="wide text-[clamp(34px,5vw,62px)] font-extrabold leading-[1.03] text-deep">A small company where the builder picks up the phone</h1>
            <p className="mt-7 max-w-[60ch] text-lg leading-relaxed text-slate-700">I’m {FOUNDER.name}, a full-stack engineer, and I run PerfactWorks. Most of my work has been the software sales and operations teams use all day: lead CRMs, calling systems, HR and attendance, and the websites that bring customers in.</p>
            <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-slate-700">So when I build your website, I also think about what happens after someone fills in the form. Who sees it, who calls, and how fast.</p>
            <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-slate-700">I’ve delivered more than 30 projects for clients in India and the US.</p>
            <p className="mt-7"><a href={FOUNDER.github} target="_blank" rel="noopener" className="font-semibold text-petrol underline underline-offset-4">See my code on GitHub</a></p>
          </div>
          <div className="self-start rounded-xl bg-[#e3f1f2] p-7">
            <h2 className="wide text-2xl font-bold text-deep">What I build</h2>
            <ul className="mt-4 divide-y divide-deep/15 text-lg">{DO.map((d) => <li key={d} className="py-2.5">{d}</li>)}</ul>
          </div>
        </section>
        <section className="bg-petrol py-20 text-white">
          <div className="shell">
            <h2 className="wide text-[clamp(28px,3.4vw,42px)] font-extrabold">What you can hold us to</h2>
            <dl className="mt-9 grid gap-x-14 gap-y-8 md:grid-cols-2">{PROMISES.map(([t, d]) => <div key={t} className="border-t border-white/30 pt-5"><dt className="text-xl font-bold">{t}</dt><dd className="mt-1 text-white/90">{d}</dd></div>)}</dl>
            <Link href="/contact" className="btn btn-white mt-12">Book a free call</Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
