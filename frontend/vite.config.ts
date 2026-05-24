import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// Tailwindcssを導入
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Tailwindcssを使えるようにする
    tailwindcss(),
  ],
})
