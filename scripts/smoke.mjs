/* Functional smoke test for the interactive pieces: article filter, theme
   toggle, Boulevard booking triggers, mega menu, mobile menu.
   Requires `npm run preview` on :4321.  Usage: npm run test:smoke */
import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' });
const ok = (n, c) => console.log(`${c ? 'PASS' : 'FAIL'}  ${n}`);

// Education topic filter
let ctx = await b.newContext({ viewport: { width: 1440, height: 950 } });
let p = await ctx.newPage();
await p.goto('http://localhost:4321/education/', { waitUntil: 'networkidle' });
const before = await p.locator('.post:visible').count();
await p.getByRole('button', { name: 'Cold Therapy' }).click();
await p.waitForTimeout(200);
const after = await p.locator('.post:visible').count();
const pressed = await p.getByRole('button', { name: 'Cold Therapy' }).getAttribute('aria-pressed');
ok(`education filter narrows list (${before} -> ${after})`, before > after);
ok('education filter sets aria-pressed', pressed === 'true');
await p.getByRole('button', { name: 'Everything' }).click();
await p.waitForTimeout(200);
ok('education filter resets', (await p.locator('.post:visible').count()) === before);

// Theme toggle persists
await p.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
const start = await p.evaluate(() => document.documentElement.dataset.theme ?? 'system');
await p.click('[data-theme-toggle]');
const toggled = await p.evaluate(() => document.documentElement.dataset.theme);
await p.reload({ waitUntil: 'networkidle' });
const persisted = await p.evaluate(() => document.documentElement.dataset.theme);
ok(`theme toggle switches (${start} -> ${toggled})`, toggled === 'dark' || toggled === 'light');
ok('theme choice survives reload', persisted === toggled);

// Booking triggers open the Boulevard overlay in place. The injector is always
// blocked here so the test never depends on Boulevard being reachable: a stub
// stands in for the happy path, and its absence exercises the fallbacks.
const blockInjector = (page) =>
  page.route('https://static.joinboulevard.com/**', (route) => route.abort());

await blockInjector(p);
await p.addInitScript(() => {
  window.__blvd = [];
  window.blvd = { init: () => {}, openBookingWidget: (o) => window.__blvd.push(o ?? null) };
});
await p.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
await p.click('.header-cta');
await p.waitForTimeout(150);
ok('header book button opens the overlay', (await p.evaluate(() => window.__blvd.length)) === 1);
ok('overlay opens in place without navigating', new URL(p.url()).pathname === '/');
await p.goto('http://localhost:4321/contact/', { waitUntil: 'networkidle' });
await p.click('#book button[data-blvd-book]');
await p.waitForTimeout(150);
ok('contact page book button opens the overlay', (await p.evaluate(() => window.__blvd.length)) === 1);

// Chiropractic pages book through the ChiroTouch patient portal, not the
// overlay. The link must be a plain external anchor that the Boulevard click
// handler leaves alone, and recovery pages must still carry the overlay trigger.
const chiroPortal = 'https://patient.chirotouch.com/DrCandyLLC';
const portalLinks = (page) => page.locator(`a[href="${chiroPortal}"]`);
// Stubbed for the same reason the injector is blocked: the test must not
// depend on ChiroTouch being reachable.
await ctx.route('https://patient.chirotouch.com/**', (route) =>
  route.fulfill({ status: 200, contentType: 'text/html', body: '<title>portal stub</title>' }));
for (const path of ['/services/chiropractic-adjustments/', '/services/', '/about/', '/contact/']) {
  await p.goto('http://localhost:4321' + path, { waitUntil: 'networkidle' });
  const n = await portalLinks(p).count();
  ok(`${path} links to the chiropractic patient portal (${n})`, n >= 1);
  const hijacked = await p.locator(`a[href="${chiroPortal}"][data-blvd-book]`).count();
  ok(`${path} portal link is not wired to the overlay`, hijacked === 0);
  const newTab = await portalLinks(p).first().getAttribute('target');
  ok(`${path} portal link opens in a new tab`, newTab === '_blank');
}
await p.goto('http://localhost:4321/services/chiropractic-adjustments/', { waitUntil: 'networkidle' });
ok('chiropractic service page has no overlay trigger',
   (await p.locator('main [data-blvd-book]').count()) === 0);
const opened = await p.evaluate(() => window.__blvd.length);
const [popup] = await Promise.all([
  ctx.waitForEvent('page'),
  portalLinks(p).first().click(),
]);
await popup.waitForLoadState('domcontentloaded').catch(() => {});
ok('clicking the portal link does not open the overlay',
   (await p.evaluate(() => window.__blvd.length)) === opened);
ok('clicking the portal link opens the portal', popup.url().startsWith(chiroPortal));
await popup.close();
await p.goto('http://localhost:4321/services/contrast-therapy/', { waitUntil: 'networkidle' });
ok('recovery service page keeps the overlay trigger',
   (await p.locator('main [data-blvd-book]').count()) >= 1);
ok('recovery service page has no portal link', (await portalLinks(p).count()) === 0);
await ctx.close();

// Same pages with no Boulevard at all: links still go somewhere useful and the
// button that cannot navigate says so rather than dying quietly.
ctx = await b.newContext({ viewport: { width: 1440, height: 950 } });
p = await ctx.newPage();
await blockInjector(p);
await p.goto('http://localhost:4321/contact/', { waitUntil: 'networkidle' });
await p.click('#book button[data-blvd-book]');
await p.waitForTimeout(150);
ok('blocked injector reveals the call-us fallback', await p.locator('[data-blvd-fallback]').isVisible());
await p.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
await p.click('.header-cta');
await p.waitForURL('**/contact/**', { timeout: 5000 }).catch(() => {});
ok('blocked injector lets book links fall back to the booking section',
   new URL(p.url()).pathname === '/contact/');

// Mega menu is keyboard reachable
await p.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
await p.locator('.desk-list .has-menu > a').focus();
await p.waitForTimeout(400);
ok('services mega menu opens on keyboard focus', await p.locator('.mega').isVisible());
await ctx.close();

// Mobile menu open/close
ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
p = await ctx.newPage();
await p.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
await p.click('[data-menu-open]');
ok('mobile menu opens', await p.locator('[data-menu]').isVisible());
await p.keyboard.press('Escape');
await p.waitForTimeout(150);
ok('mobile menu closes on Escape', !(await p.locator('[data-menu]').isVisible()));

// Booking from inside the sheet must clear the sheet and its scroll lock,
// otherwise the overlay opens behind a full-screen menu on a frozen page.
await p.route('https://static.joinboulevard.com/**', (route) => route.abort());
await p.addInitScript(() => {
  window.blvd = { init: () => {}, openBookingWidget: () => {} };
});
await p.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
await p.click('[data-menu-open]');
await p.click('.sheet-cta');
await p.waitForTimeout(150);
ok('booking from the sheet closes it', !(await p.locator('[data-menu]').isVisible()));
ok('booking from the sheet releases the scroll lock',
   (await p.evaluate(() => document.documentElement.style.overflow)) === '');
await b.close();
