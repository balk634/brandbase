// Native scroll. No smooth-scroll library: the page scrolls the way the visitor's phone or
// trackpad already does, and ScrollTrigger reads window scroll directly.
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap } from 'gsap';
import { prefersReducedMotion } from './env';

gsap.registerPlugin(ScrollTrigger);

const HEADER_OFFSET = 72;
let started = false;
const listeners = new Set<(s: ScrollState) => void>();

type ScrollState = { y: number; velocity: number };
const state: ScrollState = { y: 0, velocity: 0 };

export function initScroll() {
  if (started) return;
  started = true;
  addEventListener('scroll', nativeTick, { passive: true });
  nativeTick();
}

function nativeTick() {
  // Nothing here measures the page: a height read on every scroll event would force a layout.
  state.velocity = scrollY - state.y;
  state.y = scrollY;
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
  // A band has room of its own above its words, so it fills the screen from the very top. Anything else clears the header.
  const top = el.getBoundingClientRect().top + scrollY - (el.hasAttribute('data-tone') ? 0 : HEADER_OFFSET);
  scrollTo({ top, behavior: behavior() });
}
/** Scroll the page to an absolute y, with no header offset (focus-driven moves inside pinned sections). */
export function scrollToY(y: number, immediate = false) {
  scrollTo({ top: y, behavior: immediate ? 'instant' : behavior() });
}
