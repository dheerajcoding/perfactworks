import ServicePage from '@/components/ServicePage'

export default function Page() {
  return (
    <ServicePage
      title="Video editing and design for your business"
      intro="Ads, reels, product videos and brand graphics, edited for where they will be watched."
      need="video"
      items={[["Ads and reels", "Short edits with captions, sized for each platform."], ["Product and explainer videos", "Screen recordings, text and motion that show how it works."], ["Brand graphics", "Social posts, banners and presentations that match your website."], ["Source files", "You get the final files and the editable project."]]}
    />
  )
}
