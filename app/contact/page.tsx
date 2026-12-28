import ContactNew from '@/components/sections/ContactNew'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main><ContactNew /></main>
      <Footer />
    </div>
  )
}
