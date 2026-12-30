import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3200',
        changeOrigin: true,
        // The server only answers its own page, so the dev page's address is not passed on.
        configure: (proxy) => proxy.on('proxyReq', (request) => request.removeHeader('origin')),
      }
    }
  }
})
