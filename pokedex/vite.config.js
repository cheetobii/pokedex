import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base = nombre del repositorio en GitHub, para que funcione en GitHub Pages
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/pokedex/',
})
