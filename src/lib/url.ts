/*
 * Internal URL helper.
 *
 * GitHub Pages serves project sites from a subpath (/<repo>/), while a custom
 * domain serves from the root. Astro exposes whichever is configured as
 * `import.meta.env.BASE_URL`, but it does not rewrite hardcoded strings in
 * templates, so every internal link and asset path goes through here.
 *
 *   url('/services/')  ->  '/services/'                on a custom domain
 *                      ->  '/theresetstudio/services/' on a project page
 *
 * Anything that is not root-relative (external links, mailto:, tel:, #anchor)
 * is returned untouched, so this is safe to wrap around config values that may
 * hold either kind of URL.
 */

const RAW_BASE = import.meta.env.BASE_URL ?? '/';
const BASE = RAW_BASE.endsWith('/') ? RAW_BASE.slice(0, -1) : RAW_BASE;

export function url(path: string): string {
  if (!path.startsWith('/')) return path;
  return `${BASE}${path}`;
}

/** True when `path` is the current page or one of its descendants. */
export function isActivePath(current: string, path: string): boolean {
  const target = url(path);
  return target === url('/') ? current === target : current.startsWith(target);
}
