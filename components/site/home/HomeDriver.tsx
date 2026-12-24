'use client';
// Motion on the homepage, apart from the demos (each demo moves itself, see useDemo).
//   Opening sentence: CSS wipes the colours in and drops the objects beside them, so it starts at first paint.
//   Then its first word, "clinics", opens until it is the MedBase panel.
//   Register: slides off the page as the queue takes over.  Phones: the sites scroll inside the glass.
//   Stairs: rise one after another. Reduced motion and no JS show the finished page.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePage } from '@/engine/next';
import { ease } from '@/engine';
import { opening } from './opening';

gsap.registerPlugin(ScrollTrigger);

export function HomeDriver() {
  usePage(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const open = document.querySelector<HTMLElement>('[data-open]');
      const close = open ? opening(open) : undefined;

      const register = document.querySelector('[data-register]');
      if (register) {
        gsap.fromTo(register, { yPercent: -16, rotation: -6 }, {
          yPercent: 34, rotation: 9, ease: 'none',
          scrollTrigger: { trigger: '.hp--clinics', start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        });
      }

      const row = document.querySelector<HTMLElement>('[data-shops]');
      if (row) {
        gsap.utils.toArray<HTMLElement>('[data-shop]', row).forEach((img, i) => {
          gsap.to(img, { yPercent: -30 - (i % 3) * 9, ease: 'none', scrollTrigger: { trigger: row, start: 'top 92%', end: 'bottom top', scrub: 0.6 } });
        });
        if (innerWidth >= 900) { // below that the row is an ordinary sideways scroller
          gsap.fromTo(row.children, { x: 0 }, { x: () => Math.min(0, innerWidth - row.scrollWidth), ease: 'none', scrollTrigger: { trigger: row, start: 'top 80%', end: 'bottom 10%', scrub: 0.6, invalidateOnRefresh: true } });
        }
      }

      const stairs = document.querySelector('[data-stairs]');
      if (stairs) {
        // A refresh (the page changed height) would strand a tween that is waiting on a trigger of its own
        const steps = gsap.utils.toArray<HTMLElement>('li > div', stairs);
        gsap.set(steps, { y: 0, yPercent: 101 });
        ScrollTrigger.create({
          trigger: stairs, start: 'top 72%', once: true,
          onEnter: () => gsap.to(steps, { yPercent: 0, duration: 1.1, stagger: 0.1, ease: ease.out }),
        });
      }
      return close;
    });
    return () => mm.revert();
  });
  return null;
}
