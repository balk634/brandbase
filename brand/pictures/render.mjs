// Draws the site's pictures with our own path tracer (WebGL2, needs Chrome and a real graphics card).
//   node brand/pictures/render.mjs noodle-bowl            draws it and replaces public/images/foodbase/noodle-bowl.webp
//   node brand/pictures/render.mjs noodle-bowl --draft    quick look only, in brand/pictures/out
//   node brand/pictures/render.mjs packing/l              draws a film, one picture per step (frames=54 in the list)
//   node brand/pictures/render.mjs packing/l --only=0,30  the same, just those steps
// pictures.txt lists every picture: path | scene[:part] | size | the colour it sits on | extra settings.
// scenes.json holds the shapes, materials and light of each scene; engine.glsl is the tracer; finish.py cleans and exports.
// next/image keeps a picture for a year, so a changed picture that is already live needs a new file name.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..', '..');
const read = (f) => fs.readFileSync(path.join(here, f), 'utf8');
const font = (n) => 'data:font/woff2;base64,' + fs.readFileSync(path.join(root, 'app/(site)/fonts', n + '.woff2')).toString('base64');
const scenes = JSON.parse(read('scenes.json'));
const core = read('engine.glsl');
const draft = process.argv.includes('--draft');
const wanted = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const list = read('pictures.txt').trim().split(/\r?\n/).map((l) => l.split('|')).filter(([p]) => wanted.some((w) => p === w || p.endsWith('/' + w)));
if (!list.length) { console.log('No such picture. See brand/pictures/pictures.txt'); process.exit(1); }
const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7).split(',').map(Number);
fs.mkdirSync(path.join(here, 'out'), { recursive: true });

// Several short passes: one long one can lose the graphics card halfway
const PASSES = draft ? 1 : 4, SPP = draft ? 24 : 70, SCALE = draft ? 0.6 : 1.5;
const b = await chromium.launch({ channel: 'chrome', args: ['--enable-gpu', '--use-angle=vulkan', '--ignore-gpu-blocklist', '--force_high_performance_gpu', '--disable-gpu-watchdog'] });
const p = await b.newPage();
for (const [file, sp, size, bg, extra = ''] of list) {
  const [name, part = '0'] = sp.split(':');
  const S = { ...scenes[name] };
  if (S.glsl.includes('uTxt')) { S.font = font(S.ff ?? 'chubbo-400-normal'); S.font2 = font('switzer-600-normal'); }
  const frames = Number(/frames=(\d+)/.exec(extra)?.[1] ?? 0); // a film: the scene's clock runs from 0 to 1 over this many pictures
  const [W, H] = size.split(' ').map((n) => Math.round(n * (frames && !draft ? 1 : SCALE)));
  let t = 0;
  const opaque = false;
  for (const x of extra.split(' ').filter((e) => e && !e.startsWith('frames='))) { const [k, v] = x.split('='); if (k === 'noshadow') S.noshadow = 1; else if (k === 't') t = +v; else S[k] = JSON.parse(v.replace(/(^|[^\d])\./g, '$10.').replace(/(\d)\.(?!\d)/g, '$1.0')); }
  const src = core.replace('//SCENE', `${S.bump ? '#define HASBUMP\n' : ''}#define WALKS ${S.walks ?? 48}\n#define STEPS ${S.steps ?? 110}\n#define STEPK ${S.stepk ?? '.85'}\n#define TOP ${S.top ?? '1.2'}\n#define BOUNCES ${S.bounces ?? 4}\n#define NEPS ${S.neps ?? '.0015'}\n#define IOR ${S.ior ?? '1.33'}\n#define GLS ${S.ior || S.gls ? 1 : 0}\n#define ZEN ${S.zen ?? '.0'}\n` + S.glsl);
  const base = path.join(here, 'out', file.replaceAll('/', '-'));
  const turns = frames ? (only ?? [...Array(frames).keys()]) : [...Array(PASSES).keys()];
  for (const turn of turns) {
    if (frames) t = turn / (frames - 1); else S.fo = turn * 500;
    const url = await p.evaluate(async ({ src, W, H, SPP, bg, S, part, opaque, t }) => {
      const c = document.createElement('canvas'); c.width = c.height = 1; const g = c.getContext('webgl2'); g.getExtension('EXT_color_buffer_float'); g.getExtension('EXT_float_blend');
      const sh = (ty, s) => { const o = g.createShader(ty); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(o)); return o; };
      const pr = g.createProgram(); g.attachShader(pr, sh(g.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0,1);}')); g.attachShader(pr, sh(g.FRAGMENT_SHADER, src)); g.linkProgram(pr);
      if (!g.getProgramParameter(pr, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(pr)); g.useProgram(pr);
      const u = (n) => g.getUniformLocation(pr, n); const lin = (v) => (v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); const srgb = (v) => (v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055);
      const bgS = [1, 3, 5].map((i) => parseInt(bg.slice(i, i + 2), 16) / 255), bgL = bgS.map(lin);
      if (u('uTxt')) { const k = document.createElement('canvas'); k.width = k.height = 2048; const x = k.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 2048, 2048); x.translate(1024, 1024); x.filter = 'blur(3px)'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
        if (S.font) { const ff = new FontFace('T', `url(${S.font})`); await ff.load(); document.fonts.add(ff); const fu = new FontFace('U', `url(${S.font2})`); await fu.load(); document.fonts.add(fu); } x.font = '600 250px T, Arial';
        const arc = (str, mid, r, sp) => { const w = [...str].map((c) => x.measureText(c).width * sp); let a = mid - w.reduce((q, v) => q + v, 0) / r / 2; [...str].forEach((c, i) => { a += w[i] / r / 2; x.save(); x.rotate(a); x.fillText(c, 0, -r); x.restore(); a += w[i] / r / 2; }); };
        if (S.draw) { x.setTransform(1,0,0,1,0,0); x.filter='none'; new Function('x','part',S.draw)(x,+part); }
        else if (S.txt === 'register') { x.setTransform(1, 0, 0, 1, 0, 0); x.filter = 'none'; x.scale(2, 2 * 1.576); // canvas squashed to the label's shape; red = print, green = pen
          x.strokeStyle = '#f00'; x.lineWidth = 5; x.strokeRect(46, 34, 932, 582); x.fillStyle = '#f00'; x.font = '600 104px T, Arial'; x.letterSpacing = '10px'; x.fillText('OPD REGISTER', 512, 188); x.letterSpacing = '0px'; x.lineWidth = 3; for (const y of [330, 440, 550]) { x.beginPath(); x.moveTo(110, y); x.lineTo(914, y); x.stroke(); }
          x.fillStyle = '#0f0'; x.font = '88px "Ink Free", "Segoe Print", cursive'; x.fillText('Front desk', 512, 318); x.fillText('Jan to June', 512, 428); x.fillText('Book 14', 512, 538); }
        else if (S.txt === 'carton') { x.setTransform(1, 0, 0, 1, 0, 0); x.filter = 'none'; x.textAlign = 'left'; // top half: label (red = black ink, green = red ink), bottom half: print on the front
          x.save(); x.scale(2, 1.79); x.fillStyle = '#f00'; x.font = '600 74px T, Arial'; x.fillText('Order 214', 60, 120); x.font = '46px T, Arial'; x.fillText('40 cartons, sunflower oil', 60, 196); x.fillText('Deliver by 2:30 pm', 60, 262); x.fillRect(60, 316, 904, 5); x.font = '600 62px T, Arial'; x.fillText('Mehta Traders', 60, 408); x.font = '46px T, Arial'; x.fillText('Andheri East, Mumbai', 60, 476); x.fillStyle = '#0f0'; x.fillRect(742, 60, 222, 92); x.restore();
          x.save(); x.translate(0, 1024); x.scale(2, 1.024 * 2 * .98); x.fillStyle = '#f00'; for (const ax of [700, 830]) { x.beginPath(); x.moveTo(ax, 130); x.lineTo(ax + 48, 210); x.lineTo(ax + 18, 210); x.lineTo(ax + 18, 330); x.lineTo(ax - 18, 330); x.lineTo(ax - 18, 210); x.lineTo(ax - 48, 210); x.fill(); } x.fillRect(640, 352, 256, 12); x.font = '600 66px T, Arial'; x.fillText('THIS SIDE', 96, 230); x.fillText('UP', 96, 304); x.restore(); }
        else { arc('20 KG', 0, 690, 1.06); arc('LOHA', Math.PI, 690, 1.06); }
        const t = g.createTexture(); g.activeTexture(g.TEXTURE5); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, k); g.generateMipmap(g.TEXTURE_2D); g.activeTexture(g.TEXTURE0); g.uniform1i(u('uTxt'), 5); }
      const run = async (W, H, SPP, shift) => {
        const tex = [0, 1].map(() => { const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texStorage2D(g.TEXTURE_2D, 1, g.RGBA32F, W, H); return t; });
        const fb = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, fb); tex.forEach((t, i) => g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0 + i, g.TEXTURE_2D, t, 0)); g.drawBuffers([g.COLOR_ATTACHMENT0, g.COLOR_ATTACHMENT1]);
        g.viewport(0, 0, W, H); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE); g.enable(g.SCISSOR_TEST);
        g.uniform2f(u('uRes'), W, H); g.uniform3fv(u('uBg'), bgL); g.uniform1i(u('uPart'), +part); g.uniform1f(u('uT'), t); g.uniform3fv(u('uCam'), S.cam ?? [0, 8, 1.2]); g.uniform3fv(u('uTgt'), S.tgt ?? [0, 0, 0]); g.uniform1f(u('uFov'), (S.fov ?? 28) * Math.PI / 180);
        g.uniform2fv(u('uShift'), shift); g.uniform3fv(u('uKey'), S.key ?? [-.75, 1, -.7]); g.uniform1f(u('uKeyI'), S.keyI ?? 15); g.uniform1f(u('uAmb'), S.amb ?? .42); g.uniform1f(u('uSoft'), S.soft ?? .38);
        const TS = S.ts ?? 200, per = 2; g.uniform1i(u('uSpp'), per); const px = new Float32Array(4);
        for (let f = 0; f < SPP / per; f++) { g.uniform1i(u('uFrame'), f + (S.fo ?? 0)); let k = 0; for (let y = 0; y < H; y += TS) for (let x = 0; x < W; x += TS) { g.scissor(x, y, TS, TS); g.drawArrays(g.TRIANGLES, 0, 3); if (++k % 12 === 0) g.flush(); } g.readBuffer(g.COLOR_ATTACHMENT0); g.readPixels(0, 0, 1, 1, g.RGBA, g.FLOAT, px); if (f % 8 === 0) await new Promise((r) => setTimeout(r)); }
        const out = [0, 1].map((i) => { g.readBuffer(g.COLOR_ATTACHMENT0 + i); const a = new Float32Array(W * H * 4); g.readPixels(0, 0, W, H, g.RGBA, g.FLOAT, a); return a; }); tex.forEach((t) => g.deleteTexture(t)); g.deleteFramebuffer(fb); return out;
      };
      const ref = (await run(24, 24, 800, S.ref ?? [5, 5]))[1]; const L0 = [0, 1, 2].map((k) => { let s = 0, w = 0; for (let i = 0; i < ref.length; i += 4) { s += ref[i + k]; w += ref[i + 3]; } return s / w; });
      const [A, B] = await run(W, H, SPP, S.shift ?? [0, 0]); const ex = S.exp ?? 1.25;
      const tone = (v) => { v *= ex; return srgb(v < .55 ? v : .55 + .45 * Math.tanh((v - .55) / .45)); };
      const im = new ImageData(W, H), D = im.data;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = ((H - 1 - y) * W + x) * 4, o = (y * W + x) * 4; const oa = A[i + 3], fa = B[i + 3], tot = oa + fa; const cov = oa / tot;
        let fA = 0, fc = [0, 0, 0]; if (fa > 0) { const T = [0, 1, 2].map((k) => srgb(Math.min(1, bgL[k] * Math.max(0, B[i + k] / fa / Math.max(L0[k], 1e-5))))); const r = T.map((v, k) => (bgS[k] > .004 ? v / bgS[k] : 1)); fA = Math.max(0, Math.min(1, 1 - Math.min(...r))); if (fA < .012 || S.noshadow) fA = 0; else fc = S.tint ?? [.05, .045, .09]; }
        const oc = oa > 0 ? [0, 1, 2].map((k) => tone(A[i + k] / oa)) : [0, 0, 0]; const al = cov + (1 - cov) * fA; const dz = (Math.random() - .5) / 255;
        for (let k = 0; k < 3; k++) { let v = al > 0 ? (oc[k] * cov + fc[k] * fA * (1 - cov)) / al : 0; if (opaque) v = v * al + bgS[k] * (1 - al); D[o + k] = 255 * Math.max(0, Math.min(1, v + dz)); } D[o + 3] = opaque ? 255 : Math.round(255 * al); }
      const c2 = document.createElement('canvas'); c2.width = W; c2.height = H; c2.getContext('2d').putImageData(im, 0, 0); g.getExtension('WEBGL_lose_context')?.loseContext(); return c2.toDataURL('image/png');
    }, { src, W, H, SPP: frames && !draft ? 110 : SPP, bg, S: { ...S, glsl: undefined }, part, opaque, t }).catch((e) => { console.log(file, String(e).slice(0, 1800)); return null; });
    if (!url) process.exit(1);
    fs.writeFileSync(`${base}-${frames ? 'f' + String(turn).padStart(2, '0') : 'p' + turn}.png`, Buffer.from(url.split(',')[1], 'base64'));
    console.log(`${file}: ${frames ? 'frame' : 'pass'} ${turn + 1} of ${frames || PASSES}`);
  }
  const out = path.join(root, 'public/images', file);
  if (!draft) execFileSync('python', [path.join(here, 'finish.py'), ...(frames ? ['film', base, turns.join(), out, bg] : [base, String(PASSES), `${out}.webp`])], { stdio: 'inherit' });
}
await b.close();
