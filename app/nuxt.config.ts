import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  app: { head: {
    title: 'Incomeizi',
    meta: [
      { name: 'theme-color', content: '#102b29' },
      { name: 'apple-mobile-web-app-capable', content: 'yes' },
      { name: 'apple-mobile-web-app-status-bar-style', content: 'default' },
      { name: 'apple-mobile-web-app-title', content: 'Incomeizi' },
    ],
    link: [
      { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/icons/pwa/icon-16.png' },
      { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/icons/pwa/icon-32.png' },
      { rel: 'apple-touch-icon', sizes: '180x180', href: '/icons/pwa/icon-180.png' },
    ],
  } },
  compatibilityDate: '2024-04-03',
  srcDir: '.',
  dir: { app: 'app' },
  css: ['@fontsource-variable/inter', '~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  devtools: { enabled: true },
  modules: [
    '@vite-pwa/nuxt',
    '@nuxt/icon',
    '@pinia/nuxt',
    '@nuxtjs/color-mode',
    ['@vee-validate/nuxt', {
      autoImports: true,
      componentNames: {
        Form: 'VeeForm',
        Field: 'VeeField',
        FieldArray: 'VeeFieldArray',
        ErrorMessage: 'VeeErrorMessage',
      },
    }]
  ],
  icon: { clientBundle: { scan: true } },
  nitro: { prerender: { routes: ['/'] } },
  pwa: {
    registerType: 'prompt',
    manifest: {
      name: 'Incomeizi',
      short_name: 'Incomeizi',
      description: 'Gerencie suas despesas, receitas e lembretes.',
      lang: 'pt-BR',
      start_url: '/',
      scope: '/',
      display: 'standalone',
      background_color: '#102b29',
      theme_color: '#102b29',
      icons: [
        { src: '/icons/pwa/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
        { src: '/icons/pwa/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
        { src: '/icons/pwa/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    generateSW: {
      navigateFallback: '/',
      globPatterns: ['**/*.{js,css,html,png,svg,ico,woff2}'],
    },
  },
  server: {
    host: '0', // predefinida como: localhost
    port: 8000 // predefinida como: 3000
  },
  ssr: false
})
