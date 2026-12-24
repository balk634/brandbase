'use client';
// Motion for the custom web design page.
//   (The bell lands on the desk in CSS, bespoke.css.)  Rack: the keys swing onto their hooks, left to right.  Weeks: they go by
//   with the scroll, and each step fills its own days.
//   Sites: each picture drifts a little inside its frame as you pass.
// Everything is there without it: no JS and reduced motion show the finished page.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePage } from '@/engine/next';

gsap.registerPlugin(ScrollTrigger);

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];

export function BespokeDriver() {
  usePage(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const once = (trigger: Element | null, start: string, onEnter: () => void) => {
        if (trigger) ScrollTrigger.create({ trigger, start, once: true, onEnter });
      };

      const hung = $$('.cw-rack__hang');
      gsap.set(hung, { rotation: (i) => (i % 2 ? 16 : -14) });
      once($('.cw-rack'), 'top 78%', () => { gsap.to(hung, { rotation: 0, duration: 2.6, ease: 'elastic.out(1.4, 0.24)', stagger: 0.05, clearProps: 'transform' }); });

      const weeks = $('.cw-weeks');
      if (weeks) gsap.fromTo(weeks, { '--t': 0 }, { '--t': 4, ease: 'none', scrollTrigger: { trigger: weeks, start: 'top 82%', end: 'bottom 98%', scrub: 0.5 } });

      $$('.cw-site__pic img').forEach((img) => {
        gsap.fromTo(img, { yPercent: 0 }, { yPercent: -7, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    });
  });
  return null;
}
