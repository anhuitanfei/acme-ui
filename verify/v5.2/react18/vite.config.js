import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  esbuild: { jsx: 'automatic' },
  build: { outDir: 'dist', target: 'es2022' },
  preview: { port: 5181, strictPort: true },
});
