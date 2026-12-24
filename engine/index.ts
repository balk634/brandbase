// Engine core: framework-agnostic page lifecycle. No DOM access at import time (SSR-safe).
// A framework adapter calls:
//   boot(setup)            once, on first load: setup → page init → intro
//   leave() → cleanup()    before the route swaps (leave can run in parallel with the fetch)
//   enter()                after the new page is in the DOM: init → enter animation → intro
// Project code hooks in with onPage(fn): fn runs on every page load inside a gsap.context, so the
// tweens and ScrollTriggers it creates are reverted automatically. Return a cleanup for the rest.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initScroll, resetScroll, startScroll, stopScroll } from './scroll';
import { initReveals } from './reveal';
import { playEnter, playLeave, resetFade } from './transition';
import { prefersReducedMotion } from './env';

export { onScroll, scrollState, scrollToTarget, scrollToY, stopScroll, startScroll } from './scroll';
export { setTransition, resetFade } from './transition';
export { ease, isTouch, isMobile, prefersReducedMotion } from './env';

export type PageFn = (page: { intro: gsap.core.Timeline; path: string }) => void | (() => void);
const pageFns = new Set<PageFn>();
const cleanups: (() => void)[] = [];
let ctx: gsap.Context | null = null;
let intro: gsap.core.Timeline | null = null;
let ready = false;
let booted = false;

/** Run fn on every page load (and now, if a page is ready). Returns an unsubscribe. */
export function onPage(fn: PageFn) {
  pageFns.add(fn);
  if (ready) runPageFn(fn);
  return () => { pageFns.delete(fn); };
}

function runPageFn(fn: PageFn) {
  ctx?.add(() => {
    const c = fn({ intro: intro!, path: location.pathname });
    if (typeof c === 'function') cleanups.push(c);
  });
}

// Flags on <html>. Re-applied on every page because some routers swap root attributes.
function syncFlags() {
  const h = document.documentElement.classList;
  h.add('js', 'is-booted');
  h.toggle('motion', !prefersReducedMotion());
}

function initPage(fromTransition = false) {
  syncFlags();
  ctx = gsap.context(() => {
    intro = initReveals(document);
  });
  ready = true;
  pageFns.forEach(runPageFn);
  if (fromTransition) requestAnimationFrame(() => ScrollTrigger.refresh());
  watchHeight();
}

// When the page changes height (a demo plays, an answer opens, a font arrives) every trigger below it has moved.
// One safe refresh covers it: ScrollTrigger waits for the scroll to stop, so it never interrupts a swipe.
function watchHeight() {
  const main = document.getElementById('main');
  if (!main || typeof ResizeObserver === 'undefined') return;
  let height = main.offsetHeight;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const watch = new ResizeObserver(([e]) => {
    const now = Math.round(e.contentRect.height);
    if (Math.abs(now - height) < 2) return;
    height = now;
    clearTimeout(timer);
    timer = setTimeout(() => ScrollTrigger.refresh(true), 250);
  });
  watch.observe(main);
  cleanups.push(() => { watch.disconnect(); clearTimeout(timer); });
}

/** First load. `setup` runs once on the client before the first page: register
 *  setTransition and global modules there. */
export async function boot(setup?: () => void) {
  if (booted) return;
  booted = true;
  syncFlags();
  setup?.();
  initPage();
  setTimeout(initScroll, 0);
  // Anything a page adds to `intro` starts once the fonts are in. Headlines do not wait: their opening is CSS.
  await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 900))]);
  startScroll();
  intro?.play();
}

/** Play the leave animation (resolve when the screen is covered). */
export async function leave(link?: HTMLAnchorElement) {
  stopScroll();
  await playLeave(link);
}

/** Tear down the current page: reverts every tween, ScrollTrigger and split. */
export function cleanup() {
  if (!ready) return;
  ready = false;
  intro?.kill();
  intro = null;
  cleanups.splice(0).forEach((c) => c());
  ctx?.revert();
  ctx = null;
}

/** Init the new page. `transition: false` for back/forward, where no leave ran. */
export async function enter({ transition = true, scrollTop = true } = {}) {
  if (!booted) return;
  cleanup();
  if (scrollTop) resetScroll();
  initPage(true);
  if (transition) await playEnter();
  else resetFade();
  startScroll();
  intro?.play();
}
