export const SAMPLES = [
  { slug: 'pharmacy', industry: 'Pharmacies and chemists', name: 'Arogya Chemist', does: 'Shows licence, pharmacist and medicine stock, and takes orders.', extra: 'WhatsApp refill reminders each month, and low-stock and expiry alerts for the shop.', need: 'website' },
  { slug: 'medicine-wholesale', industry: 'Medicine wholesalers', name: 'Setu Pharma Supply', does: 'Chemists order by the box and see their scheme applied.', extra: 'Orders flow into billing, with batch and expiry tracking and payment reminders.', need: 'website' },
  { slug: 'clinic', industry: 'Clinics and doctors', name: 'Chandni Dental', does: 'Patients pick a treatment and book a time slot themselves.', extra: 'WhatsApp reminders the day before, and a list of today’s patients for the front desk.', need: 'website' },
  { slug: 'real-estate', industry: 'Real estate', name: 'Neem Court', does: 'Buyers work out their EMI, then ask for a site visit.', extra: 'Every enquiry goes to your sales team’s CRM, tagged with budget and flat size.', need: 'website' },
  { slug: 'coaching', industry: 'Coaching and schools', name: 'Medha Classes', does: 'Parents find the right batch, timing and fee in seconds.', extra: 'Online admission, fee reminders on WhatsApp and attendance messages to parents.', need: 'website' },
  { slug: 'restaurant', industry: 'Restaurants and cafes', name: 'Tandoor Gali', does: 'Guests order from the menu, with no commission to apps.', extra: 'Orders print in the kitchen, and regulars get offers on WhatsApp.', need: 'website' },
  { slug: 'jewellery', industry: 'Jewellery and retail', name: 'Ratnika Jewels', does: 'Shoppers see how the price is made up before they visit.', extra: 'The day’s gold rate updates across the whole site from one place.', need: 'website' },
  { slug: 'home-services', industry: 'Home services in the US', name: 'Hometown Roof Co.', does: 'Homeowners get a rough estimate and book an inspection.', extra: 'Missed calls get a text back, and an AI agent calls new leads.', need: 'website' },
] as const
export type SampleSlug = (typeof SAMPLES)[number]['slug']
