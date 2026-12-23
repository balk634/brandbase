// Page transitions. Adapters run leave() while the next page loads, so a transition adds
// little or no latency. The look is a quick fade through white, set in motion/setup.ts.
import { gsap } from 'gsap';

export type Transition = {
  leave: (fade: HTMLElement) => Promise<unknown> | gsap.core.Animation;
  enter: (fade: HTMLElement) => Promise<unknown> | gsap.core.Animation;
};

let current: Transition = {
  leave: (el) => gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }),
  enter: (el) => gsap.to(el, { autoAlpha: 0, duration: 0.2 }),
};

export const setTransition = (t: Transition) => { current = t; };
const layer = () => document.getElementById('fade') as HTMLElement;

// While the white layer is up the next page holds its CSS opening (.is-turning in site.css).
const turning = (on: boolean) => document.documentElement.classList.toggle('is-turning', on);

export const playLeave = () => Promise.resolve(current.leave(layer())).then(() => turning(true));
export const playEnter = () => Promise.resolve(current.enter(layer())).finally(() => turning(false));
/** Clear the fade with no animation (bfcache restores, aborted navigations). */
export const resetFade = () => {
  turning(false);
  const el = layer();
  if (!el) return;
  gsap.killTweensOf(el);
  gsap.set(el, { autoAlpha: 0 });
};
