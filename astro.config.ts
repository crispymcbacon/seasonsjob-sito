// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import vue from '@astrojs/vue';

// https://astro.build/config
export default defineConfig({
  // Canonical production origin — used for sitemap, canonical URLs and OG metadata.
  site: 'https://seasonsjob.it',

  // Fully static output: every page is prerendered to HTML files.
  output: 'static',

  integrations: [
    sitemap(),
    // Vue is available for interactive islands only; nothing is hydrated globally.
    vue(),
  ],

  // Product renamed from Wine to Scorte; keep the old URL working.
  redirects: {
    '/soluzioni/wine': '/soluzioni/scorte',
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
