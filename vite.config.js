import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // vendor-drei (942 kB) is already lazy-loaded; warning is unavoidable for Drei
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // rolldown (Vite 8) requires manualChunks to be a function
        manualChunks(id) {
          // Three.js core — largest single package (~600 kB)
          if (id.includes('node_modules/three/')) {
            return 'vendor-three'
          }
          // React Three Fiber renderer
          if (id.includes('@react-three/fiber')) {
            return 'vendor-r3f-core'
          }
          // Drei helpers (fonts, loaders, controls, etc.)
          if (id.includes('@react-three/drei')) {
            return 'vendor-drei'
          }
          // React Spring 3D
          if (id.includes('@react-spring/three') || id.includes('@react-spring/')) {
            return 'vendor-spring'
          }
          if (id.includes('node_modules/gsap/')) {
            return 'vendor-gsap'
          }
          if (id.includes('node_modules/framer-motion/')) {
            return 'vendor-framer'
          }
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/')
          ) {
            return 'vendor-react'
          }
          if (
            id.includes('node_modules/lenis/') ||
            id.includes('@studio-freight/lenis') ||
            id.includes('node_modules/lucide-react/')
          ) {
            return 'vendor-misc'
          }
        },
      },
    },
  },
})
