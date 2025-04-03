import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Optional: Set base path if deploying to a subdirectory (e.g., GitHub Pages)
  // base: '/your-repo-name/',
})
