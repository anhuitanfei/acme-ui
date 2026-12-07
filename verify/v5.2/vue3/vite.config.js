import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { uiKitVueConfig } from '@ui-kit/vue';

export default defineConfig({
  base: './',
  plugins: [vue({ template: { compilerOptions: uiKitVueConfig } })],
  build: { outDir: 'dist', target: 'es2022' },
  preview: { port: 5183, strictPort: true },
});
