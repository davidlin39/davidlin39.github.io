import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Deployed at the root of davidlin39.github.io (user/organization Pages site),
// so the base path is '/'.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
