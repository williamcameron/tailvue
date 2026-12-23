import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  modules: ['../dist/module.mjs'],
  css: ['~/assets/main.css'],
  vite: { plugins: [tailwindcss()] },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
})
