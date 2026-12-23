// Repacks the PNGs in public/images so they are smaller with exactly the same pixels.
//   node scripts/squeeze-images.mjs          shows what it would save
//   node scripts/squeeze-images.mjs --write  replaces a file only when it got smaller and every pixel matches
// Visitors never download these files directly (next/image sends each screen its own size, as AVIF or WebP).
// Smaller sources mean the first copy of each size is made sooner, and link previews load faster.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.join(process.cwd(), 'public', 'images');
const write = process.argv.includes('--write');
const files = fs.readdirSync(root, { recursive: true }).map((f) => path.join(root, String(f))).filter((f) => f.endsWith('.png'));
const pixels = (buf) => sharp(buf).ensureAlpha().raw().toBuffer();
let before = 0;
let after = 0;

await Promise.all(files.map(async (file) => {
  const old = fs.readFileSync(file);
  // No `effort` or `quality` here: either one makes sharp switch to a 256-colour palette.
  const tries = await Promise.all([true, false].map((adaptiveFiltering) => sharp(old).png({ compressionLevel: 9, adaptiveFiltering }).toBuffer()));
  const best = tries.sort((a, b) => a.length - b.length)[0];
  const same = (await pixels(old)).equals(await pixels(best));
  const take = same && best.length < old.length * 0.98;
  before += old.length;
  after += take ? best.length : old.length;
  if (take) {
    if (write) fs.writeFileSync(file, best);
    console.log(`${path.relative(root, file).padEnd(42)} ${Math.round(old.length / 1024)} KB -> ${Math.round(best.length / 1024)} KB`);
  }
}));
console.log(`${write ? 'Now' : 'Would be'} ${Math.round(after / 1024)} KB, was ${Math.round(before / 1024)} KB (${files.length} files)`);
