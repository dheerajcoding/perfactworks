/** Both currencies are in the HTML; CSS shows the right one, so there is no flicker and no script. */
export default function Price({ inr, usd }: { inr: number; usd: number }) {
  return (
    <>
      <span className="cur-inr whitespace-nowrap">₹{inr.toLocaleString('en-IN')}</span>
      <span className="cur-usd whitespace-nowrap">${usd.toLocaleString('en-US')}</span>
    </>
  )
}
