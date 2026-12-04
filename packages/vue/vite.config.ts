import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      formats: ['es'],
      fileName: () => 'index.js',
    },
    emptyOutDir: true,
    sourcemap: true,
    target: 'es2022',
    rollupOptions: {
      external: (id) => id === 'vue' || id.startsWith('vue/') || id === '@ui-kit/core' || id.startsWith('@ui-kit/core/'),
    },
  },
});
