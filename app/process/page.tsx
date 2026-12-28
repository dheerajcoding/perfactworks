import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { PROCESS, PROMISES } from '@/components/home/content'

export default function ProcessPage() {
  return (
    <div className="bg-white text-slate-800">
      <Header />
      <main className="shell pb-24 pt-32">
        <h1 className="wide max-w-3xl text-[clamp(36px,5vw,62px)] leading-[1.06] text-deep">How a project runs, from first call to launch</h1>
        <ol className="mt-12 border-t-2 border-petrol">{PROCESS.map((p, i) => <li key={p.t} className="grid gap-2 border-b border-slate-300 py-7 md:grid-cols-[70px_320px_1fr]"><span className="wide text-3xl text-gold">{i + 1}</span><b className="wide text-3xl text-deep">{p.t}</b><span className="text-lg text-slate-700">{p.d}</span></li>)}</ol>
        <h2 className="wide mt-20 text-4xl text-deep">What you can hold us to</h2>
        <dl className="mt-6 grid gap-x-14 md:grid-cols-2">{PROMISES.map(([t, d]) => <div key={t} className="border-t border-slate-300 py-5"><dt className="text-xl font-semibold text-deep">{t}</dt><dd className="mt-1 text-slate-700">{d}</dd></div>)}</dl>
        <Link href="/contact" className="btn btn-petrol mt-10">Book a free call</Link>
      </main>
      <Footer />
    </div>
  )
}
