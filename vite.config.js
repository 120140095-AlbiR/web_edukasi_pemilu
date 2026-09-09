import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        sejarah: resolve(__dirname, 'sejarah.html'),
        pemilu: resolve(__dirname, 'pemilu.html'),
        pilkada: resolve(__dirname, 'pilkada.html'),
        pelaksanaan: resolve(__dirname, 'pelaksanaan.html'),
        syarat: resolve(__dirname, 'syarat.html'),
        etika: resolve(__dirname, 'etika.html'),
      }
    }
  }
})
