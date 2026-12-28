// Interface illustrations for the portfolio. Drawn in code with sample data: swap in real screenshots when clients agree.
const Dot = ({ c }: { c: string }) => <i className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: c }} />
const Bar = ({ url, children, className = '' }: { url: string; children: React.ReactNode; className?: string }) => (
  <div className={`mk-win ${className}`}><div className="mk-bar"><Dot c="#0fb3ab" /><Dot c="#2fd3ee" /><Dot c="#6ff0d8" /><span>{url}</span></div>{children}</div>
)
const Phone = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => <div className={`mk-phone ${className}`}><div>{children}</div></div>

export function Hrms() {
  const rows = [['Asha', 'Design', '09:02', 1], ['Rohan', 'Sales', '09:14', 1], ['Meera', 'Support', 'On leave', 0], ['Kabir', 'Finance', '09:27', 1]] as const
  return (
    <>
      <Bar url="Attendance" className="mk-main">
        <div className="grid grid-cols-[74px_1fr] text-[11px] sm:grid-cols-[110px_1fr] sm:text-[13px]">
          <div className="space-y-2 bg-[#06303a] p-3 text-white/75 sm:p-4">{['Today', 'People', 'Leave', 'Payroll', 'Reports'].map((x, i) => <p key={x} className={`rounded-md px-2 py-1.5 ${i ? '' : 'bg-white/15 font-semibold text-white'}`}>{x}</p>)}</div>
          <div className="p-3 sm:p-5">
            <div className="flex items-end justify-between"><b className="text-base sm:text-xl">Today</b><span className="rounded-full bg-[#d5f7f1] px-2.5 py-1 font-semibold text-[#07615d]">Biometric synced</span></div>
            <div className="mt-3 flex h-[70px] items-end gap-1.5 sm:h-[100px]">{[62, 80, 74, 90, 84, 40, 92, 86, 95, 88].map((h, i) => <i key={i} className="mk-grow flex-1 rounded-t" style={{ height: `${h}%`, background: i === 8 ? '#0fb3ab' : '#c3ecf0', animationDelay: `${i * 60}ms` }} />)}</div>
            <div className="mt-3 divide-y divide-slate-200">{rows.map(([n, d, t, ok]) => <p key={n} className="grid grid-cols-3 py-1.5 sm:py-2"><b>{n}</b><span className="text-slate-600">{d}</span><span className={`text-right font-semibold ${ok ? 'text-[#07615d]' : 'text-[#9a5300]'}`}>{t}</span></p>)}</div>
          </div>
        </div>
      </Bar>
      <div className="mk-float right-[3%] top-[6%] w-[150px] sm:w-[190px]"><p className="text-sm text-slate-600">Leave request</p><b className="text-lg">2 days, Meera</b><span className="mt-2 block rounded-lg bg-petrol py-1.5 text-center text-sm font-semibold text-white">Approve</span></div>
    </>
  )
}
export function Pooja() {
  return (
    <>
      <Phone className="mk-p1">
        <div className="bg-[#7a2e0e] px-4 pb-5 pt-7 text-white"><p className="text-xs opacity-90">Book a pandit</p><b className="mt-1 block text-lg leading-tight">Griha Pravesh</b></div>
        <div className="space-y-2.5 p-3.5 text-xs">
          <p className="font-semibold">Choose a day</p>
          <div className="grid grid-cols-4 gap-1.5 text-center">{['12', '13', '14', '15'].map((d, i) => <span key={d} className={`rounded-lg py-2 font-semibold ${i === 2 ? 'bg-[#d9731a] text-white' : 'bg-[#fdf0e2]'}`}>{d}</span>)}</div>
          {['Pandit ji, 2 hours', 'Samagri kit included', 'Hindi or Sanskrit'].map((x) => <p key={x} className="flex items-center gap-2 rounded-lg bg-[#fdf6ee] px-2.5 py-2"><Dot c="#d9731a" />{x}</p>)}
          <span className="block rounded-lg bg-[#7a2e0e] py-2.5 text-center font-semibold text-white">Confirm booking</span>
        </div>
      </Phone>
      <svg viewBox="0 0 200 200" className="mk-diya" aria-hidden="true"><path d="M100 28c20 28 26 42 26 56a26 26 0 0 1-52 0c0-14 6-28 26-56Z" fill="#ffb454" /><path d="M100 56c10 15 13 23 13 30a13 13 0 0 1-26 0c0-7 3-15 13-30Z" fill="#fff3d6" /><path d="M24 116h152c-6 40-38 58-76 58s-70-18-76-58Z" fill="#c4581a" /><path d="M24 116h152c-2 10-6 18-11 25H35c-5-7-9-15-11-25Z" fill="#e0812f" /></svg>
      <div className="mk-float bottom-[8%] left-[4%] w-[180px] sm:w-[220px]"><b>Booking confirmed</b><p className="text-sm text-slate-600">Saturday 14, 9:00 am. Details sent on WhatsApp.</p></div>
    </>
  )
}
export function Passalk() {
  const C = ['#ffb454', '#2fd3ee', '#6ff0d8', '#ff8f8f']
  return (
    <>
      <Phone className="mk-p2">
        <div className="p-4 pt-7 text-xs"><b className="text-lg">People nearby</b><div className="mt-3 grid grid-cols-2 gap-2.5">{['Design', 'Law', 'Startups', 'Music'].map((x, i) => <div key={x} className="rounded-xl bg-[#eef3ff] p-3 text-center"><span className="mx-auto block h-11 w-11 rounded-full" style={{ background: `linear-gradient(140deg,${C[i]},#3f6fff)` }} /><b className="mt-2 block">{x}</b><span className="text-slate-600">{i + 1} km</span></div>)}</div><span className="mt-3 block rounded-xl bg-[#2f55e0] py-2.5 text-center font-semibold text-white">Connect</span></div>
      </Phone>
      <Phone className="mk-p3">
        <div className="flex h-full flex-col p-4 pt-7 text-xs"><b className="text-lg">Messages</b><div className="mt-3 space-y-2.5"><p className="w-[82%] rounded-2xl rounded-bl-sm bg-[#eef3ff] p-2.5">Are you at the design meetup today?</p><p className="ml-auto w-[76%] rounded-2xl rounded-br-sm bg-[#2f55e0] p-2.5 text-white">Yes, front row. Come say hi.</p><p className="w-[60%] rounded-2xl rounded-bl-sm bg-[#eef3ff] p-2.5">On my way</p><p className="mk-typing w-[58px] rounded-2xl bg-[#eef3ff] p-3"><i /><i /><i /></p></div></div>
      </Phone>
    </>
  )
}
export function Cash() {
  return (
    <>
      <Bar url="MyCashBridge" className="mk-main">
        <div className="p-4 text-[12px] sm:p-7 sm:text-sm">
          <b className="block max-w-[14ch] text-xl leading-tight sm:text-3xl">Compare loan offers in one place</b>
          <div className="mt-4 rounded-xl bg-[#e9f9fb] p-3.5"><p className="flex justify-between"><span>Loan amount</span><b>₹5,00,000</b></p><div className="mt-3 h-2 rounded-full bg-white"><i className="mk-slide block h-2 rounded-full bg-[#0b7f86]" /></div></div>
          <div className="mt-3 divide-y divide-slate-200">{['Lender A', 'Lender B', 'Lender C'].map((x, i) => <p key={x} className="flex items-center justify-between py-2.5"><span className="flex items-center gap-2.5"><i className="h-7 w-7 rounded-lg" style={{ background: ['#0fb3ab', '#3f8cff', '#ffb454'][i] }} /><b>{x}</b></span><span className="rounded-lg border border-[#0b7f86] px-3 py-1 font-semibold text-[#07615d]">See terms</span></p>)}</div>
        </div>
      </Bar>
      <div className="mk-float bottom-[7%] right-[3%] w-[170px] sm:w-[210px]"><svg viewBox="0 0 24 24" width="26" aria-hidden="true"><path d="M12 3 5 6v5c0 4.6 3 8.3 7 10 4-1.7 7-5.4 7-10V6l-7-3Z" fill="#0fb3ab" /><path d="m8.7 12 2.3 2.3 4.3-4.6" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" /></svg><b className="mt-1 block">Protected form</b><p className="text-sm text-slate-600">Blocks bots and repeat submissions.</p></div>
    </>
  )
}
export function Care() {
  return (
    <>
      <Bar url="RG Care Foundation" className="mk-main">
        <div className="text-[12px] sm:text-sm">
          <svg viewBox="0 0 520 190" className="block w-full" aria-hidden="true"><path fill="#bfeee2" d="M0 0h520v190H0z" /><circle cx="410" cy="58" r="30" fill="#ffc874" /><path d="M0 140c80-46 160-46 250-12s180 22 270-20v82H0Z" fill="#53c3a0" /><path d="M0 162c100-26 200-14 300 0s160 10 220-6v34H0Z" fill="#1f8f73" />{[120, 168, 216, 264].map((x, i) => <g key={x} fill={['#0b5c66', '#e0812f', '#2f55e0', '#0b5c66'][i]}><circle cx={x} cy={i % 2 ? 104 : 94} r="13" /><path d={`M${x - 19} 158c0-24 7-38 19-38s19 14 19 38Z`} /></g>)}</svg>
          <div className="grid gap-4 p-4 sm:grid-cols-[1fr_1fr] sm:p-6"><b className="text-xl leading-tight sm:text-2xl">Give, or give your time</b><div className="grid grid-cols-3 gap-1.5 text-center font-semibold">{['₹500', '₹1,000', '₹2,500'].map((x, i) => <span key={x} className={`rounded-lg py-2 ${i === 1 ? 'bg-[#1b7a63] text-white' : 'bg-[#e6f7f1]'}`}>{x}</span>)}<span className="col-span-3 rounded-lg bg-[#083743] py-2 text-white">Donate</span></div></div>
        </div>
      </Bar>
      <div className="mk-float left-[3%] top-[8%] w-[150px] sm:w-[190px]"><b>Volunteer form</b><p className="text-sm text-slate-600">Weekends, teaching</p></div>
    </>
  )
}
export function Voice() {
  return (
    <div className="mk-voice">
      <div className="mk-orb" aria-hidden="true"><i /><i /><i /></div>
      <div className="mk-wave" aria-hidden="true">{Array.from({ length: 34 }, (_, i) => <i key={i} style={{ height: `${18 + Math.abs(Math.sin(i * 0.9) * 46 + Math.sin(i * 0.37) * 32)}%`, animationDelay: `${-i * 0.11}s` }} />)}</div>
      <div className="mt-6 space-y-2.5 text-sm sm:text-base"><p className="w-[84%] rounded-2xl rounded-bl-sm bg-white/15 px-4 py-3">Hello, you asked about a site visit. Is this a good time?</p><p className="ml-auto w-[62%] rounded-2xl rounded-br-sm bg-[#6ff0d8] px-4 py-3 text-deep">Yes, Saturday works.</p><p className="w-[78%] rounded-2xl rounded-bl-sm bg-white/15 px-4 py-3">Booked for Saturday. I’ll send the address.</p></div>
    </div>
  )
}
