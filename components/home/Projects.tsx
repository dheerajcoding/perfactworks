import Image from 'next/image'
import { PROJECTS } from './content'

const live = PROJECTS.filter((p) => p.u)
const rest = PROJECTS.filter((p) => !p.u)

export function LiveProjects() {
  return (
            <div className="mt-10 grid gap-x-8 gap-y-12 lg:grid-cols-12">
              {live.map((p, i) => (
                <a key={p.t} href={p.u} target="_blank" rel="noopener" className={`group block ${i === 0 ? 'lg:col-span-12 lg:grid lg:grid-cols-[1.65fr_1fr] lg:items-end lg:gap-10' : 'lg:col-span-6'}`}>
                  <Image src={p.img!} alt={`${p.t} website`} width={1000} height={601} sizes={i === 0 ? '(min-width:1024px) 740px, 100vw' : '(min-width:1024px) 590px, 100vw'} className="stand w-full rounded-lg border border-slate-200" />
                  <div className={i === 0 ? 'mt-5 lg:mt-0 lg:pb-2' : 'mt-5'}>
                    <p className="text-slate-600">{p.c === 'US' ? 'Client in the United States' : 'Client in India'}</p>
                    <h3 className={`wide mt-1 font-bold text-deep ${i === 0 ? 'text-3xl' : 'text-2xl'}`}>{p.t}</h3>
                    <p className="mt-2 text-slate-700">{p.d}</p>
                    <span className="mt-3 inline-block font-semibold text-petrol underline underline-offset-4 group-hover:text-deep">Visit {p.u!.replace('https://', '')}</span>
                  </div>
                </a>
              ))}
            </div>
  )
}

export function OtherProjects() {
  return (
    <>
            <div className="grid gap-10 lg:grid-cols-2">
              {rest.filter((p) => p.img).map((p) => (
                <figure key={p.t}>
                  <div className="stand h-[230px] overflow-hidden rounded-lg bg-white sm:h-[290px]"><Image src={p.img!} alt={`${p.t} screen`} width={900} height={500} sizes="(min-width:1024px) 590px, 100vw" className="w-full" /></div>
                  <figcaption className="mt-4"><h3 className="wide text-xl font-bold text-deep">{p.t}</h3><p className="mt-1 text-slate-700">{p.d}</p></figcaption>
                </figure>
              ))}
            </div>
            <h2 className="wide mt-16 text-2xl font-bold text-deep">More systems and sites</h2>
            <ul className="mt-5 border-t border-deep/20">
              {rest.filter((p) => !p.img).map((p) => (
                <li key={p.t} className="grid gap-1 border-b border-deep/20 py-4 md:grid-cols-[260px_1fr_140px] md:gap-6">
                  <span className="font-semibold text-deep">{p.t}</span><span className="text-slate-700">{p.d}</span><span className="text-slate-600 md:text-right">{p.st}</span>
                </li>
              ))}
            </ul>
    </>
  )
}
