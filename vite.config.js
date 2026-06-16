import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Replace 'un-system-network' below with your actual GitHub repo name
export default defineConfig({
  plugins: [react()],
  base: '/un-system-network/',
})
