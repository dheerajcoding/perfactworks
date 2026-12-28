import ServicePage from '@/components/ServicePage'

export default function Page() {
  return (
    <ServicePage
      title="Your software product, from idea to first customers"
      intro="We build the smallest version people will pay for, launch it, and improve it from what they do."
      price="Web app or customer portal"
      need="web-app"
      work={["Debtify", "Call Transcript Analyzer"]}
      items={[["A clear first version", "We agree what is in and what waits, in writing."], ["Accounts and billing", "Sign-up, teams, plans and subscription payments."], ["AI where it helps", "Summaries, scoring, translation or voice, when it saves your users time."], ["Room to grow", "Hosting, backups and code another developer can pick up."]]}
    />
  )
}
