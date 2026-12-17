import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.js'),
      name: 'DimasMCE',
      formats: ['iife', 'es'],
      fileName: (format) => (format === 'iife' ? 'dimasmce.min.js' : 'dimasmce.es.js'),
    },
    cssCodeSplit: false,
    minify: 'esbuild',
    sourcemap: false,
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return 'dimasmce.min.css';
          }
          return '[name][extname]';
        },
      },
    },
  },
});
