import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'


export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'framer': ['framer-motion'],
          'react-core': ['react', 'react-dom'],
        }
      }
    },
    // Raise warning limit — framer-motion is legitimately large
    chunkSizeWarningLimit: 600,
  }
})
