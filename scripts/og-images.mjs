#!/usr/bin/env node
// Renders the Open Graph share images (1200x630) into public/images/og/ with the site's own fonts and real
// product screenshots. Run after changing a headline or a screenshot:  node scripts/og-images.mjs
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { launch } from '../.agents/skills/awwwards/scripts/browser.mjs';

const root = process.cwd();
const file = (p) => pathToFileURL(path.join(root, p)).href;
const outDir = path.join(root, 'public', 'images', 'og');
fs.mkdirSync(outDir, { recursive: true });

/** One card per page that has its own share image. Copy matches the page; no invented numbers. */
const cards = [
  {
    slug: 'home',
    kicker: 'Mumbai software studio',
    title: 'Software that runs your clinic, restaurant or business.',
    strip: ['MedBase', 'Foodbase', 'Custom systems', 'Websites'],
    shot: 'public/images/products/medbase/live-queue.png',
  },
  {
    slug: 'medbase',
    kicker: 'MedBase, for clinics',
    title: 'The front desk, without the register.',
    strip: ['Live queue', 'Visit records', 'Billing', 'WhatsApp recalls'],
    shot: 'public/images/products/medbase/live-queue.png',
  },
  {
    slug: 'foodbase',
    kicker: 'Foodbase, for restaurants and cafés',
    title: 'The kitchen, without the paper slips.',
    strip: ['Table bookings', 'Online orders', 'Kitchen display', 'POS billing'],
    shot: 'public/images/products/foodbase/pos-tables.png',
  },
  {
    slug: 'custom-systems',
    kicker: 'Custom systems',
    title: 'Software built around your business.',
    strip: ['Management systems', 'CRMs', 'Apps', 'B2B software'],
    shot: 'public/images/products/custom/deal.png',
  },
];

const html = (c) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Chubbo; src: url('${file('app/(site)/fonts/chubbo-400-normal.woff2')}') format('woff2'); }
@font-face { font-family: Switzer; font-weight: 400; src: url('${file('app/(site)/fonts/switzer-400-normal.woff2')}') format('woff2'); }
@font-face { font-family: Switzer; font-weight: 600; src: url('${file('app/(site)/fonts/switzer-600-normal.woff2')}') format('woff2'); }
* { box-sizing: border-box; margin: 0; }
html, body { width: 1200px; height: 630px; overflow: hidden; }
body { background: #f3f4f8; color: #0e0f2b; font-family: Switzer, sans-serif; position: relative; }
.brand { position: absolute; left: 64px; top: 52px; font-family: Chubbo, serif; font-size: 34px; letter-spacing: -0.01em; }
.brand b { color: #3436c6; font-weight: 400; } .brand small { font-family: Switzer; font-size: 15px; margin-left: 1px; }
.kicker { position: absolute; left: 64px; top: 150px; font-size: 22px; font-weight: 600; color: #3436c6; }
h1 { position: absolute; left: 60px; top: 190px; width: 560px; font-family: Chubbo, serif; font-weight: 400;
  font-size: 66px; line-height: 1.02; letter-spacing: -0.02em; }
.shot { position: absolute; left: 660px; top: 130px; width: 760px; height: 420px; border-radius: 12px 0 0 0; overflow: hidden;
  background: #fff; box-shadow: 0 0 0 1px rgb(14 15 43 / 0.1), -30px 40px 80px -40px rgb(14 15 43 / 0.55); }
.shot img { width: 100%; height: 100%; object-fit: cover; object-position: left top; display: block; }
.counter { position: absolute; left: 0; right: 0; bottom: 0; height: 80px; background: #0e0f2b; display: flex; align-items: center;
  gap: 34px; padding: 0 64px; color: #e6e7f2; font-size: 17px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; }
.counter span { display: inline-flex; align-items: center; gap: 12px; }
.counter span::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: #ffb8ca; }
.counter em { margin-left: auto; font-style: normal; color: #ffb8ca; letter-spacing: 0.04em; text-transform: none; font-weight: 400; }
</style></head><body>
<div class="brand"><b>Brand</b>Base<small>.in</small></div>
<p class="kicker">${c.kicker}</p>
<h1>${c.title}</h1>
<div class="shot"><img src="${file(c.shot)}" alt=""></div>
<div class="counter">${c.strip.map((s) => `<span>${s}</span>`).join('')}<em>brandbase.in</em></div>
</body></html>`;

const browser = await launch();
const page = await (await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })).newPage();
for (const c of cards) {
  const tmp = path.join(outDir, `.${c.slug}.html`);
  fs.writeFileSync(tmp, html(c));
  await page.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(outDir, `${c.slug}.png`) });
  fs.rmSync(tmp);
  console.log(`wrote public/images/og/${c.slug}.png`);
}
await browser.close();
