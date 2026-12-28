import type { Metadata } from 'next'
import ServicePage from '@/components/ServicePage'

export const metadata: Metadata = { title: 'AI automation and chatbots | PerfactWorks', description: 'Chatbots for your website and WhatsApp, voice agents that phone new leads, and automations that remove the copying and pasting.', alternates: { canonical: '/services/ai-automation' } }

export default function Page() {
  return (
    <ServicePage
      title="AI that answers, calls and follows up"
      intro="Chatbots for your website and WhatsApp, voice agents that phone new leads, and automations that remove the copying and pasting."
      price="AI voice agent"
      need="ai-voice"
      work={["Call Transcript Analyzer", "AI Voice Agent"]}
      items={[["Website and WhatsApp chatbots", "Answer common questions and pass the rest to a person."], ["AI voice calls", "Follow up with new leads and save the outcome of each call."], ["Connected tools", "Forms, ads, CRM and sheets kept in step automatically."], ["You stay in control", "See every conversation and take over at any point."]]}
    />
  )
}
