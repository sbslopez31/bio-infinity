import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://productosbioinfinity.com',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !/\/(cart|checkout)\/$/.test(page) })],
});
