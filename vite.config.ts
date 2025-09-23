import { defineConfig } from 'vite'
import tsconfigPaths from 'vite-tsconfig-paths';
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(), 
    tsconfigPaths()
  ],
  base: './',  // Чтобы отсчет велся от точки загрузки страницы (gh.io/workbook), а не от ориджина (gh.io)
  build: {
    outDir: 'docs'
  }
})
