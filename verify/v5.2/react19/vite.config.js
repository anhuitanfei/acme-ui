import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  esbuild: { jsx: 'automatic' },
  build: { outDir: 'dist', target: 'es2022', rollupOptions: { input: { main: 'index.html', subpath: 'subpath.html' } } },
  preview: { port: 5182, strictPort: true },
});
