'use client';
// Motion for /foodbase. Each move is something a restaurant does:
//   Hero: plates are set down on the table, then cleared to the sides as you scroll.
//   Room: tables are laid one after another.  Order: the bill slides out sideways, like paper from a printer,
//   and one plate goes from the waiter's phone to the kitchen's line to the bill's.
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

      const plate = $('[data-trip]');
      const order = plate?.closest<HTMLElement>('[data-order]');
      if (plate && order) {
        const id = plate.dataset.trip;
        const from = () => $(`[data-dish="${id}"] img`, order), lines = () => $$(`[data-line="${id}"]`, order);
        const mid = (el: Element, share: number, o: DOMRect) => { const r = el.getBoundingClientRect(); return { x: r.left - o.left + r.width * share, y: r.top - o.top + r.height / 2 }; };
        const swing = gsap.parseEase('sine.inOut');
        const run = { p: 0 };
        const draw = () => {
          const start = from(), [ticket, bill] = lines(), p = run.p;
          const flying = p > 0.004 && p < 0.996 && !!start && !!ticket && !!bill;
          plate.style.visibility = flying ? 'visible' : 'hidden';
          ticket?.style.setProperty('--lit', flying ? Math.max(0, 1 - Math.abs(p - 0.47) * 9).toFixed(2) : '0');
          bill?.style.setProperty('--lit', p > 0.9 ? Math.max(0, 1 - Math.abs(p - 0.97) * 14).toFixed(2) : '0');
          if (!flying) return;
          const o = order.getBoundingClientRect();
          const a = mid(start, 0.5, o), b = mid(ticket, 0.6, o), c = mid(bill, 0.68, o); // between the name and the price
          // Two hops: phone to kitchen, kitchen to bill. Big in the air, small when it lands.
          const [m, n, t] = p < 0.47 ? [a, b, p / 0.47] : [b, c, (p - 0.47) / 0.53];
          const w = start.getBoundingClientRect().width / 150, last = p < 0.47 ? 0.42 : 0.24, first = p < 0.47 ? w : 0.42;
          const lift = Math.sin(Math.PI * t);
          gsap.set(plate, { x: gsap.utils.interpolate(m.x, n.x, swing(t)), y: gsap.utils.interpolate(m.y, n.y, t) - lift * 26, scale: gsap.utils.interpolate(first, last, t) + lift * 0.62, rotation: p * 200 });
        };
        gsap.to(run, { p: 1, ease: 'none', onUpdate: draw, scrollTrigger: { trigger: from(), start: 'center 58%', endTrigger: lines()[1], end: 'center 52%', scrub: 0.4 } });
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
        gsap.fromTo(bag, { yPercent: 9, rotation: -8 }, { yPercent: -5, rotation: 4, ease: 'none', scrollTrigger: { trigger: '[data-bag]', start: 'top bottom', end: 'bottom 30%', scrub: 0.6 } });
      }

      // ---------- Messages ----------
      const pings = $$('[data-ping]');
      gsap.set(pings, { autoAlpha: 0, y: -50, scale: 0.94 });
      once($('[data-pings]'), 'top 80%', () => { gsap.to(pings, { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: 'back.out(1.3)', stagger: 0.55 }); });
    });
  });
  return null;
}
