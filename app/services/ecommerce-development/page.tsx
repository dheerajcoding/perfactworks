import type { Metadata } from 'next'
import ServicePage from '@/components/ServicePage'

export const metadata: Metadata = { title: 'E-commerce development | PerfactWorks', description: 'Products, payments, stock, delivery and invoices in one place, built for shoppers on their phones.', alternates: { canonical: '/services/ecommerce-development' } }

export default function Page() {
  return (
    <ServicePage
      title="An online store that runs itself between orders"
      intro="Products, payments, stock, delivery and invoices in one place, built for shoppers on their phones."
      price="Web app or customer portal"
      need="ecommerce"
      work={["Pujari Baba", "Ritual Mitra"]}
      items={[["Quick checkout", "UPI, cards and wallets through Razorpay, or Stripe for overseas buyers."], ["Stock that stays correct", "Counts go down as orders come in."], ["Orders on WhatsApp", "Customers and staff get updates without extra work."], ["Room for more", "Offers, reviews, more sellers or a mobile app later."]]}
    />
  )
}
