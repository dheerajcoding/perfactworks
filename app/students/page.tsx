import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { waLink } from '@/components/home/content'

const HELP = [
  ['Choosing a topic', 'We help you pick something you can finish, explain and defend.'],
  ['Building it together', 'One-to-one sessions on design, database and code, in MERN, Python or Java.'],
  ['Writing the report', 'Guidance on structure, diagrams and test cases, following your college’s format.'],
  ['Viva practice', 'Mock questions on your own project, until you can answer them comfortably.'],
]
export default function Students() {
  return (
    <div className="bg-white text-slate-800">
      <Header />
      <main>
        <section className="shell pb-20 pt-32"><h1 className="wide max-w-4xl text-[clamp(36px,5vw,62px)] leading-[1.06] text-deep">Mentoring for final-year projects</h1><p className="mt-6 max-w-[56ch] text-xl leading-relaxed text-slate-700">Work one-to-one with a working software engineer, and understand every line of what you submit. Tell us your topic, deadline and budget.</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><a href={waLink('Hi PerfactWorks, I need guidance on my college project.')} target="_blank" rel="noopener" className="btn btn-petrol">Ask on WhatsApp</a><Link href="/contact?service=student-project" className="btn border border-petrol text-petrol hover:bg-mist">Send your topic</Link></div></section>
        <section className="bg-mist py-20"><div className="shell"><h2 className="wide text-[clamp(28px,3.4vw,42px)] text-deep">What we help with</h2><dl className="mt-8 grid gap-x-16 md:grid-cols-2">{HELP.map(([t, d]) => <div key={t} className="border-t border-slate-300 py-6"><dt className="wide text-2xl text-deep">{t}</dt><dd className="mt-2 text-slate-700">{d}</dd></div>)}</dl><p className="mt-6 text-slate-600">Check your college’s rules on outside help before we start.</p></div></section>
      </main>
      <Footer />
    </div>
  )
}
