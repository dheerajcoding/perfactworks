import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { LiveProjects, OtherProjects } from '@/components/home/Projects'

export default function CaseStudiesPage() {
  return (
    <div className="bg-white text-slate-800">
      <Header />
      <main>
        <section className="shell pb-20 pt-32">
          <h1 className="wide max-w-4xl text-[clamp(34px,5vw,62px)] font-extrabold leading-[1.03] text-deep">Our work</h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-600">Start with these three. They are live, so you can judge them yourself.</p>
          <LiveProjects />
        </section>
        <section className="bg-[#e3f1f2] py-20"><div className="shell"><OtherProjects /></div></section>
        <section className="bg-petrol py-16 text-white">
          <div className="shell flex flex-wrap items-center justify-between gap-6">
            <p className="wide max-w-2xl text-3xl font-extrabold leading-tight">Tell us what you need, and get a fixed quote within 48 hours of your call.</p>
            <Link href="/contact" className="btn btn-white">Book a free call</Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
