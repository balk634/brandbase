'use client';
// Motion for /foodbase. Each move is something a restaurant does:
//   Hero: plates are set down on the table, then cleared to the sides as you scroll.
//   Room: tables are laid one after another.  Order: the bill slides out sideways, like paper from a printer.
//   Gyoza: sold one by one with the scroll.  Bag: handed over.  Owner: messages drop in.
// Everything is visible without it: no JS and reduced motion show the finished page.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePage } from '@/engine/next';
import { ease } from '@/engine';

gsap.registerPlugin(ScrollTrigger);

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];

export function FoodbaseDriver() {
  usePage(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const once = (trigger: Element | null, start: string, onEnter: () => void) => {
        if (trigger) ScrollTrigger.create({ trigger, start, once: true, onEnter });
      };

      // ---------- Hero: the plates are cleared to the sides (they are set down in CSS, foodbase.css) ----------
      const away: [number, number, number][] = [[-46, 14, -50], [46, -10, 60], [44, 26, 40], [-34, 40, -60], [10, 60, 14]];
      $$('[data-plate]').forEach((el, i) => {
        const [x, y, r] = away[i];
        gsap.to(el, { xPercent: x, yPercent: y, rotation: r * 0.5, ease: 'none', scrollTrigger: { trigger: '.fb-hero', start: 'top top', end: 'bottom top', scrub: 0.5 } });
      });

      // ---------- The room ----------
      const mail = $('[data-mail]');
      if (mail) {
        gsap.set(mail, { autoAlpha: 0, y: 40, rotation: 3 });
        once(mail, 'top 88%', () => { gsap.to(mail, { autoAlpha: 1, y: 0, rotation: 0, duration: 0.9, delay: 0.25, ease: 'back.out(1.4)' }); });
      }
      const tables = $$('[data-table]');
      if (tables.length) {
        gsap.set(tables, { autoAlpha: 0, scale: 0.82, y: 40 });
        ScrollTrigger.batch(tables, {
          start: 'top 92%', once: true,
          onEnter: (els) => gsap.to(els, { autoAlpha: 1, scale: 1, y: 0, duration: 0.9, ease: ease.out, stagger: 0.07, clearProps: 'transform' }),
        });
      }

      // ---------- The order ----------
      const panels = $$('[data-panel]');
      gsap.set(panels.slice(0, 2), { y: 90 });
      once($('[data-order]'), 'top 88%', () => { gsap.to(panels.slice(0, 2), { y: 0, duration: 1.1, ease: ease.out, stagger: 0.12, clearProps: 'transform' }); });
      const tab = $('[data-tab]');
      if (tab) {
        gsap.set(tab, { clipPath: 'inset(0% 100% 0% 0%)' });
        once(tab.parentElement, 'top 92%', () => { gsap.to(tab, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, delay: 0.2, ease: 'steps(20)', clearProps: 'clipPath' }); });
      }

      // ---------- Forty gyoza ----------
      const tray = $('[data-gyoza]');
      if (tray) {
        const ones = $$('[data-turn]', tray);
        const left = $('[data-left]', tray)!;
        const made = ones.length;
        let shown = -1;
        const show = (n: number) => {
          if (n === shown) return;
          shown = n;
          left.textContent = String(n);
          ones.forEach((el) => el.classList.toggle('is-sold', Number(el.dataset.turn) >= n));
          tray.classList.toggle('is-out', n === 0);
        };
        show(made);
        ScrollTrigger.create({
          trigger: '.gyo__tray', start: 'top 62%', end: 'bottom 62%',
          onUpdate: (self) => show(Math.round(made * (1 - self.progress))),
          onRefresh: (self) => show(Math.round(made * (1 - self.progress))),
        });
      }

      // ---------- The bag ----------
      const bag = $('[data-bag] img');
      if (bag) {
        gsap.fromTo(bag, { yPercent: 24, rotation: -12 }, { yPercent: -4, rotation: 5, ease: 'none', scrollTrigger: { trigger: '[data-bag]', start: 'top bottom', end: 'bottom 30%', scrub: 0.6 } });
      }

      // ---------- Messages ----------
      const pings = $$('[data-ping]');
      gsap.set(pings, { autoAlpha: 0, y: -50, scale: 0.94 });
      once($('[data-pings]'), 'top 80%', () => { gsap.to(pings, { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: 'back.out(1.3)', stagger: 0.55 }); });
    });
  });
  return null;
}
