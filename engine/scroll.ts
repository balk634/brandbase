// Native scroll. No smooth-scroll library: the page scrolls the way the visitor's phone or
// trackpad already does, and ScrollTrigger reads window scroll directly.
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap } from 'gsap';
import { prefersReducedMotion } from './env';

gsap.registerPlugin(ScrollTrigger);

const HEADER_OFFSET = 72;
let started = false;
const listeners = new Set<(s: ScrollState) => void>();

export type ScrollState = { y: number; velocity: number; progress: number };
const state: ScrollState = { y: 0, velocity: 0, progress: 0 };

export function initScroll() {
  if (started) return;
  started = true;
  addEventListener('scroll', nativeTick, { passive: true });
  nativeTick();
}

function nativeTick() {
  const max = document.documentElement.scrollHeight - innerHeight;
  state.velocity = scrollY - state.y;
  state.y = scrollY;
  state.progress = max > 0 ? scrollY / max : 0;
  listeners.forEach((fn) => fn(state));
}

export const onScroll = (fn: (s: ScrollState) => void) => {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
};
export const scrollState = () => state;
// Kept for callers that paused the smooth scroller (menu, transitions); native scroll needs nothing.
export const stopScroll = () => {};
export const startScroll = () => {};

const behavior = (): ScrollBehavior => (prefersReducedMotion() ? 'instant' : 'smooth');

export function resetScroll() {
  scrollTo({ top: 0, behavior: 'instant' });
  state.y = 0;
  state.velocity = 0;
}
export function scrollToTarget(target: string | HTMLElement | number) {
  if (typeof target === 'number') { scrollTo({ top: target, behavior: behavior() }); return; }
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;
  const top = el.getBoundingClientRect().top + scrollY - HEADER_OFFSET;
  scrollTo({ top, behavior: behavior() });
}
/** Scroll the page to an absolute y, with no header offset (focus-driven moves inside pinned sections). */
export function scrollToY(y: number, immediate = false) {
  scrollTo({ top: y, behavior: immediate ? 'instant' : behavior() });
}
