// Project motion for The Counter. Runs once on the client before the first page.
// The rolling shutter is the one continuity device: it is the loader, the page transition,
// the menu and the footer. It always travels vertically and always on expo.inOut.
import { gsap } from 'gsap';
import { ease, setLoaderExit, setLoaderFormat, setTransition } from '@/engine';

const OPEN = 9 * 3600 + 58 * 60; // 09:58:00, two minutes before the shutter goes up

const clock = (s: number) => {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60);
  return [h, m, sec].map((n) => String(n).padStart(2, '0')).join(':');
};

export function setup() {
  // Loader: the clock runs from 09:58:00 to 10:00:00 as fonts and the hero image load.
  setLoaderFormat((p) => clock(OPEN + Math.round(p * 1.2)));

  // Loader exit: the shutter rolls up into its housing; the lip leaves last.
  setLoaderExit((root) => {
    const tl = gsap.timeline();
    tl.to(root.querySelector('.loader__paint'), { yPercent: -18, opacity: 0, duration: 0.45, ease: ease.soft }, 0)
      .to(root, { yPercent: -100, duration: 0.75, ease: ease.inOut }, 0.08);
    return tl;
  });

  // Page transition: the shutter comes down, the route swaps behind it, the shutter goes up.
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { yPercent: -100 }, { yPercent: 0, duration: 0.75, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { yPercent: -100, duration: 0.9, ease: ease.inOut, delay: 0.05 })
      .set(c, { autoAlpha: 0 }),
  });
}
