import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // the site is served from https://vineetsing9019.github.io/react-portfolio/
  base: '/react-portfolio/',
  build: {
    outDir: 'dist',
    minify: true,       // minifies JavaScript
    cssMinify: true,    // minifies CSS
    sourcemap: false
  }
})
