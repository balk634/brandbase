'use client';
// Motion for /medbase. Each move says what the software does:
//   Hero: the old register sinks behind the queue as you scroll. (Its opening is CSS, medbase.css.)
//   Bookings: slots fill in, then the WhatsApp message arrives.  Record: readings land one by one.
//   Bill: it prints.  Strip: slides out of stock.  Phones: come up, messages land in order.
// Everything is visible without it: no JS and reduced motion show the finished page.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePage } from '@/engine/next';
import { ease } from '@/engine';

gsap.registerPlugin(ScrollTrigger);

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];

export function MedbaseDriver() {
  usePage(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const once = (trigger: Element | null, start: string, onEnter: () => void) => {
        if (trigger) ScrollTrigger.create({ trigger, start, once: true, onEnter });
      };

      // ---------- Hero ----------
      const register = $('[data-register]');
      if (register) {
        gsap.to(register, { yPercent: 34, rotation: 5, ease: 'none', scrollTrigger: { trigger: '.mb-hero', start: 'top top', end: 'bottom top', scrub: 0.5 } });
      }

      // ---------- Bookings ----------
      const sheet = $('[data-sheet]');
      const wa = $('[data-wa]');
      if (sheet) {
        const slots = $$('[data-slot]', sheet);
        gsap.set(sheet, { y: 120 });
        gsap.set(slots, { autoAlpha: 0, x: 40 });
        once(sheet, 'top 88%', () => {
          gsap.timeline({ defaults: { ease: ease.out } })
            .to(sheet, { y: 0, duration: 1.1 }, 0)
            .to(slots, { autoAlpha: 1, x: 0, duration: 0.8, stagger: 0.08 }, 0.2);
        });
      }
      if (wa) {
        gsap.set(wa, { autoAlpha: 0, y: 30, scale: 0.92, transformOrigin: '0% 100%' });
        once(wa, 'top 90%', () => { gsap.to(wa, { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, delay: 0.55, ease: 'back.out(1.5)' }); });
      }

      // ---------- The doctor's record (after the first look, CSS plays each switch) ----------
      const record = $('[data-record]');
      if (record) {
        const parts = $$('[data-enter]', record);
        gsap.set(parts, { y: 44, autoAlpha: 0 });
        once(record, 'top 78%', () => {
          gsap.to(parts, { y: 0, autoAlpha: 1, duration: 0.9, ease: ease.out, stagger: 0.06, clearProps: 'transform' });
        });
      }

      // ---------- The bill prints ----------
      const bill = $('[data-bill]');
      if (bill) {
        gsap.set(bill, { clipPath: 'inset(0% 0% 100% 0%)', y: -24 });
        once(bill.parentElement, 'top 76%', () => {
          gsap.to(bill, { clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: 1.5, ease: 'steps(22)', clearProps: 'clipPath,transform' });
        });
      }
      const strip = $('[data-strip]');
      if (strip) {
        gsap.fromTo('[data-strip-pic]', { xPercent: 26, rotation: 14 }, { xPercent: 0, rotation: 0, ease: 'none', scrollTrigger: { trigger: strip, start: 'top bottom', end: 'center 76%', scrub: 0.6 } });
        // The ten on the bill leave the strip one by one, and the count goes down
        const empty = $('[data-strip-empty]', strip), [was, now] = $$('[data-strip-left] > span', strip), caps = $$('[data-capsule]', strip);
        const at = (u: number, v: number) => `${(20.3 + 12.43 * u + 8.9 * v).toFixed(1)}% ${(49.3 - 6.36 * u + 24.9 * v).toFixed(1)}%`;
        const pockets = (n: number) => { // the pockets already open: the top row first, then the bottom one
          const c = Math.min(n, 5) === 5 ? 6 : n - 0.5, d = n === 10 ? 6 : n - 5.5;
          return `polygon(${(n < 1 ? [at(0, 0), at(0, 0), at(0, 0)] : n <= 5 ? [at(-1, -1), at(c, -1), at(c, 0.5), at(-1, 0.5)] : [at(-1, -1), at(6, -1), at(6, 0.5), at(d, 0.5), at(d, 2), at(-1, 2)]).join(', ')})`;
        };
        const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: strip, start: 'center 70%', end: 'center 24%', scrub: 0.5 } });
        caps.forEach((cap, i) => {
          tl.set(empty, { clipPath: pockets(i + 1) }, i + 0.05)
            .set(cap, { autoAlpha: 1 }, i + 0.05)
            .to(cap, { xPercent: -120 - (i % 5) * 60, yPercent: -90 - (i % 3) * 34, rotation: -150 + (i % 3) * 50, duration: 2.2, ease: 'power1.in' }, i + 0.05)
            .to(cap, { scale: 1.45, duration: 1, ease: 'power2.out' }, i + 0.05)
            .to(cap, { scale: 0.8, autoAlpha: 0, duration: 0.8 }, i + 1.45);
        });
        tl.set(now, { yPercent: 100, visibility: 'visible' }, 9.6).to(was, { yPercent: -100, duration: 0.8 }, 9.8).to(now, { yPercent: 0, duration: 0.8 }, 9.8);
      }

      // ---------- Phones ----------
      const phones = $('[data-phones]');
      if (phones) {
        const msgs = $$('[data-msg]', phones);
        gsap.set($$('[data-phone]', phones), { y: (i) => 140 + i * 90 });
        gsap.set(msgs, { autoAlpha: 0, y: 22, scale: 0.94, transformOrigin: '0% 0%' });
        once(phones, 'top 82%', () => {
          gsap.timeline()
            .to($$('[data-phone]', phones), { y: 0, duration: 1.2, ease: ease.out, stagger: 0.1 }, 0)
            .to(msgs, { autoAlpha: 1, y: 0, scale: 1, duration: 0.55, ease: 'back.out(1.4)', stagger: 0.45 }, 0.55);
        });
      }

      // ---------- Objects ----------
      $$('[data-object]').forEach((el, i) => {
        gsap.fromTo(el.firstElementChild, { yPercent: 12, rotation: [-5, 7, -8, 9][i] }, {
          yPercent: 0, rotation: 0, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'center 55%', scrub: 0.6 },
        });
      });
    });
  });
  return null;
}
