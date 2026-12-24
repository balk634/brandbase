// Page transitions. Adapters run leave() while the next page loads, so a transition adds
// little or no latency. The look is set in engine/setup.ts.
import { gsap } from 'gsap';

type Transition = {
  /** `link` is what was pressed, if anything was. */
  leave: (fade: HTMLElement, link?: HTMLAnchorElement) => Promise<unknown> | gsap.core.Animation;
  enter: (fade: HTMLElement) => Promise<unknown> | gsap.core.Animation;
};

let current: Transition = {
  leave: (el) => gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }),
  enter: (el) => gsap.to(el, { autoAlpha: 0, duration: 0.2 }),
};

export const setTransition = (t: Transition) => { current = t; };
const layer = () => document.getElementById('fade') as HTMLElement;

// While the layer is up the next page holds its CSS opening (.is-turning in site.css).
const turning = (on: boolean) => document.documentElement.classList.toggle('is-turning', on);

export const playLeave = (link?: HTMLAnchorElement) => {
  gsap.killTweensOf(layer()); // a quick second press, while the last page is still clearing
  return Promise.resolve(current.leave(layer(), link)).then(() => turning(true));
};
export const playEnter = () => {
  setTimeout(() => turning(false), 140); // the opening starts as the layer clears, not after it
  return Promise.resolve(current.enter(layer()));
};
/** Clear the fade with no animation (bfcache restores, aborted navigations). */
export const resetFade = () => {
  turning(false);
  const el = layer();
  if (!el) return;
  gsap.killTweensOf(el);
  gsap.set(el, { autoAlpha: 0, clearProps: 'clipPath' });
};
