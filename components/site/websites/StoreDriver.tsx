'use client';
// Motion for the eCommerce page.
//   (The box lands and the bars line up in CSS, store.css.)  Checkout: each obstacle is struck out as you reach it.
//   Packing: the box fills, closes and gets its label as you scroll (packing.ts).  Shelf: the bars slide in.  Month: the soap arrives whole and is worn down day by day.  Weeks: the squares fill.
// Everything is there without it: no JS and reduced motion show the finished page.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePage } from '@/engine/next';
import { ease } from '@/engine';
import { packing } from './packing';

gsap.registerPlugin(ScrollTrigger);

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];

export function StoreDriver() {
  usePage(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference) and (min-height: 560px)', () => {
      const box = $('[data-packing]');
      return box ? packing(box) : undefined;
    });
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const once = (trigger: Element | null, start: string, onEnter: () => void) => {
        if (trigger) ScrollTrigger.create({ trigger, start, once: true, onEnter });
      };

      $$('.st-pairs li').forEach((li) => {
        gsap.set(li, { '--struck': '0%' });
        once(li, 'top 76%', () => { gsap.to(li, { '--struck': '100%', duration: 0.7, delay: 0.15, ease: 'power2.inOut' }); });
      });

      const bars = $$('.st-row > span');
      gsap.set(bars, { x: 130, autoAlpha: 0 });
      once($('.st-row'), 'top 82%', () => { gsap.to(bars, { x: 0, autoAlpha: 1, duration: 0.8, ease: ease.out, stagger: 0.035, clearProps: 'transform,opacity,visibility' }); });

      const days = $$('[data-day] > span');
      gsap.set(days, { scale: 1.6, autoAlpha: 0 });
      once($('.st-days'), 'top 78%', () => { gsap.to(days, { scale: 1, autoAlpha: 1, duration: 0.8, ease: ease.out, stagger: 0.2, clearProps: 'transform,opacity,visibility' }); });

      const weeks = $$('.st-weeks li');
      gsap.set(weeks, { scale: 0.4, autoAlpha: 0 });
      once($('.st-weeks'), 'top 80%', () => { gsap.to(weeks, { scale: 1, autoAlpha: 1, duration: 0.6, ease: ease.out, stagger: 0.09, clearProps: 'transform,opacity,visibility' }); });

      const long = $('.st-real .phone img');
      if (long) gsap.fromTo(long, { yPercent: 0 }, { yPercent: -9, ease: 'none', scrollTrigger: { trigger: '.st-real', start: 'top 60%', end: 'bottom top', scrub: 0.6 } });
    });
  });
  return null;
}
