import ServicePage from '@/components/ServicePage'

export default function Page() {
  return (
    <ServicePage
      title="Mobile apps for iPhone and Android"
      intro="One build that runs on both, published to both stores, with the admin panel you need to run it."
      price="Mobile app"
      need="mobile-app"
      work={["Ritual Mitra", "Afterbell"]}
      items={[["One app, both stores", "A single codebase for iPhone and Android, so changes cost less."], ["Bookings and payments", "Time slots, Razorpay or Stripe, and order history."], ["Notifications", "Reminders and updates that bring people back."], ["Admin panel", "Your team manages users, bookings and content from a browser."]]}
    />
  )
}
