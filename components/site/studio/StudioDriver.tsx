'use client';
// Motion on Work, About, Contact and Pricing.
//   Work: the phone screens scroll inside the glass as the page does.
//   About: the row of things travels sideways with the scroll, and each rule's object is set down as its sheet
//   arrives. (The rules stack with CSS sticky, no JS.)
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePage } from '@/engine/next';

gsap.registerPlugin(ScrollTrigger);

export function StudioDriver() {
  usePage(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('[data-scroll-site]').forEach((img) => {
        gsap.to(img, { yPercent: -42, ease: 'none', scrollTrigger: { trigger: img.closest('li'), start: 'top 75%', end: 'bottom top', scrub: 0.6 } });
      });
      gsap.utils.toArray<HTMLElement>('[data-proof]').forEach((img, i) => {
        if (img.getBoundingClientRect().top < innerHeight) return;
        gsap.set(img, { yPercent: 28, rotation: i % 2 ? -16 : 16, scale: 0.86, autoAlpha: 0 });
        ScrollTrigger.create({ trigger: img.closest('li'), start: 'top 62%', once: true, onEnter: () => gsap.to(img, { yPercent: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: 0.9, ease: 'back.out(1.35)', clearProps: 'all' }) });
      });
      const row = document.querySelector<HTMLElement>('[data-things]');
      if (row) {
        gsap.to(row, { x: () => Math.min(0, innerWidth - row.scrollWidth), ease: 'none', scrollTrigger: { trigger: row, start: 'top 100%', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true } });
      }
    });
    return () => mm.revert();
  });
  return null;
}
