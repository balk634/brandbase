'use client';
// Motion for the premium static websites page.
//   Sign: leans with the scroll (it drops, swings and turns to Open in CSS, static.css).  Visit: a thread runs through the five screens, in order.
//   Year: the months fill one after another.  Calendar: the days are taken up in turn.  Café: its phone scrolls with you.
// Everything is there without it: no JS and reduced motion show the finished page.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePage } from '@/engine/next';
import { ease } from '@/engine';

gsap.registerPlugin(ScrollTrigger);

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];

export function StaticDriver() {
  usePage(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const once = (trigger: Element | null, start: string, onEnter: () => void) => {
        if (trigger) ScrollTrigger.create({ trigger, start, once: true, onEnter });
      };

      const sign = $('.ps-sign');
      if (sign) {
        // It keeps a little of the page's movement. Set through `rotate`, which its CSS swing also uses, so the
        // two never add up: the swing wins while it plays.
        const sway = { deg: 0 };
        const lean = gsap.quickTo(sway, 'deg', { duration: 1.1, ease: 'power2.out', onUpdate: () => { sign.style.rotate = `${sway.deg.toFixed(2)}deg`; } });
        let rest = 0;
        ScrollTrigger.create({
          trigger: '.ps-hero', start: 'top top', end: 'bottom top',
          onUpdate: (self) => {
            if (scrollY < 40) return;
            lean(gsap.utils.clamp(-6, 6, self.getVelocity() / -260));
            clearTimeout(rest);
            rest = window.setTimeout(() => lean(0), 120);
          },
        });
      }

      const thread = $('[data-thread]');
      if (thread) {
        gsap.set(thread, { '--drawn': 0 });
        once($('.ps-visit__row'), 'top 72%', () => { gsap.to(thread, { '--drawn': 1, duration: 2.2, ease: 'power2.inOut' }); });
      }

      const months = $$('.ps-year li');
      gsap.set(months, { '--paid': 0 });
      once($('.ps-year'), 'top 74%', () => { gsap.to(months, { '--paid': 1, duration: 0.7, ease: ease.out, stagger: 0.075, delay: 0.25 }); });

      const days = $$('.ps-cal__step');
      gsap.set(days, { clipPath: 'inset(0 100% 0 0 round 0.9rem)' });
      once($('.ps-cal'), 'top 72%', () => {
        gsap.to(days, { clipPath: 'inset(0 0% 0 0 round 0.9rem)', duration: 0.9, ease: ease.inOut, stagger: 0.28, clearProps: 'clipPath' });
      });

      const long = $('[data-pan] img');
      if (long) gsap.fromTo(long, { yPercent: 0 }, { yPercent: -52, ease: 'none', scrollTrigger: { trigger: '.ps-real', start: 'top 60%', end: 'bottom top', scrub: 0.6 } });
    });
  });
  return null;
}
