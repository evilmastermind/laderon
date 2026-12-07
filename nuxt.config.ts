export default defineNuxtConfig({
  devServer: {
    host: '0.0.0.0', // or a specific IP like '192.168.1.50'
    port: 3006,
  },
  compatibilityDate: '2026-11-01',
  modules: ['@nuxt/ui', '@nuxt/content'],
  css: ['~/assets/css/main.css'],
  devtools: { enabled: false },
  ui: { fonts: false },
  colorMode: { preference: 'dark', fallback: 'dark' },
  content: {
    experimental: { sqliteConnector: 'native' },
    build: { markdown: { highlight: false } },
  },
  icon: { serverBundle: { collections: ['lucide'] } },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Campagna #8975 | Tariaj',
      meta: [
        { name: 'theme-color', content: '#171714' },
        { name: 'robots', content: 'noindex, nofollow' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },
  nitro: { preset: 'node-server', compressPublicAssets: true },
  routeRules: {
    '/images/**': { headers: { 'cache-control': 'public, max-age=604800' } },
  },
})
