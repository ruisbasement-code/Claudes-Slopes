import { defineConfig } from 'vite';
import { fileURLToPath, URL } from 'node:url';

const r = (p: string) => fileURLToPath(new URL(p, import.meta.url));

// base './' keeps the build working on GitHub Pages under /Claudes-Slopes/ and locally.
export default defineConfig({
  base: './',
  resolve: {
    alias: {
      '@core': r('./src/core'),
      '@world': r('./src/world'),
      '@player': r('./src/player'),
      '@ui': r('./src/ui'),
      '@resort': r('./src/resort'),
    },
  },
  build: { target: 'es2022', chunkSizeWarningLimit: 2000 },
});
