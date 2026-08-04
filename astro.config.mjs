import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

// Update `site` to the production domain before launch. It drives canonical
// URLs, Open Graph tags and sitemap.xml.
export default defineConfig({
  site: 'https://www.theresetstudio.com',
  integrations: [icon({ include: { ph: ['*'] } }), sitemap()],
  build: { inlineStylesheets: 'auto' },
});
