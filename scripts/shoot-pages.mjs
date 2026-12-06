// Quick visual check for inner pages: desktop + phone frames down each page, console errors, overflow.
// Usage: node scripts/shoot-pages.mjs <outDir> <path> [path...]   (BASE env, default http://127.0.0.1:4410/)
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import fs from 'node:fs';
const req = createRequire(process.cwd() + '/noop.js');
const pw = await import(pathToFileURL(req.resolve('playwright')).href);
const chromium = pw.chromium ?? pw.default.chromium;
const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: 'msedge' }).catch(() => chromium.launch());
const base = process.env.BASE || 'http://127.0.0.1:4410/';
for (const p of process.argv.slice(3)) {
  const n = p.split('/').pop();
  for (const [vw, vh, tag] of [[1440, 900, 'd'], [390, 844, 'm']]) {
    const page = await b.newPage({ viewport: { width: vw, height: vh } });
    const errs = [];
    page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 140)); });
    page.on('pageerror', (e) => errs.push(String(e).slice(0, 140)));
    await page.goto(base + p, { waitUntil: 'networkidle' });
    await page.waitForTimeout(3800);
    const H = await page.evaluate(() => document.documentElement.scrollHeight);
    const ov = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    let i = 0;
    for (let y = 0; y < H; y += Math.round(vh * (tag === 'd' ? 0.9 : 1.6))) {
      await page.mouse.wheel(0, y === 0 ? 0 : Math.round(vh * (tag === 'd' ? 0.9 : 1.6)));
      await page.waitForTimeout(tag === 'd' ? 1100 : 700);
      await page.screenshot({ path: `${out}/${n}-${tag}-${String(i++).padStart(2, '0')}.png` });
      if (i > 16) break;
    }
    console.log(n, tag, 'height', H, 'overflow', ov, 'errors', JSON.stringify(errs.slice(0, 4)));
    await page.close();
  }
}
await b.close();
