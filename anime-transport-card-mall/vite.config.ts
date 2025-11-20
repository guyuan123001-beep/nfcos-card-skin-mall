import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173
  },
  resolve: {
    alias: {
      '@components': path.resolve(process.cwd(), 'src/components'),
      '@pages': path.resolve(process.cwd(), 'src/pages'),
      '@store': path.resolve(process.cwd(), 'src/store'),
      '@types': path.resolve(process.cwd(), 'src/types'),
      '@mock': path.resolve(process.cwd(), 'src/mock')
    }
  }
})