// First-load sequence. Progress follows REAL work (fonts + critical images), eased by GSAP,
// with a floor so it reads as intentional and a ceiling so it never becomes a usability problem.
// The shutter only plays on the first visit of a session; repeat visits open straight away.
// The loader never waits for JavaScript: CSS rolls the shutter up by itself (site.css, loader-roll).
// If the bundle boots early enough, JS takes over (html.loader-js) and shows real progress;
// if it boots late (slow phones), JS lets the CSS roll finish. Times count from navigation start.
import { gsap } from 'gsap';
import { ease, prefersReducedMotion } from './env';

let format = (p: number) => String(Math.round(p)).padStart(3, '0');
/** Customize the counter text (the loader clock). p goes 0 → 100. */
export const setLoaderFormat = (fn: (p: number) => string) => { format = fn; };
let exit: ((root: HTMLElement) => gsap.core.Timeline) | null = null;
/** Replace the exit choreography (the loader → hero handoff). Return a timeline. */
export const setLoaderExit = (fn: (root: HTMLElement) => gsap.core.Timeline) => { exit = fn; };

const MIN = 0.85; // seconds since navigation: long enough to read as a designed moment
const MAX = 1.05; // seconds since navigation; with the exit the loader is gone by about 2 s
const LATE = 0.8; // JS booting after this leaves the shutter to CSS
const KEY = 'bb-shutter-opened';

function criticalAssets(): Promise<unknown>[] {
  const imgs = [...document.querySelectorAll<HTMLImageElement>('img[data-critical]')];
  return [document.fonts.ready, ...imgs.map((i) => (i.complete ? Promise.resolve() : i.decode().catch(() => {})))];
}

function seen() {
  try { return sessionStorage.getItem(KEY) === '1'; } catch { return false; }
}
function markSeen() {
  try { sessionStorage.setItem(KEY, '1'); } catch { /* private mode */ }
}

export async function runLoader(): Promise<void> {
  const root = document.getElementById('loader');
  if (!root) return;
  if (seen()) return finish(root);
  markSeen();
  if (prefersReducedMotion()) return finish(root); // CSS never shows it under reduced motion
  if (performance.now() / 1000 > LATE) {
    // Booted late: the CSS roll is already scheduled or running. Let it finish.
    await Promise.race([Promise.all(root.getAnimations().map((a) => a.finished)), wait(1.6)]);
    return finish(root);
  }
  document.documentElement.classList.add('loader-js');
  const count = root.querySelector<HTMLElement>('[data-loader-count]');
  const tasks = criticalAssets();
  let done = 0;
  const shown = { v: 0 };
  const target = { v: 0 };
  tasks.forEach((t) => t.then(() => { done++; target.v = (done / tasks.length) * 100; }));

  await new Promise<void>((resolve) => {
    const tick = () => {
      const elapsed = performance.now() / 1000;
      const timeCap = Math.min(100, (elapsed / MIN) * 100);
      const goal = elapsed > MAX ? 100 : Math.min(target.v, timeCap);
      shown.v += (goal - shown.v) * 0.2;
      if (goal === 100 && shown.v > 99.5) shown.v = 100;
      if (count) count.textContent = format(shown.v);
      if (shown.v === 100) { gsap.ticker.remove(tick); resolve(); }
    };
    gsap.ticker.add(tick);
  });

  if (exit) { await exit(root); return finish(root); }
  await gsap.to(root, { yPercent: -100, duration: 0.9, ease: ease.inOut });
  finish(root);
}

// Hide rather than remove: in React apps the loader node belongs to React.
function finish(root: HTMLElement) {
  root.hidden = true;
  document.documentElement.classList.add('is-loaded');
}

const wait = (s: number) => new Promise((r) => setTimeout(r, s * 1000));
