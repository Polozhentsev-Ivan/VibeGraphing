import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
  resolve: {
    alias: {
      '@shared': path.resolve(__dirname, '../../packages/shared')
    }
  },
  css: {
    modules: {
      localsConvention: 'camelCase',
      generateScopedName: '[name]__[local]___[hash:base64:5]'
    }
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => {
           if (id.includes('node_modules')) {
             if (id.includes('reactflow')) return 'reactflow';
             if (id.includes('reagraph')) return 'reagraph';
             if (id.includes('three')) return 'three';
             
             if (id.includes('lucide-react') || id.includes('react-resizable-panels')) {
               return 'ui-vendor';
             }
             
             if (id.includes('zustand') || id.includes('immer') || id.includes('axios') || id.includes('@tanstack') || id.includes('zod')) {
               return 'core-vendor';
             }

             if (id.includes('react') || id.includes('react-dom') || id.includes('react-router-dom')) {
               return 'react-vendor';
             }
           }
         }
      }
    },
    chunkSizeWarningLimit: 1000
  }
})
