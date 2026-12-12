import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const rawBase = process.env.VITE_BASE_PATH || '/'
const base = `${rawBase.replace(/\/+$/, '')}/`

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': 'http://localhost:5144',
    },
  },
})
