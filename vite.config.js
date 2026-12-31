import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
const base = process.env.GITHUB_ACTIONS === 'true' ? '/letters-social/' : '/'

export default defineConfig({
  base,
  plugins: [react()],
})
