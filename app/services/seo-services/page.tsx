import ServicePage from '@/components/ServicePage'

export default function Page() {
  return (
    <ServicePage
      title="SEO that starts with your website, not promises"
      intro="We fix what stops Google and customers from finding you, then build pages for what people really search. Nobody can guarantee a ranking, so we report what changed each month."
      need="seo"
      items={[["Technical fixes", "Slow pages, broken links, missing titles and mobile problems."], ["Pages people search for", "One useful page for each service and area you want customers from."], ["Google Business Profile", "Correct details, categories and photos for local searches."], ["Monthly report", "Searches, clicks and enquiries, in plain language."]]}
    />
  )
}
