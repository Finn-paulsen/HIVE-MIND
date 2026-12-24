import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Libraries change rarely, so browsers can keep them cached across app updates.
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (/[\\/]node_modules[\\/](@react-leaflet|react-leaflet|leaflet)/.test(id)) return 'map'
          if (/[\\/]node_modules[\\/](@mui|@emotion)[\\/]/.test(id)) return 'ui'
          return 'vendor'
        },
      },
    },
  },
})
