import type { Metadata } from 'next'
import LegalPage from '@/components/LegalPage'

export const metadata: Metadata = {
  title: 'Privacy Policy | PerfactWorks',
  description: 'How PerfactWorks collects, uses and protects information shared through perfactworks.com and during client projects.',
  alternates: { canonical: '/privacy' },
}

// Starter policy written for how this site works today. Have it reviewed, and update it
// if you add analytics, cookies, a CRM for website leads or any other data collection.
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <p>This policy explains what information PerfactWorks (&ldquo;we&rdquo;) receives through perfactworks.com and how we use it.</p>
      <h2>What we collect</h2>
      <ul>
        <li><strong>Contact form:</strong> the details you type (such as name, email, phone and project notes) are sent to us by email through EmailJS so we can reply. We include the page you wrote from and the ad or website that brought you here.</li>
        <li><strong>WhatsApp buttons:</strong> these open WhatsApp with a message already filled in. Nothing is stored by this website; you choose whether to send the message.</li>
        <li><strong>Analytics and advertising:</strong> when enabled, Google Analytics, Google Ads and the Meta Pixel use cookies to tell us which pages and ads lead to enquiries. You can block these in your browser or ad settings.</li>
        <li><strong>Email, phone and WhatsApp conversations</strong> you start with us.</li>
      </ul>
      <h2>How we use it</h2>
      <p>Only to answer you, prepare proposals, deliver work you hire us for and send invoices. We do not sell, rent or trade personal data.</p>
      <h2>Client project data</h2>
      <p>Data we handle while building or maintaining your software stays yours. We access it only to do the agreed work, keep access to the people who need it, and sign an NDA on request.</p>
      <h2>Third-party services</h2>
      <p>We use EmailJS (form delivery), WhatsApp (messaging), Google and Meta (analytics and advertising, when enabled) and Google Workspace or similar email providers. Each processes data under its own privacy policy.</p>
      <h2>How long we keep it</h2>
      <p>Enquiries are kept for as long as needed to respond and for our business records. Ask us at any time to delete your enquiry.</p>
      <h2>Your rights and contact</h2>
      <p>To see, correct or delete information you have shared with us, email <a className="text-primary-700 underline" href="mailto:worksperfact@gmail.com">worksperfact@gmail.com</a>.</p>
    </LegalPage>
  )
}
