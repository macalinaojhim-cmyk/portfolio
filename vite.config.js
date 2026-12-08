
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves the app under /portfolio/; Vercel serves it at the
  // domain root. Vercel sets VERCEL=1 during the build, so this is zero-config
  // on both platforms.
  base: process.env.VERCEL ? '/' : '/portfolio/',
  server: {
    host: true,
    allowedHosts: true,
  },
})
