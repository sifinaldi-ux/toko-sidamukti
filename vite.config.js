import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(), 
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Toko Sidamukti PWA',
        short_name: 'Sidamukti',
        description: 'Aplikasi Katalog Pertanian Terpercaya',
        theme_color: '#122c22',
        icons: [
          {
            src: 'https://cdn-icons-png.flaticon.com/512/188/188333.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
  optimizeDeps: {
    force: true, // Memaksa Vite membersihkan cache lama yang error
  },
  server: {
    port: 3000,
    proxy: {
      // Forward all /api/* requests to the Express backend
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
})
