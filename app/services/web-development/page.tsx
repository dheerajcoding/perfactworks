import ServicePage from '@/components/ServicePage'

export default function Page() {
  return (
    <ServicePage
      title="Websites and web apps that bring in enquiries"
      intro="From a simple business website to a full customer portal with logins and payments. Designed for your business, quick on every phone, and easy for your staff to update."
      price="Business website"
      need="website"
      work={["Debtify", "ARS Financial Enterprises"]}
      items={[["Design and words", "We write and design each page around what your customers ask before they buy."], ["Enquiries that reach you", "Forms and WhatsApp buttons go to your phone, email or CRM."], ["Payments and logins", "Razorpay or Stripe, customer accounts and dashboards when you need them. Web apps start at a higher price."], ["Found on Google", "Clean page structure, fast loading and local business details set up from the start."]]}
    />
  )
}
