import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/ekdns_silvia/',
  plugins: [react()],
  server: {
    port: 5173,
  },
})
