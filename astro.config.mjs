import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://mauriciomonta.dev',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});
