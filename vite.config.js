import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Faqet e webfaqes. Për një faqe të re: shto skedarin .html këtu.
export const pages = {
  index: resolve(import.meta.dirname, 'index.html'),
  about: resolve(import.meta.dirname, 'about.html'),
};

export default defineConfig(({ mode }) => {
  // `npm run build:offline` ndërton secilën faqe si një skedar HTML të vetëm,
  // që hapet me dopio-klik pa server (shih scripts/build-offline.mjs).
  if (mode === 'offline') {
    const page = process.env.PAGE;
    return {
      base: './',
      plugins: [react(), viteSingleFile()],
      build: {
        outDir: 'offline',
        emptyOutDir: false,
        rollupOptions: { input: pages[page] },
      },
    };
  }

  // Build-i normal për publikim në internet (dosja dist/).
  return {
    base: './',
    plugins: [react()],
    build: {
      rollupOptions: { input: pages },
    },
  };
});
