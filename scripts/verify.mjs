/* Playwright verification for the SKD India prototype (static export in out/). */
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const BASE = 'http://127.0.0.1:4173';
const SHOTS = new URL('../preview-shots/', import.meta.url).pathname;
fs.mkdirSync(SHOTS, { recursive: true });

const EXE = '/home/hatch/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome';

let pass = 0;
let fail = 0;
const results = [];
function check(name, ok, extra = '') {
  results.push({ name, ok, extra });
  if (ok) pass++;
  else fail++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? ' — ' + extra : ''}`);
}

const browser = await chromium.launch({
  executablePath: EXE,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});

async function newPage(width, height) {
  const ctx = await browser.newContext({ viewport: { width, height } });
  const page = await ctx.newPage();
  const errors = []; // JS errors (pageerror + non-resource console errors)
  const resourceErrors = []; // 'Failed to load resource' console errors
  const failedReqs = []; // non-YouTube failed requests
  const failedAll = []; // every failed request URL
  page.on('console', (m) => {
    if (m.type() !== 'error') return;
    if (m.text().startsWith('Failed to load resource')) resourceErrors.push(m.text());
    else errors.push(m.text());
  });
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('requestfailed', (r) => {
    const u = r.url();
    failedAll.push(u);
    // YouTube origins are external and may be blocked in the sandbox; not a site failure.
    if (u.includes('youtube.com') || u.includes('ytimg.com')) return;
    failedReqs.push(`${u} :: ${r.failure()?.errorText}`);
  });
  return { ctx, page, errors, failedReqs, resourceErrors, failedAll };
}

try {
  // ---------- Desktop 1440 ----------
  const d = await newPage(1440, 900);
  const { page, errors, failedReqs, resourceErrors, failedAll } = d;

  await page.goto(BASE + '/', { waitUntil: 'load' });
  // Preloader visible at first paint, then removed.
  const preVisible = await page.locator('#skd-preloader').isVisible().catch(() => false);
  check('preloader visible on load', preVisible);
  await page.screenshot({ path: path.join(SHOTS, '01-preloader-1440.png') });
  await page.waitForTimeout(2200);
  const preDone = await page.evaluate(() =>
    document.getElementById('skd-preloader')?.classList.contains('done'),
  );
  check('preloader dismissed (done class)', preDone === true);
  await page.waitForTimeout(1500);

  // Hero
  const heroText = await page.locator('h1').first().innerText().catch(() => '');
  check('hero headline renders', /Building Trust/.test(heroText) && /Shaping Tomorrow/.test(heroText), heroText.replace(/\n/g, ' '));
  await page.screenshot({ path: path.join(SHOTS, '02-hero-1440.png') });

  // All 9 sections present
  const sectionHeadings = [
    'A Foundation Built',
    'Leadership Guided',
    'One Group. Two Engines.',
    'Developments That Define Our Vision.',
    'Our Work. Our Commitment.',
    'In Their Words.',
    'Relationships Built on Trust.',
    "Let's Build the Future Together.",
  ];
  const bodyText = await page.locator('body').innerText();
  for (const h of sectionHeadings) {
    check(`section present: ${h.slice(0, 34)}`, bodyText.includes(h));
  }

  // Collaborators: Omaxe + Godrej Properties confirmed (Rohit, 2026-12-05),
  // shown as serif wordmarks in the marquee — no invented partners/testimonials.
  check('Omaxe shown as collaborator', /Omaxe/.test(bodyText));
  check('Godrej Properties shown as collaborator', /Godrej Properties/.test(bodyText));
  check('no "partnerships under verification" state', !/Partnerships under verification/i.test(bodyText));
  check('no fabricated star rating', !/★{3,}|★★★★★/.test(bodyText));
  // v2: internal/data notes must not appear on the page.
  check('no stats aggregation footnote', !/Group-level aggregation/i.test(bodyText));
  check('no "added through data" note', !/Additional SKD companies are added through data/i.test(bodyText));
  check('no "URL to verify" badge', !/URL to verify/i.test(bodyText));
  check('no designation-confirmation note', !/Designation as printed|confirm the exact group-level/i.test(bodyText));

  // Stats (scroll into view first so the count-up triggers)
  await page.locator('text=Years of experience').first().scrollIntoViewIfNeeded().catch(() => {});
  await page.waitForTimeout(2000);
  const statsText = await page.locator('body').innerText();
  check('stats render (15+)', statsText.includes('15+'));
  check('stats render (500+)', statsText.includes('500+'));
  check('Aarti Mishra listed in leadership', /Mrs\. Aarti Mishra/.test(bodyText));
  check('full founder quote present', /our vision is to connect people with meaningful real estate opportunities/.test(bodyText));
  check('Anandvan approvals present', /NA Approved/.test(bodyText));
  check('Anandvan amenities present', /Gated entrance & 24\/7 security/.test(bodyText));
  check('delivered track-record lead', /advised on 100\+ projects for 500\+ clients/.test(bodyText));

  // Companies
  check('SKD Empire card', bodyText.includes('SKD Empire'));
  check('SKD Propworld card', bodyText.includes('SKD Propworld'));

  // Featured filter: Propworld -> empty state
  await page.getByRole('tab', { name: 'SKD Propworld' }).click();
  await page.waitForTimeout(400);
  const emptyState = await page.locator('body').innerText();
  check('project filter Propworld shows empty state', /no projects from this company yet/i.test(emptyState));
  await page.getByRole('tab', { name: 'All Projects' }).click();
  await page.waitForTimeout(300);

  // Delivered: awaiting state + demo badges
  check('delivered awaiting state', /verified delivery records awaited/i.test(bodyText));
  check('delivered demo badges', (bodyText.match(/Demonstration/g) || []).length >= 2);

  // Testimonials demo state
  check('testimonial demo state', /Approved customer stories will appear here/.test(bodyText));

  // YouTube validation: invalid then valid
  await page.locator('#yt-url').fill('https://example.com/not-a-video');
  await page.getByRole('button', { name: 'Preview video' }).click();
  await page.waitForTimeout(400);
  check('YouTube invalid URL shows error', /does not look like a YouTube video link/.test(await page.locator('body').innerText()));
  await page.locator('#yt-url').fill('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  await page.getByRole('button', { name: 'Preview video' }).click();
  await page.waitForTimeout(2500);
  const ytValid = await page.locator('body').innerText();
  check('YouTube valid URL accepted', /Valid YouTube video ID detected/.test(ytValid));
  const thumbSrc = await page.locator('img[alt^="Thumbnail for"]').getAttribute('src').catch(() => null);
  check('YouTube thumbnail src is i.ytimg.com', thumbSrc === 'https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg', String(thumbSrc));

  // Section screenshots (scroll to each heading first)
  const shotTargets = [
    ['03-about-1440.png', 'A Foundation Built'],
    ['04-leadership-1440.png', 'Leadership Guided'],
    ['05-companies-1440.png', 'One Group. Two Engines.'],
    ['06-featured-1440.png', 'Developments That Define Our Vision.'],
    ['07-delivered-1440.png', 'Our Work. Our Commitment.'],
    ['08-testimonials-1440.png', 'In Their Words.'],
    ['09-collaborations-1440.png', 'Relationships Built on Trust.'],
    ['10-enquiry-1440.png', "Let's Build the Future Together."],
  ];
  for (const [file, heading] of shotTargets) {
    // Place the section heading just below the sticky header so the frame
    // shows the target section only. v1 and
    // the first v2 pass centred the heading, which left the previous
    // section's tail (a lone caption / contact line / marquee slice) at the
    // top of the frame — the orphaned-line flaw.
    const el = page.locator(`text=${heading}`).first();
    await el
      .evaluate((node) => {
        // 200px keeps the section eyebrow + gold rule (which sit ~55px above
        // the h2) just below the ~100px sticky header.
        const y = node.getBoundingClientRect().top + window.scrollY - 200;
        window.scrollTo({ top: y, behavior: 'instant' });
      })
      .catch(() => {});
    await page.waitForTimeout(900);
    await page.screenshot({ path: path.join(SHOTS, file) });
  }
  // Footer
  await page.locator('footer').scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(SHOTS, '11-footer-1440.png') });

  // Enquiry form: invalid -> error; valid -> wa.me URL
  await page.evaluate(() => {
    window.__opened = [];
    window.open = (u) => {
      window.__opened.push(u);
      return null;
    };
  });
  await page.locator('#eq-name').fill('Test User');
  await page.locator('#eq-phone').fill('bad');
  await page.getByRole('button', { name: 'Continue on WhatsApp' }).click();
  await page.waitForTimeout(300);
  check('enquiry validation error shown', /valid phone number/i.test(await page.locator('body').innerText()));
  await page.locator('#eq-phone').fill('+91 98765 43210');
  await page.getByRole('button', { name: 'Continue on WhatsApp' }).click();
  await page.waitForTimeout(400);
  const opened = await page.evaluate(() => window.__opened || []);
  check(
    'enquiry opens wa.me/919091010909',
    opened.length === 1 && opened[0].startsWith('https://wa.me/919091010909?text='),
    opened[0]?.slice(0, 80),
  );

  // No horizontal overflow at 1440
  const overflow1440 = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  check('no horizontal overflow at 1440', overflow1440 <= 1, `overflow=${overflow1440}px`);



  check('zero JS errors (desktop)', errors.length === 0, errors.slice(0, 3).join(' | '));
  const ytOnly = failedAll.every((u) => u.includes('youtube.com') || u.includes('ytimg.com'));
  check(
    'failed resource loads are YouTube-only (sandbox-blocked)',
    resourceErrors.length === 0 || (ytOnly && failedAll.length > 0),
    `resourceErrors=${resourceErrors.length} failedAll=${failedAll.join(', ')}`,
  );
  check('zero failed requests (desktop)', failedReqs.length === 0, failedReqs.slice(0, 3).join(' | '));
  await d.ctx.close();

  // ---------- Mobile 390 ----------
  const m = await newPage(390, 844);
  await m.page.goto(BASE + '/', { waitUntil: 'load' });
  await m.page.waitForTimeout(2600);
  const overflow390 = await m.page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  check('no horizontal overflow at 390', overflow390 <= 1, `overflow=${overflow390}px`);
  await m.page.screenshot({ path: path.join(SHOTS, '12-hero-390.png') });
  await m.page.getByRole('button', { name: 'Open menu' }).click();
  await m.page.waitForTimeout(500);
  const menuVisible = await m.page
    .locator('.fixed.inset-0.z-40 >> text=Explore Dholera')
    .first()
    .isVisible()
    .catch(() => false);
  check('mobile menu opens', menuVisible);
  await m.page.screenshot({ path: path.join(SHOTS, '13-mobile-menu-390.png') });
  check('zero JS errors (mobile)', m.errors.length === 0, m.errors.slice(0, 3).join(' | '));
  check('zero failed requests (mobile)', m.failedReqs.length === 0, m.failedReqs.slice(0, 3).join(' | '));
  await m.ctx.close();

  // ---------- Routes ----------
  const routes = ['/', '/about/', '/leadership/', '/companies/', '/projects/', '/delivered-projects/', '/testimonials/', '/collaborations/', '/contact/', '/privacy-policy/'];
  const r = await newPage(1280, 800);
  for (const route of routes) {
    const resp = await r.page.goto(BASE + route, { waitUntil: 'domcontentloaded' });
    await r.page.waitForTimeout(1800);
    const h1 = await r.page.locator('h1').first().innerText().catch(() => '');
    check(`route ${route} renders (${resp?.status()})`, resp?.status() === 200 && h1.length > 0, h1.slice(0, 50));
  }
  check('zero JS errors (routes)', r.errors.length === 0, r.errors.slice(0, 3).join(' | '));
  await r.ctx.close();
} finally {
  await browser.close();
}

console.log(`\n==== ${pass} passed, ${fail} failed ====`);
process.exit(fail === 0 ? 0 : 1);
