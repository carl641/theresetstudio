import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

/*
 * `site` and `base` are read from the environment so one build works in every
 * target without editing this file:
 *
 *   local / custom domain   nothing set, site falls back to the production
 *                           domain and the site is served from the root
 *   GitHub Pages            the deploy workflow passes SITE_URL and BASE_PATH
 *                           from actions/configure-pages, which resolves to
 *                           /<repo>/ for a project page and / once a custom
 *                           domain is attached
 *
 * Internal links go through src/lib/url.ts, which applies the base. Do not
 * hardcode root-relative paths in templates.
 *
 * TODO: update the fallback below to the real production domain.
 */
const site = process.env.SITE_URL || 'https://www.theresetstudio.com';
const base = process.env.BASE_PATH && process.env.BASE_PATH !== '/' ? process.env.BASE_PATH : undefined;

export default defineConfig({
  site,
  base,
  integrations: [icon({ include: { ph: ['*'] } }), sitemap()],
  build: { inlineStylesheets: 'auto' },
});
