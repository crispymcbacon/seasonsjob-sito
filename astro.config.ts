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
  // Short Lavoro URLs lead to the audience pages (nginx mirrors these as 301s,
  // together with the old lavoro.seasonsjob.it/site/... pages).
  redirects: {
    '/soluzioni/wine': '/soluzioni/scorte',
    '/lavoro': '/lavoro/dipendenti/',
    '/dipendenti': '/lavoro/dipendenti/',
    '/datori': '/lavoro/datori/',
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
