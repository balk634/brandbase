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
      const strip = $('[data-strip] img');
      if (strip) {
        gsap.fromTo(strip, { xPercent: 26, rotation: 14 }, { xPercent: 0, rotation: 0, ease: 'none', scrollTrigger: { trigger: '[data-strip]', start: 'top bottom', end: 'center 52%', scrub: 0.6 } });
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
