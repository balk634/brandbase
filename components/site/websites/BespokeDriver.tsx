'use client';
// Motion for the custom web design page.
//   (The bell lands on the desk in CSS, bespoke.css.)  Rack: the keys swing onto their hooks, left to right.  Weeks: the bars grow in order.
//   Sites: each picture drifts a little inside its frame as you pass.
// Everything is there without it: no JS and reduced motion show the finished page.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePage } from '@/engine/next';
import { ease } from '@/engine';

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

      const bars = $$('.cw-weeks__bar');
      gsap.set(bars, { scaleX: 0, transformOrigin: '0 50%' });
      once($('.cw-weeks'), 'top 72%', () => { gsap.to(bars, { scaleX: 1, duration: 1, ease: ease.inOut, stagger: 0.24, clearProps: 'transform' }); });

      $$('.cw-site__pic img').forEach((img) => {
        gsap.fromTo(img, { yPercent: 0 }, { yPercent: -7, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    });
  });
  return null;
}
