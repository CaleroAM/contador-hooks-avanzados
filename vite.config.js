import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' para que funcione en GitHub Pages
export default defineConfig({
  plugins: [react()],
  base: './',
})
