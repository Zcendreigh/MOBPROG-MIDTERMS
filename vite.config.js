import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT: "base" must match the name of your GitHub repository,
// with a slash before and after. Example: '/mobprog-personal-profile/'
export default defineConfig({
  plugins: [react()],
  base: '/mobprog-personal-profile/',
})
