// ================================================
// FILE: vite.config.js
// FUNGSI: Konfigurasi Vite bundler
//         '@' alias → src/ (agar import lebih bersih)
// ================================================

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      // '@/components/...' = 'src/components/...'
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
