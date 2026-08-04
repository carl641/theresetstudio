/* axe-core audit (WCAG 2.1 A + AA) across the main pages in both themes.
   Requires `npm run preview` on :4321.  Usage: npm run test:a11y */
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' });
const paths = ['/', '/services/', '/services/contrast-therapy/', '/about/', '/memberships/',
               '/first-visit/', '/education/', '/education/sauna-and-sleep/', '/contact/'];
for (const scheme of ['light', 'dark']) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 950 }, colorScheme: scheme });
  const p = await ctx.newPage();
  for (const path of paths) {
    await p.goto('http://localhost:4321' + path, { waitUntil: 'networkidle' });
    await p.evaluate(() => {
      const kill = document.createElement('style');
      kill.textContent = '*,*::before,*::after{transition:none!important;animation:none!important}';
      document.head.append(kill);
      document.querySelectorAll('[data-reveal]').forEach((e) => (e.dataset.reveal = 'in'));
    });
    await p.waitForTimeout(250);
    const r = await new AxeBuilder({ page: p }).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    const v = r.violations;
    console.log(`${scheme} ${path.padEnd(34)} ${v.length ? v.map(x => `${x.id}(${x.impact},${x.nodes.length})`).join(' ') : 'clean'}`);
    for (const x of v) for (const n of x.nodes.slice(0,2)) console.log(`    -> ${n.html.slice(0,150)}`);
  }
  await ctx.close();
}
await b.close();
