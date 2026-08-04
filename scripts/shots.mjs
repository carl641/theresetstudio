/* Dev-only visual check. Renders pages to PNG so layout can be reviewed.
   Usage: node scripts/shots.mjs [outputDir] */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const OUT = process.argv[2] ?? '/tmp/shots';
const BASE = process.env.BASE ?? 'http://localhost:4321';

const pages = [
  ['home', '/'],
  ['services', '/services/'],
  ['service-detail', '/services/contrast-therapy/'],
  ['about', '/about/'],
  ['memberships', '/memberships/'],
  ['first-visit', '/first-visit/'],
  ['education', '/education/'],
  ['article', '/education/how-long-in-the-cold-plunge/'],
  ['contact', '/contact/'],
  ['404', '/this-page-does-not-exist/'],
];

const viewports = [
  ['desk', { width: 1440, height: 950 }],
  ['mobile', { width: 390, height: 844 }],
];

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: process.env.CHROME ?? '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' });

for (const [vpName, viewport] of viewports) {
  for (const scheme of ['light', 'dark']) {
    if (vpName === 'mobile' && scheme === 'dark') continue;
    const ctx = await browser.newContext({ viewport, colorScheme: scheme, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    for (const [name, path] of pages) {
      if (vpName === 'mobile' && !['home', 'services', 'contact'].includes(name)) continue;
      await page.goto(BASE + path, { waitUntil: 'networkidle' });
      // Force every reveal to its resting state so a full-page capture is not
      // a snapshot of animations mid-flight.
      await page.evaluate(() => {
        document.querySelectorAll('[data-reveal]').forEach((el) => (el.dataset.reveal = 'in'));
        document.querySelectorAll('img').forEach((el) => {
          el.loading = 'eager';
          if (!el.complete) el.src = el.src; // force the fetch now
        });
        const kill = document.createElement('style');
        kill.textContent = '*,*::before,*::after{transition:none!important;animation:none!important}';
        document.head.append(kill);
      });
      await page.waitForFunction(
        () => [...document.images].every((i) => i.complete && i.naturalWidth > 0),
        null,
        { timeout: 20000 }
      );
      await page.waitForTimeout(500);
      await page.screenshot({
        path: `${OUT}/${vpName}-${scheme}-${name}.png`,
        fullPage: true,
      });
      console.log(`${vpName}-${scheme}-${name}`);
    }
    await ctx.close();
  }
}

await browser.close();
