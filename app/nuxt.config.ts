import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  app: { head: { title: 'Incomeizi' } },
  compatibilityDate: '2024-04-03',
  srcDir: '.',
  dir: { app: 'app' },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  devtools: { enabled: true },
  modules: [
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
  server: {
    host: '0', // predefinida como: localhost
    port: 8000 // predefinida como: 3000
  },
  ssr: false
})
