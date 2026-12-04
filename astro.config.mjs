import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://document.okumet.com',
  vite: {
    plugins: [tailwindcss()],
  },
})
