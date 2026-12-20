// Project motion. Runs once on the client before the first page.
// No intro screen: the page is usable the moment it paints. Between pages a paper-coloured
// curtain fades in and out quickly so the swap never flashes half-reset content.
import { gsap } from 'gsap';
import { setTransition } from '@/engine';

export function setup() {
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c.querySelector('.curtain__panel'), { yPercent: 0 })
      .fromTo(c, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.18, ease: 'power1.out' }),
    enter: (c) => gsap.to(c, { autoAlpha: 0, duration: 0.25, ease: 'power1.out', delay: 0.02 }),
  });
}
