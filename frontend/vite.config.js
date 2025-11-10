// frontend/vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './', // ← DOIT être ici pour le build
  plugins: [react()], // ← AJOUTE CETTE LIGNE (essentiel !)
  server: {
    host: '0.0.0.0',
    port: 5173,
    hmr: { overlay: false }
  }
})