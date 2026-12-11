/* Playwright verification for the SKD India CMS admin panel (React, built
 * output served by Express at /admin). Assumes the backend is running on
 * :4000 with the database migrated + seeded.
 * Usage:
 *   ADMIN_EMAIL=you@example.com ADMIN_PASSWORD='<password>' \
 *     node scripts/verify-admin.mjs [http://localhost:4000]
 */
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = (process.argv[2] || 'http://localhost:4000').replace(/\/$/, '');
const EMAIL = process.env.ADMIN_EMAIL;
const PASSWORD = process.env.ADMIN_PASSWORD;
if (!EMAIL || !PASSWORD) {
  console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD first.');
  process.exit(1);
}

const SHOTS = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'preview-shots');
fs.mkdirSync(SHOTS, { recursive: true });
const EXE = '/home/hatch/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome';

let pass = 0;
let fail = 0;
function check(name, ok, extra = '') {
  if (ok) pass++;
  else fail++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? ' — ' + extra : ''}`);
}

const browser = await chromium.launch({
  executablePath: EXE,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});

const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => {
  if (m.type() === 'error' && !m.text().startsWith('Failed to load resource')) errors.push(m.text());
});

try {
  // ---------- login ----------
  await page.goto(`${BASE}/admin`, { waitUntil: 'load' });
  await page.waitForSelector('input[type="email"]', { timeout: 10000 });
  await page.screenshot({ path: path.join(SHOTS, '01-login-1440.png') });
  check('login page renders', await page.locator('text=Content Management').first().isVisible());

  await page.fill('input[type="email"]', EMAIL);
  await page.fill('input[type="password"]', PASSWORD);
  await page.click('button[type="submit"]');
  await page.waitForSelector('text=Dashboard', { timeout: 10000 });
  check('login succeeds, dashboard loads', true);

  // ---------- dashboard ----------
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(SHOTS, '02-dashboard-1440.png') });
  const coCard = page.locator('.stat-card', { hasText: 'Companies' });
  check('dashboard shows Companies count 2', (await coCard.innerText()).includes('2'));
  const collabCard = page.locator('.stat-card', { hasText: 'Collaborations' });
  check('dashboard shows Collaborations count 2', (await collabCard.innerText()).includes('2'));

  // ---------- companies: create + publish ----------
  // Unique name per run — a leftover from a previous run would collide on slug.
  const TEST_CO = `Playwright Test Co ${Date.now()}`;
  await page.click('nav button:has-text("Companies")');
  await page.waitForSelector('text=SKD Empire', { timeout: 10000 });
  check('companies list shows seeded Empire', true);
  await page.click('button:has-text("New Company")');
  await page.waitForSelector('form.form', { timeout: 10000 });
  await page.fill('#f-name', TEST_CO);
  await page.selectOption('#f-type', 'other');
  await page.fill('#f-description', 'Created by the Playwright verification run.');
  await page.click('button[type="submit"]');
  await page.waitForSelector(`text=${TEST_CO}`, { timeout: 10000 });
  check('create company works', true);

  // Edit it: upload an image + publish.
  await page.click(`tr:has-text("${TEST_CO}") button:has-text("Edit")`);
  await page.waitForSelector('form.form', { timeout: 10000 });
  await page.screenshot({ path: path.join(SHOTS, '03-edit-form-1440.png') });
  check('edit form renders', true);
  // Upload a 1x1 PNG via the image field's file input.
  const png = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
    'base64',
  );
  fs.writeFileSync('/tmp/pw-test.png', png);
  const fileInput = page.locator('input[type="file"]').first();
  await fileInput.setInputFiles('/tmp/pw-test.png');
  await page.waitForSelector('.img-preview', { timeout: 10000 });
  check('image upload shows preview', true);
  // Companies publish via the Status select (draft/published), not a checkbox.
  await page.selectOption('#f-status', 'published');
  await page.check('#f-verified');
  await page.click('button[type="submit"]');
  await page.waitForSelector('text=Saved company.', { timeout: 10000 });
  check('publish company via edit form', true);

  // Public API now shows it.
  const pub = await page.evaluate(async () => {
    const r = await fetch('/api/companies');
    return r.json();
  });
  check('published test company appears in public API', (pub || []).some((c) => c.name === TEST_CO));

  // Delete it again.
  page.once('dialog', (d) => d.accept());
  await page.click(`tr:has-text("${TEST_CO}") button:has-text("Delete")`);
  await page.waitForTimeout(800);
  check('delete company works', !(await page.locator('table.tbl').innerText()).includes(TEST_CO));

  // ---------- testimonials: YouTube live validation ----------
  await page.click('nav button:has-text("Testimonials")');
  await page.waitForSelector('button:has-text("New Testimonial")', { timeout: 10000 });
  await page.click('button:has-text("New Testimonial")');
  await page.waitForSelector('form.form', { timeout: 10000 });
  await page.selectOption('#f-kind', 'video');
  await page.fill('#f-customerName', 'Video Person');
  await page.fill('#f-youtubeUrl', 'https://example.com/not-youtube');
  await page.waitForTimeout(300);
  check('invalid YouTube URL shows error', await page.locator('.yt-bad').isVisible());
  await page.fill('#f-youtubeUrl', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  await page.waitForTimeout(300);
  check('valid YouTube URL shows thumbnail', await page.locator('.yt-ok').isVisible());
  await page.screenshot({ path: path.join(SHOTS, '04-youtube-validation-1440.png') });
  await page.click('button:has-text("Cancel")');

  // ---------- change password page renders ----------
  await page.click('button:has-text("Change password")');
  await page.waitForSelector('text=Change password', { timeout: 10000 });
  check('change-password page renders', true);
  await page.click('button:has-text("Cancel")');

  // ---------- logout ----------
  await page.click('button:has-text("Sign out")');
  await page.waitForSelector('input[type="email"]', { timeout: 10000 });
  check('logout returns to login', true);

  check('zero JS errors in admin', errors.length === 0, errors.slice(0, 3).join(' | '));
} catch (err) {
  check(`run completed without exception`, false, String(err).slice(0, 200));
} finally {
  await browser.close();
}

console.log(`\n==== ${pass} passed, ${fail} failed ====`);
process.exit(fail ? 1 : 0);
