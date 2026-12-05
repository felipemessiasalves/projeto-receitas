import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Configuração do Vite.
// - react(): habilita JSX e o recarregamento rápido (Fast Refresh) dos componentes.
// - tailwindcss(): Tailwind v4 integrado ao Vite, sem tailwind.config.js nem PostCSS.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
