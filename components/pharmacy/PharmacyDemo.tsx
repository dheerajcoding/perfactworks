'use client'
import { useState } from 'react'
import { QR } from './qr'

// Sample shop. Names, batches and prices are made up.
type Item = { n: string; pack: string; batch: string; exp: string; soon?: boolean; mrp: number; qty: number; min: number }
const START: Item[] = [
  { n: 'Paracetamol 500 mg', pack: 'Strip of 15', batch: 'PC2614', exp: '08/2028', mrp: 21, qty: 142, min: 40 },
  { n: 'Cetirizine 10 mg', pack: 'Strip of 10', batch: 'CT1180', exp: '02/2027', soon: true, mrp: 18, qty: 36, min: 20 },
  { n: 'ORS sachet', pack: '21 g', batch: 'OR0925', exp: '11/2028', mrp: 24, qty: 88, min: 30 },
  { n: 'Pantoprazole 40 mg', pack: 'Strip of 15', batch: 'PN7731', exp: '05/2028', mrp: 98, qty: 12, min: 15 },
  { n: 'Vitamin C 500 mg', pack: 'Strip of 15', batch: 'VC3302', exp: '09/2027', mrp: 42, qty: 57, min: 20 },
  { n: 'Digital thermometer', pack: 'One piece', batch: 'TH0457', exp: 'None', mrp: 210, qty: 9, min: 5 },
]
const rs = (n: number) => '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })
const TABS = [['stock', 'Stock'], ['bill', 'Billing'], ['site', 'Your website']] as const
type Tab = (typeof TABS)[number][0]

/** One bill, three places: saving a bill lowers the stock and updates the public website. */
export default function PharmacyDemo({ start = 'stock' }: { start?: Tab }) {
  const [tab, setTab] = useState<Tab>(start)
  const [items, setItems] = useState(START)
  const [cart, setCart] = useState<Record<string, number>>({ 'Paracetamol 500 mg': 2, 'ORS sachet': 4 })
  const [no, setNo] = useState(1048)
  const [saved, setSaved] = useState(false)
  const lines = items.filter((i) => cart[i.n])
  const total = lines.reduce((s, i) => s + i.mrp * cart[i.n], 0)
  const tax = total - total / 1.05
  const add = (n: string, d: number) => {
    setSaved(false)
    setCart((c) => {
      const max = items.find((i) => i.n === n)!.qty, q = Math.max(0, Math.min(max, (c[n] || 0) + d)), next = { ...c, [n]: q }
      if (!q) delete next[n]
      return next
    })
  }
  const save = () => {
    setItems((x) => x.map((i) => ({ ...i, qty: i.qty - (cart[i.n] || 0) })))
    setCart({}); setNo(no + 1); setSaved(true)
  }
  const status = (i: Item) => i.qty === 0 ? ['Out of stock', 'text-[#a3261b]'] : i.qty < i.min ? ['Reorder', 'text-[#a3261b]'] : i.soon ? ['Expiring soon', 'text-[#8a5a00]'] : ['OK', 'text-[#1c6b45]']
  const cell = 'px-4 py-3 text-left align-top'
  return (
    <div className="overflow-hidden rounded bg-white text-petrol">
      <div role="tablist" aria-label="Demo screens" className="flex border-b border-slate-300 bg-mist">
        {TABS.map(([k, l]) => (
          <button key={k} type="button" role="tab" id={`pd-t-${k}`} aria-controls={`pd-${k}`} aria-selected={tab === k} onClick={() => setTab(k)}
            className={`min-h-[52px] flex-1 border-b-[3px] px-3 text-[15px] font-semibold ${tab === k ? 'border-gold bg-white' : 'border-transparent text-slate-600 hover:text-petrol'}`}>{l}</button>
        ))}
      </div>
      <div className="min-h-[430px]">
        {tab === 'stock' && (
          <div id="pd-stock" role="tabpanel" aria-labelledby="pd-t-stock">
            <table className="w-full text-[15px]">
              <thead className="text-sm text-slate-600"><tr><th className={`${cell} font-medium`}>Item</th><th className={`${cell} hidden font-medium sm:table-cell`}>Batch</th><th className={`${cell} hidden font-medium sm:table-cell`}>Expiry</th><th className={`${cell} text-right font-medium`}>In stock</th><th className={`${cell} font-medium`}>Action</th></tr></thead>
              <tbody>{items.map((i) => { const [t, c] = status(i); return (
                <tr key={i.n} className="border-t border-slate-200"><td className={cell}><b className="font-semibold">{i.n}</b><span className="block text-sm text-slate-600">{i.pack}<span className="sm:hidden">, exp. {i.exp}</span></span></td><td className={`${cell} hidden sm:table-cell`}>{i.batch}</td><td className={`${cell} hidden sm:table-cell`}>{i.exp}</td><td className={`${cell} text-right font-semibold tabular-nums`}>{i.qty}</td><td className={`${cell} font-semibold ${c}`}>{t}</td></tr>
              ) })}</tbody>
            </table>
          </div>
        )}
        {tab === 'bill' && (
          <div id="pd-bill" role="tabpanel" aria-labelledby="pd-t-bill" className="p-5">
            <p className="text-sm text-slate-600">Tap to add</p>
            <div className="mt-2 flex flex-wrap gap-2">{items.map((i) => <button key={i.n} type="button" disabled={!i.qty} onClick={() => add(i.n, 1)} className="min-h-[40px] rounded border border-slate-300 px-3 text-sm font-medium hover:border-petrol disabled:opacity-40">{i.n}</button>)}</div>
            <div className="mt-5 flex items-baseline justify-between border-b-2 border-petrol pb-2"><b className="wide text-2xl">Tax invoice</b><span className="text-sm text-slate-600">No. {no}, sample</span></div>
            {lines.length === 0 ? (
              <div className="py-8" role="status">{saved ? <><p className="text-lg font-semibold">Bill {no - 1} saved. Stock and website updated.</p><div className="mt-4 flex flex-wrap gap-3"><button type="button" onClick={() => setTab('stock')} className="btn btn-petrol">See the stock</button><button type="button" onClick={() => setTab('site')} className="btn border border-petrol">See the website</button></div></> : <p className="text-slate-600">Add an item to start a bill.</p>}</div>
            ) : (
              <>
                <ul>{lines.map((i) => <li key={i.n} className="flex items-center gap-3 border-b border-slate-200 py-2"><span className="min-w-0 flex-1"><b className="font-semibold">{i.n}</b><span className="block text-sm text-slate-600">Batch {i.batch}, exp. {i.exp}</span></span><button type="button" aria-label={`Remove one ${i.n}`} onClick={() => add(i.n, -1)} className="h-10 w-10 rounded border border-slate-300 text-lg">−</button><span className="w-6 text-center font-semibold tabular-nums">{cart[i.n]}</span><button type="button" aria-label={`Add one ${i.n}`} onClick={() => add(i.n, 1)} className="h-10 w-10 rounded border border-slate-300 text-lg">+</button><span className="w-16 text-right font-semibold tabular-nums">{rs(i.mrp * cart[i.n])}</span></li>)}</ul>
                <div className="mt-3 flex justify-between text-sm text-slate-600"><span>GST included (5% in this sample)</span><span className="tabular-nums">{rs(Math.round(tax * 100) / 100)}</span></div>
                <div className="mt-1 flex justify-between text-xl font-bold"><span>Total</span><span className="tabular-nums">{rs(total)}</span></div>
                <button type="button" onClick={save} className="btn btn-petrol mt-4 w-full">Save bill</button>
              </>
            )}
          </div>
        )}
        {tab === 'site' && (
          <div id="pd-site" role="tabpanel" aria-labelledby="pd-t-site" className="p-5 sm:p-6">
            <div className="flex items-start justify-between gap-5"><div><p className="wide text-[28px] leading-tight">Arogya Chemist</p><p className="mt-1 text-[15px] text-slate-700">Shop 4, Sample Market, Lucknow</p></div>
              <svg viewBox={`-2 -2 ${QR.size + 4} ${QR.size + 4}`} className="h-[84px] w-[84px] flex-none" role="img" aria-label="Counter QR code that opens the sample chemist website"><path d={QR.d} fill="#075f68" /></svg></div>
            <dl className="mt-4 grid gap-x-8 border-t border-slate-300 text-[15px] sm:grid-cols-2">{[['Drug licence no.', 'SAMPLE-20B-0000'], ['Licence holder', 'A. Verma'], ['Pharmacist', 'N. Siddiqui'], ['Registration no.', 'SAMPLE-00000']].map(([a, b]) => <div key={a} className="flex justify-between gap-4 border-b border-slate-200 py-2.5"><dt className="text-slate-600">{a}</dt><dd className="font-semibold">{b}</dd></div>)}</dl>
            <div className="mt-5 flex items-baseline justify-between"><b className="font-semibold">Medicine stock</b><span className="text-sm text-slate-600">{saved ? 'Updated just now' : 'Updated this week'}</span></div>
            <ul className="mt-2 grid gap-x-8 text-[15px] sm:grid-cols-2">{items.map((i) => <li key={i.n} className="flex justify-between border-b border-slate-200 py-2"><span>{i.n}</span><span className="tabular-nums">{i.qty || 'Out'}</span></li>)}</ul>
          </div>
        )}
      </div>
    </div>
  )
}
