import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  modules: ['@tresjs/nuxt'],
  // No folder prefix in component names: sections/HeroSection.vue -> <HeroSection />.
  components: [{ path: '~/components', pathPrefix: false }],
  tres: { devtools: false },

  css: [
    '@fontsource-variable/jetbrains-mono',
    '@fontsource-variable/caveat',
    '~/assets/css/main.css',
    '~/assets/css/sketch.css',
  ],

  vite: {
    plugins: [tailwindcss()],
    build: {
      cssCodeSplit: true,
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: "Khadija's Living Sketchbook — Khadija El Haddad, Full Stack Web Developer",
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#000000' },
        { name: 'color-scheme', content: 'dark' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
    },
  },

  runtimeConfig: {
    public: {
      // Set NUXT_PUBLIC_SITE_URL in Vercel (or .env) to your real domain.
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://khadija-elhaddad.vercel.app',
    },
  },

  routeRules: {
    '/': { prerender: true },
    '/sitemap.xml': { prerender: true },
    '/robots.txt': { prerender: true },
  },

  typescript: { strict: true },
})
