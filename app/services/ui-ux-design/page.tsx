import type { Metadata } from 'next'
import ServicePage from '@/components/ServicePage'

export const metadata: Metadata = { title: 'UI/UX design | PerfactWorks', description: 'We plan how each screen works, then design it and test it as a clickable prototype before any code is written.', alternates: { canonical: '/services/ui-ux-design' } }

export default function Page() {
  return (
    <ServicePage
      title="Screens people understand the first time"
      intro="We plan how each screen works, then design it and test it as a clickable prototype before any code is written."
      
      need="ui-ux"
      work={["Debtify", "Pujari Baba"]}
      items={[["A map of every screen", "So nothing important is missing when the build starts."], ["A clickable prototype", "Try it on your own phone and show it to customers."], ["A design system", "Colours, type and buttons your next designer can reuse."], ["Ready to build", "Files handed over in the form developers need."]]}
    />
  )
}
