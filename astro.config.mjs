import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://mauriciomonta.dev',
  integrations: [sitemap({ filter: (page) => !page.includes('/404'), changefreq: 'monthly', priority: 1, lastmod: new Date() })],
  build: { inlineStylesheets: 'auto' },
});
