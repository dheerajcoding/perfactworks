/** @type {import('next').NextConfig} */
const nextConfig = {
  // deploy.sh builds into a separate folder so the live site keeps running during a build
  distDir: process.env.NEXT_BUILD_DIR || '.next',
  turbopack: { root: __dirname },
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: { inlineCss: true }, // styles arrive with the page, no extra request before it shows
  images: { unoptimized: true }, // pictures are already small WebP files, so the server never has to resize them on request
  async headers() {
    return [{ source: '/:file(images/.*|rupee.woff2|icon.png|og-image.jpg)', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000' }] }]
  },
}

module.exports = nextConfig
