import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2022',
    // three.js is its own lazy-loaded chunk and is larger than Vite's default warning size
    chunkSizeWarningLimit: 800,
  },
});
