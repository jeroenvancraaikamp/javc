import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://javc.nl',
  integrations: [sitemap({ filter: (page) => !page.includes('/admin/') && !page.includes('/stats/') && !page.includes('/cms/') && !page.includes('/it4esm-atlas/add/') })],
  trailingSlash: 'always',
  build: { format: 'directory', assets: 'assets', inlineStylesheets: 'always' },
});
