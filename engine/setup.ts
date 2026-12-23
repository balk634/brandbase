// Project motion. Runs once on the client before the first page.
// No intro screen: the page is usable the moment it paints. Between pages a white layer fades in
// and out quickly so the swap never flashes half-reset content.
import { gsap } from 'gsap';
import { setTransition } from '@/engine';

export function setup() {
  setTransition({
    leave: (el) => gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.18, ease: 'power1.out' }),
    enter: (el) => gsap.to(el, { autoAlpha: 0, duration: 0.25, ease: 'power1.out', delay: 0.02 }),
  });
}
