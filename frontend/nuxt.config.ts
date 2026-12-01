import { fileURLToPath } from 'node:url'

export default defineNuxtConfig({
  alias: { '@project-data': fileURLToPath(new URL('../data', import.meta.url)) },
  compatibilityDate: '2025-01-01',
  devtools: { enabled: false },
  typescript: { strict: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    strapiInternalUrl: '',
    legacyNewsApiUrl: '',
    legacyNewsMediaUrl: '',
    legacyNewsSiteUrl: '',
    public: { strapiUrl: '', cmsAdminUrl: 'http://localhost:1337/admin', legacyNewsAdminUrl: '' },
  },

  routeRules: {
    '/index.php/**': { redirect: { to: '/', statusCode: 301 } },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'th' },
      titleTemplate: (t?: string) => (t ? `${t} | IGENCO` : 'บริษัท ไอเจนโก้ จำกัด | Enterprise Software & IT Consulting'),
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap',
        },
      ],
    },
  },
})
