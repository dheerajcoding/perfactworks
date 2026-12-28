'use client'
export default function CurrencyToggle({ className = '' }: { className?: string }) {
  const flip = () => {
    const d = document.documentElement
    const next = d.dataset.cur === 'usd' ? 'inr' : 'usd'
    d.dataset.cur = next
    try { localStorage.setItem('pw_cur', next) } catch { /* private mode */ }
  }
  return (
    <button type="button" onClick={flip} className={className}>
      <span className="cur-inr">Show prices in US dollars</span>
      <span className="cur-usd">Show prices in rupees</span>
    </button>
  )
}
