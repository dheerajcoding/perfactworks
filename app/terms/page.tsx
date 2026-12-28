import type { Metadata } from 'next'
import LegalPage from '@/components/LegalPage'

export const metadata: Metadata = {
  title: 'Terms of Service | PerfactWorks',
  description: 'Terms for using perfactworks.com and for projects with PerfactWorks.',
  alternates: { canonical: '/terms' },
}

// Starter terms. Have them reviewed; the signed proposal or contract for each project always takes priority.
export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="December 2026">
      <h2>Projects</h2>
      <p>Each project runs under a written proposal or contract that sets the scope, timeline, price and payment milestones. Where these terms and a signed contract differ, the contract applies.</p>
      <h2>Prices and estimates on this site</h2>
      <p>The starting price is for a basic website and is a guide only. Your price is the fixed quote we confirm in writing after the discovery call.</p>
      <h2>Payments</h2>
      <p>Work is billed in milestones. An advance is due before work starts, and the balance as set out in the proposal.</p>
      <h2>Ownership</h2>
      <p>Source code and project assets transfer to the client once the final payment is received, unless the contract says otherwise.</p>
      <h2>Confidentiality</h2>
      <p>We keep client information confidential and sign an NDA on request.</p>
      <h2>Website content</h2>
      <p>Text, graphics and code on perfactworks.com belong to PerfactWorks unless stated otherwise. Client names and project details are shown with permission.</p>
      <h2>Contact</h2>
      <p>Questions about these terms: <a className="text-primary-700 underline" href="mailto:worksperfact@gmail.com">worksperfact@gmail.com</a>.</p>
    </LegalPage>
  )
}
