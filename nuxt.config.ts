const FONT_HREF = 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap'

export default defineNuxtConfig({

  modules: [
    '@nuxt/eslint',
    '@nuxt/icon',
    '@pinia/nuxt',
    '@vite-pwa/nuxt',
  ],
  ssr: false,

  devtools: { enabled: true },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'NuxGame Test Task',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#474747' },
        {
          name: 'description',
          content: 'Login and manage your personal todo list: filter by status and user, search by title, and keep your favorites — built with Nuxt 3.',
        },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/icon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'preconnect', href: 'https://jsonplaceholder.typicode.com' },
        { rel: 'preload', as: 'style', href: FONT_HREF },
        { rel: 'stylesheet', href: FONT_HREF, media: 'print', onload: 'this.media=\'all\'' },
      ],
      noscript: [
        { innerHTML: `<link rel="stylesheet" href="${FONT_HREF}">` },
      ],
    },
  },

  css: ['~/shared/styles/main.scss'],

  runtimeConfig: {
    public: {
      apiBase: 'https://jsonplaceholder.typicode.com',
    },
  },
  srcDir: 'src/',

  experimental: {
    viteEnvironmentApi: true,
    appManifest: false,
  },
  compatibilityDate: '2025-01-01',

  typescript: {
    strict: true,
    typeCheck: false,
  },

  eslint: {
    config: {
      stylistic: {
        indent: 2,
        quotes: 'single',
        semi: false,
        commaDangle: 'always-multiline',
      },
    },
  },

  icon: {
    mode: 'svg',
    clientBundle: {
      scan: true,
      sizeLimitKb: 256,
    },
  },

  pwa: {
    registerType: 'autoUpdate',
    manifest: {
      name: 'NuxGame Test Task',
      short_name: 'NuxGame',
      description: 'Login + Todo dashboard built with Nuxt 3',
      theme_color: '#474747',
      background_color: '#5e5e5e',
      display: 'standalone',
      start_url: '/',
      icons: [
        { src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' },
      ],
    },
    workbox: {
      navigateFallback: '/',
      globPatterns: ['**/*.{js,css,html,svg,ico,woff2}'],
      runtimeCaching: [
        {
          urlPattern: /^https:\/\/jsonplaceholder\.typicode\.com\/.*/i,
          handler: 'NetworkFirst',
          options: {
            cacheName: 'jsonplaceholder-api',
            expiration: { maxEntries: 50, maxAgeSeconds: 60 * 60 * 24 },
            cacheableResponse: { statuses: [0, 200] },
          },
        },
      ],
    },
    devOptions: {
      enabled: false,
    },
  },
})
