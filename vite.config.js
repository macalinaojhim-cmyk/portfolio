
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Hosted at the domain root (Vercel or any other root host). The GitHub
  // Pages workflow builds inside GitHub Actions and still serves the app
  // under the /portfolio/ repo sub-path.
  base: process.env.GITHUB_ACTIONS ? '/portfolio/' : '/',
  server: {
    host: true,
    allowedHosts: true,
  },
})
