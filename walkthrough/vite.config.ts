import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Served from GitHub Pages under the project subpath, nested beside the
// static landing page: https://ayushkumarjha-dev.github.io/Wardress/walkthrough/
// The trailing slash matters — every emitted asset URL is prefixed with it.
export default defineConfig({
  base: '/Wardress/walkthrough/',
  plugins: [react(), tailwindcss()],
})
