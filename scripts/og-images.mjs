#!/usr/bin/env node
// Renders the Open Graph share images (1200x630) into public/images/og/ with the site's own fonts, colours
// and rendered objects. Run after changing a headline:  node scripts/og-images.mjs
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { launch } from '../.agents/skills/awwwards/scripts/browser.mjs';

const root = process.cwd();
const file = (p) => pathToFileURL(path.join(root, p)).href;
const outDir = path.join(root, 'public', 'images', 'og');
fs.mkdirSync(outDir, { recursive: true });

// The wordmark is the same drawing the site uses: every <path> of components/site/Logo.tsx, in its two groups.
const logoSource = fs.readFileSync(path.join(root, 'components/site/Logo.tsx'), 'utf8');
const [brandPaths, basePaths] = [...logoSource.matchAll(/<g fill="[^"]*">([\s\S]*?)<\/g>/g)].map((m) => m[1]);
const logo = (a, b) => `<svg class="logo" viewBox="3.71 24.22 1024.26 138.77"><g fill="${a}">${brandPaths}</g><g fill="${b}">${basePaths}</g></svg>`;

const INK = '#0e0f2b', WHITE = '#ffffff', CREAM = '#fff4e6', BLUE = '#3436c6';

/**
 * One card per page that has its own share image: the page's colour, its headline and its object, like the
 * page itself (DESIGN.md, "One subject, one colour"). Copy matches the page; no invented numbers.
 * things: [image, left, top, width, extra css]
 */
const cards = [
  {
    slug: 'home', bg: WHITE, fg: INK, logo: [BLUE, INK],
    kicker: 'Mumbai software studio',
    title: 'Software that runs your clinic, restaurant or business.',
    blocks: ['#ffd161', '#b91c1c', BLUE],
    things: [
      ['medbase/capsule-strip.webp', 846, 14, 270, 'rotate: 8deg'],
      ['foodbase/noodle-bowl.webp', 872, 214, 216],
      ['objects/parcel-kraft.webp', 862, 408, 236],
    ],
  },
  {
    slug: 'medbase', bg: '#ffd161', fg: INK, logo: [INK, INK],
    kicker: 'MedBase, for clinics',
    title: 'The front desk, without the register.',
    things: [['medbase/opd-register.webp', 684, 48, 500]],
  },
  {
    slug: 'foodbase', bg: '#b91c1c', fg: CREAM, logo: [CREAM, CREAM],
    kicker: 'Foodbase, for restaurants and cafés',
    title: 'Take the order once.',
    things: [['offers/noodle-clock.webp', 672, 52, 520]],
  },
  {
    slug: 'custom-systems', bg: BLUE, fg: WHITE, logo: [WHITE, WHITE],
    kicker: 'Custom systems',
    title: 'Software built around your business.',
    things: [['objects/parcel-kraft.webp', 644, 60, 560]],
  },
  {
    slug: 'static-websites', bg: '#a9e8c8', fg: INK, logo: [INK, INK],
    kicker: 'Premium static websites',
    title: 'A fast website, without the upfront bill.',
    things: [['offers/browser-sign-open.webp', 664, 66, 520]],
  },
  {
    slug: 'custom-web-design', bg: '#a9e8c8', fg: INK, logo: [INK, INK],
    kicker: 'Custom web design',
    title: 'A website that does the front desk’s work.',
    things: [['websites/desk-bell.webp', 700, 70, 540]],
  },
  {
    slug: 'ecommerce', bg: '#a9e8c8', fg: INK, logo: [INK, INK],
    kicker: 'eCommerce',
    title: 'An online store people finish paying in.',
    things: [['websites/carton-packed.webp', 650, 96, 520]],
  },
  {
    slug: 'brand-management', bg: '#cdc6ff', fg: INK, logo: [INK, INK],
    kicker: 'Brand management',
    title: 'One look, everywhere people see you.',
    things: [['objects/stamp-wood.webp', 690, 60, 560]],
  },
  {
    slug: 'growth', bg: '#ffb8ca', fg: INK, logo: [INK, INK],
    kicker: 'Growth, for social media',
    title: 'You run the business. We run its social media.',
    // Example posts from /growth, saved in public/images/growth
    things: [
      ['growth/dental.png', 846, 40, 318, 'rotate: 5deg; border-radius: 14px'],
      ['growth/bakery.png', 668, 186, 340, 'rotate: -4deg; border-radius: 14px; box-shadow: 0 30px 60px -30px rgb(14 15 43 / 0.5)'],
    ],
  },
  {
    slug: 'our-work', bg: '#f3f4f8', fg: INK, logo: [BLUE, INK],
    kicker: 'Our work, websites and systems',
    title: 'Some of the things we’ve designed.',
    things: [
      ['work/2026-12/phone/baaroq.webp', 920, 40, 220, 'rotate: 4deg; border-radius: 18px; box-shadow: 0 28px 56px -24px rgb(14 15 43 / 0.45)'],
      ['work/2026-12/phone/lumen.webp', 748, 86, 232, 'rotate: -4deg; border-radius: 18px; box-shadow: 0 28px 56px -24px rgb(14 15 43 / 0.45)'],
    ],
  },
  {
    slug: 'pricing', bg: '#f3f4f8', fg: INK, logo: [BLUE, INK],
    kicker: 'Pricing, MedBase and Foodbase',
    title: 'Pricing starts at ₹2,499 a month.',
    things: [
      ['medbase/capsule-strip.webp', 852, 30, 250, 'rotate: 8deg'],
      ['foodbase/noodle-bowl.webp', 830, 344, 270],
    ],
  },
  {
    slug: 'about', bg: '#f3f4f8', fg: INK, logo: [BLUE, INK],
    kicker: 'About BrandBase, Mumbai',
    title: 'We build for the busiest person in the room.',
    things: [['objects/tape-measure.webp', 690, 86, 540]],
  },
  {
    slug: 'contact', bg: '#f3f4f8', fg: INK, logo: [BLUE, INK],
    kicker: 'Contact BrandBase, reply within 24 hours',
    title: 'Tell us how your day runs.',
    things: [['objects/keys-ring.webp', 700, 96, 520]],
  },
];

const html = (c) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Chubbo; src: url('${file('app/(site)/fonts/chubbo-400-normal.woff2')}') format('woff2'); }
@font-face { font-family: Switzer; font-weight: 500; src: url('${file('app/(site)/fonts/switzer-600-normal.woff2')}') format('woff2'); }
* { box-sizing: border-box; margin: 0; }
html, body { width: 1200px; height: 630px; overflow: hidden; }
body { background: ${c.bg}; color: ${c.fg}; font-family: Switzer, sans-serif; position: relative; }
.logo { position: absolute; left: 60px; top: 54px; width: 236px; }
.kicker { position: absolute; left: 60px; bottom: 56px; font-size: 25px; font-weight: 500; }
h1 { position: absolute; left: 57px; bottom: 112px; width: 660px; font-family: Chubbo, serif; font-weight: 400;
  font-size: 78px; line-height: 0.99; letter-spacing: -0.02em; text-wrap: balance; }
.block { position: absolute; left: 786px; right: 0; height: 210px; }
.thing { position: absolute; display: block; }
</style></head><body>
${(c.blocks ?? []).map((b, i) => `<div class="block" style="top: ${i * 210}px; background: ${b}"></div>`).join('')}
${c.things.map(([src, left, top, width, css = '']) => `<img class="thing" src="${file(`public/images/${src}`)}" alt="" style="left: ${left}px; top: ${top}px; width: ${width}px; ${css}">`).join('')}
${logo(...c.logo)}
<h1>${c.title}</h1>
<p class="kicker">${c.kicker}</p>
</body></html>`;

const browser = await launch();
const page = await (await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })).newPage();
for (const c of cards) {
  const tmp = path.join(outDir, `.${c.slug}.html`);
  fs.writeFileSync(tmp, html(c));
  await page.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  // 256 colours keeps every card well under the 300 KB some chat apps stop at.
  await sharp(await page.screenshot()).png({ palette: true, quality: 95, effort: 10, dither: 1 }).toFile(path.join(outDir, `${c.slug}.png`));
  fs.rmSync(tmp);
  console.log(`wrote public/images/og/${c.slug}.png`);
}
await browser.close();
