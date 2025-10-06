import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Ajuste o base para o nome do repositório quando publicar em GitHub Pages (Project Pages)
  // Ex.: https://<usuario>.github.io/<repositorio>/
  base: '/repositorio/',
})
