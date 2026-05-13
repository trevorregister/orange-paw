// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// TODO: Replace with your actual domain once deployed
export default defineConfig({
  site: 'https://orangepaw.dev',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap()],
});
