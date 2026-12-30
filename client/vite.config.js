import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const DEV_PAGE = /^http:\/\/(localhost|127\.0\.0\.1):5173$/

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': {
        target: 'http://localhost:3200',
        changeOrigin: true,
        // The server only answers its own page, so the dev page's address is not passed on. Any other
        // site's address is, and the server refuses it.
        configure: (proxy) => proxy.on('proxyReq', (proxied, request) => {
          if (DEV_PAGE.test(request.headers.origin)) proxied.removeHeader('origin')
        }),
      }
    }
  }
})
