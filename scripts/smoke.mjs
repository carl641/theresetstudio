/* Functional smoke test for the interactive pieces: article filter, theme
   toggle, contact form validation, mega menu, mobile menu.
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

// Contact form validation + honest no-endpoint message
await p.goto('http://localhost:4321/contact/', { waitUntil: 'networkidle' });
await p.click('[data-submit]');
await p.waitForTimeout(200);
ok('form blocks empty submit with inline errors', await p.locator('[data-err-for="name"]:visible').isVisible());
await p.fill('#name', 'Rosalind Okafor');
await p.fill('#email', 'r.okafor@example.com');
await p.check('#consent');
await p.click('[data-submit]');
await p.waitForTimeout(300);
const status = (await p.locator('[data-status]').textContent())?.trim() ?? '';
ok('form tells visitor to call when no endpoint is wired', status.includes('not switched on yet'));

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
await b.close();
