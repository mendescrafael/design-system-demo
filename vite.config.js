import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // O plugin do Tailwind já otimiza o CSS em produção.
    // Evita a segunda minificação do Vite 8 que sinaliza at-rules do Tailwind.
    cssMinify: false,
  },
})
