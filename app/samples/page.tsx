import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { SAMPLES } from '@/components/samples/list'

export const metadata: Metadata = {
  title: 'Sample Websites by Industry | PerfactWorks',
  description: 'Working sample websites for clinics, chemists, medicine wholesalers, real estate, coaching, restaurants, jewellers and US home services. Open one and try it.',
  alternates: { canonical: '/samples' },
}
export default function Samples() {
  return (
    <div className="bg-white text-slate-800">
      <Header />
      <main className="shell pb-24 pt-32">
        <h1 className="wide max-w-4xl text-[clamp(34px,5vw,62px)] font-extrabold leading-[1.03] text-deep">Sample websites you can try</h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-600">We made these to show our style and what a site can do. The businesses are made up. For client work, see <Link href="/#work" className="font-semibold text-petrol underline underline-offset-4">real projects</Link>.</p>
        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {SAMPLES.map((s, i) => (
            <Link key={s.slug} href={`/samples/${s.slug}`} className="group block">
              <Image src={`/images/sample-${s.slug}.webp`} alt={`Sample ${s.industry} website`} width={800} height={520} priority={i < 2} sizes="(min-width:768px) 590px, 100vw" className="stand w-full rounded-lg border border-slate-200" />
              <h2 className="mt-5 text-2xl font-bold text-deep group-hover:underline">{s.industry}</h2>
              <p className="mt-1 text-slate-700">{s.does} {s.extra}</p>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
