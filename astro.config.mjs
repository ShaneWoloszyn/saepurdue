import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://saepurdue.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  image: { responsiveStyles: false },
  devToolbar: { enabled: false },
  integrations: [sitemap({ filter: (page) => !/\/(thanks|members|404)\/$/.test(page) })],
});
