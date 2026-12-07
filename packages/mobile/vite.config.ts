import { defineConfig } from 'vite';
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const entries = Object.fromEntries(
  readdirSync(resolve(__dirname, 'entries'))
    .filter((file) => file.endsWith('.ts'))
    .map((file) => [file.replace(/\.ts$/, ''), resolve(__dirname, 'entries', file)]),
);

export default defineConfig({
  build: {
    lib: {
      entry: entries,
      formats: ['es'],
      fileName: (_format, entryName) => `${entryName}.js`,
    },
    emptyOutDir: true,
    sourcemap: true,
    target: 'es2022',
    rollupOptions: {
      external: (id) =>
        id === 'lit' ||
        id.startsWith('lit/') ||
        id.startsWith('@lit/') ||
        id === '@ui-kit/tokens' ||
        id.startsWith('@ui-kit/tokens/'),
      output: {
        chunkFileNames: 'chunks/[name]-[hash].js',
      },
    },
  },
});
