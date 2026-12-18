export default defineNuxtConfig({
  ssr: true, // pre-rendered with `nuxt generate` -> static / JAMstack deploy
  nitro: {
    prerender: { routes: ['/', '/library', '/robots.txt'] },
    compressPublicAssets: true // gzip + brotli for smaller transfers
  },
  components: [{ path: '~/components', pathPrefix: false }],
  css: ['~/assets/css/tokens.css'],
  features: { inlineStyles: true }, // inline critical CSS: no render-blocking stylesheet request
  experimental: { payloadExtraction: true },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Pangasinan Heritage Digital Showcase',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Explore the Hundred Islands, Bolinao Lighthouse and Balungao Hot Spring. Light enough for 3G.' },
        { name: 'theme-color', content: '#e3eeec' }
      ],
      // Inline SVG favicon: avoids the favicon.ico 404 that hurts Best Practices
      link: [{ rel: 'icon', type: 'image/svg+xml', href: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%2314606f'/%3E%3Ccircle cx='22' cy='10' r='4' fill='%23f2b134'/%3E%3C/svg%3E" }]
    }
  },
  compatibilityDate: '2024-09-01'
})
