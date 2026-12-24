'use client';
// Motion for /custom-systems. The mess falls out of the sheet as you leave it; the finished tools move.
//   Tools: stock bars fill, the van drives its route.  Steps: a pen circles the place where the work breaks.
// Everything is visible without it: no JS and reduced motion show the finished page.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePage } from '@/engine/next';
import { ease } from '@/engine';

gsap.registerPlugin(ScrollTrigger);

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];

export function CustomDriver() {
  usePage(() => {
    const van = $('[data-van]');
    const route = $<SVGPathElement>('[data-route]');
    // The van and its road share one drawing, so a point on the road is where the van goes. No plugin needed.
    const drive = { at: 0.62 };
    const length = route?.getTotalLength() ?? 0;
    const park = () => {
      const p = route?.getPointAtLength(length * drive.at);
      if (p) van?.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
    };
    park();

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const once = (trigger: Element | null, start: string, onEnter: () => void) => {
        if (trigger) ScrollTrigger.create({ trigger, start, once: true, onEnter });
      };

      const hero = $('.cs-hero');
      const drops = $$('[data-drop]', hero ?? document);
      if (hero && drops.length) {
        const deep = (el: HTMLElement) => hero.getBoundingClientRect().bottom - el.getBoundingClientRect().top + 60; // past the foot of the sheet
        const fall = gsap.timeline({ paused: true });
        drops.forEach((el, i) => {
          const odd = (i * 37) % 17; // looks random, falls the same way every time
          fall.to(el, { y: () => deep(el), rotation: (odd - 8) * 7, color: '#0e0f2b', duration: 0.95, ease: 'power2.in' }, odd * 0.035);
        });
        ScrollTrigger.create({ trigger: hero, start: 'top top-=110', onEnter: () => fall.timeScale(1).play(), onLeaveBack: () => fall.timeScale(1.6).reverse() });
      }

      $$('.tl').forEach((el) => {
        gsap.set(el, { y: 90, rotation: 2.5 });
        once(el.parentElement, 'top 72%', () => { gsap.to(el, { y: 0, rotation: 0, duration: 1.1, ease: ease.out, clearProps: 'transform' }); });
      });
      const bars = $$('[data-bar]');
      gsap.set(bars, { scaleX: 0, transformOrigin: '0% 50%' });
      once($('.tl--ops'), 'top 75%', () => { gsap.to(bars, { scaleX: 1, duration: 1.1, ease: ease.out, stagger: 0.12, delay: 0.25 }); });

      if (van && route) {
        gsap.set(route, { strokeDasharray: 1, strokeDashoffset: 1 });
        once($('.tl--apps'), 'top 70%', () => {
          drive.at = 0;
          park();
          gsap.timeline({ delay: 0.3 })
            .to(route, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' })
            .to(drive, { at: 0.62, duration: 3, ease: 'power1.inOut', onUpdate: park }, 0.5);
        });
      }

      const stages = $$('[data-stage]');
      gsap.set(stages, { autoAlpha: 0, y: 60 });
      const pen = $('[data-pen]');
      if (pen) gsap.set(pen, { strokeDasharray: 1, strokeDashoffset: 1 });
      once($('.cs-steps'), 'top 80%', () => {
        gsap.to(stages, { autoAlpha: 1, y: 0, duration: 0.9, ease: ease.out, stagger: 0.18 });
        if (pen) gsap.to(pen, { strokeDashoffset: 0, duration: 0.9, delay: 0.7, ease: 'power2.inOut' });
      });
    });
  });
  return null;
}
