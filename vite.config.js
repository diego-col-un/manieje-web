import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' para que la build funcione en cualquier carpeta o hosting estático
export default defineConfig({
  base: './',
  plugins: [react()],
})
