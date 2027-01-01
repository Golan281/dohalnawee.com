import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  // The deploy workflow and netlify.toml publish build/
  build: { outDir: 'build' },
});
