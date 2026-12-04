import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  esbuild: {
    jsx: 'automatic',
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2022',
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          desktop: ['@ui-kit/desktop'],
          mobile: ['@ui-kit/mobile'],
        },
      },
    },
  },
  server: {
    host: '127.0.0.1',
  },
});
