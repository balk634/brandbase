'use client';
// Shared motion of the website pages' old template: what we don't do is struck out as it is read,
// and the line under "How it goes" fills as it passes. Reduced motion gets the static page.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePage } from '@/engine/next';

gsap.registerPlugin(ScrollTrigger);

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];

export function SectionsDriver() {
  usePage(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const offs: (() => void)[] = [];
      $$('[data-strike-row]').forEach((row) => {
        const strike = $('[data-strike]', row);
        const now = $('[data-now]', row);
        if (!strike) return;
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: row, start: 'top 86%', end: 'top 48%', scrub: 0.6 },
        });
        tl.fromTo(strike, { '--strike': '0%' }, { '--strike': '100%', duration: 1 }, 0);
        if (now) tl.fromTo(now, { opacity: 0.16, x: -18 }, { opacity: 1, x: 0, duration: 0.7 }, 0.3);
      });

      // ---------- Process: the line fills, tokens are called ----------
      const stepsEl = $('[data-steps]');
      const stepsFill = $('[data-steps-fill]');
      if (stepsEl && stepsFill) {
        const steps = $$('[data-step]', stepsEl);
        const horizontal = matchMedia('(min-width: 1024px)').matches;
        let marks: number[] = [];
        const measure = () => {
          const box = stepsEl.getBoundingClientRect();
          marks = steps.map((s) => {
            const t = $('.step__token', s)!.getBoundingClientRect();
            return horizontal
              ? (t.left + t.width / 2 - box.left) / box.width
              : (t.top + t.height / 2 - box.top) / box.height;
          });
        };
        const paint = (p: number) => {
          if (!marks.length) return;
          stepsFill.style.scale = horizontal ? `${p} 1` : `1 ${p}`;
          steps.forEach((s, i) => s.classList.toggle('is-called', p >= marks[i] - 0.002));
        };
        ScrollTrigger.create({
          trigger: stepsEl,
          start: horizontal ? 'top 72%' : 'top 70%',
          end: horizontal ? 'top 28%' : 'bottom 55%',
          onRefresh: (self) => { measure(); paint(self.progress); },
          onUpdate: (self) => paint(self.progress),
        });
        offs.push(() => {
          stepsFill.style.scale = '';
          steps.forEach((s) => s.classList.remove('is-called'));
        });
      }


      return () => offs.forEach((f) => f());
    });
    return () => mm.revert();
  });
  return null;
}
