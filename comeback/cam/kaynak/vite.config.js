import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: { 'process.env.NODE_ENV': '"production"' },
  build: { outDir: '/home/claude/cam-build/dist', emptyOutDir: true, cssCodeSplit: false, minify: true, lib: { entry: 'src/cam.tsx', formats: ['es'], fileName: () => 'cam.js', cssFileName: 'cam' } }
})
