'use client';
// Motion of the website pages' old template: the page head, the sprint clock and the store's sideways line.
// Everything sits inside gsap.matchMedia, so reduced motion gets the static page.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePage } from '@/engine/next';
import { ease } from '@/engine';

gsap.registerPlugin(ScrollTrigger);

const two = (n: number) => String(n).padStart(2, '0');
const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];

export function PagesDriver() {
  usePage(({ intro }) => {
    const mm = gsap.matchMedia();
    mm.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        desk: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        pinDesk: '(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)',
      },
      (ctx) => {
        const { motion, desk, pinDesk } = ctx.conditions as Record<string, boolean>;
        if (!motion) return;
        const offs: (() => void)[] = [];

        // ---------- Page hero: said, then kept ----------
        const slip = $('[data-ph-slip]');
        const record = $('[data-ph-record]');
        if (slip) {
          gsap.set(slip, { y: -36, rotate: -1.5, autoAlpha: 0 });
          intro.to(slip, { y: 0, rotate: 0, autoAlpha: 1, duration: 0.9, ease: ease.out }, 0.35);
        }
        if (record) {
          gsap.set(record, { clipPath: 'inset(0 0 100% 0)', y: -14 });
          intro.to(record, { clipPath: 'inset(0 0 0% 0)', y: 0, duration: 0.8, ease: ease.inOut }, 0.85);
        }

        // ---------- Vertical day moments (Clinic, Restaurant, Static, Custom, Brand) ----------
        $$('[data-moment]').forEach((m) => {
          const rec = $('.moment__record', m);
          const heard = $('.moment__heard', m);
          const wireLine = $('.wiring__line', m);
          const tl = gsap.timeline({ scrollTrigger: { trigger: m, start: 'top 92%', once: true } });
          if (heard) tl.from(heard, { y: -20, autoAlpha: 0, duration: 0.65, ease: ease.out }, 0);
          if (wireLine) tl.fromTo(wireLine, { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.5, ease: ease.out }, 0.15);
          if (rec) tl.from(rec, { clipPath: 'inset(0 0 100% 0)', y: -10, duration: 0.65, ease: ease.inOut }, 0.25);
        });

        // ---------- Sticky clock + sprint progress bar ----------
        const dayWrap = $('[data-day]');
        const clock = $('[data-day-clock]');
        const sprintFill = $('[data-sprint-fill]');
        if (desk && dayWrap && clock) {
          const moments = $$('[data-moment]', dayWrap);
          if (moments.length) {
            let current = 0;
            const show = (k: number) => {
              if (k === current) return;
              const dir = k > current ? 1 : -1;
              current = k;
              moments.forEach((m, i) => m.toggleAttribute('data-on', i === k));
              gsap.timeline()
                .to(clock, { yPercent: -40 * dir, autoAlpha: 0, duration: 0.18, ease: 'power2.in' })
                .add(() => {
                  clock.textContent = moments[k].dataset.clock ?? '';
                })
                .fromTo(clock, { yPercent: 40 * dir, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.4, ease: ease.out });
            };
            moments[0].toggleAttribute('data-on', true);
            moments.forEach((m, k) => {
              ScrollTrigger.create({
                trigger: m,
                start: 'top 55%',
                end: 'bottom 55%',
                onToggle: (self) => {
                  if (self.isActive) show(k);
                },
              });
            });
            offs.push(() => {
              moments.forEach((m) => m.removeAttribute('data-on'));
              clock.textContent = moments[0].dataset.clock ?? '';
            });
          }
          if (sprintFill) {
            ScrollTrigger.create({
              trigger: dayWrap,
              start: 'top 55%',
              end: 'bottom 70%',
              onUpdate: (self) => {
                sprintFill.style.scale = `${self.progress} 1`;
              },
              onRefresh: (self) => {
                sprintFill.style.scale = `${self.progress} 1`;
              },
            });
            offs.push(() => {
              sprintFill.style.scale = '';
            });
          }
        }

        // ---------- eCommerce horizontal pipeline (pinned on desktop, native swipe below) ----------
        const pipe = $('[data-pipe]');
        const pipeViewport = $('[data-pipe-viewport]');
        const pipeTrack = $('[data-pipe-track]');
        if (pipe && pipeViewport && pipeTrack) {
          const bar = $('[data-pipe-bar]', pipe);
          const stageEl = $('[data-pipe-stage]', pipe);
          const items = $$('[data-pipe-item]', pipeTrack);
          if (pinDesk) {
            pipe.classList.add('pipe--pinned');
            const distance = () => Math.max(0, pipeTrack.scrollWidth - pipeViewport.clientWidth);
            const tween = gsap.to(pipeTrack, {
              x: () => -distance(),
              ease: 'none',
              scrollTrigger: {
                trigger: pipe,
                start: 'top top',
                end: () => `+=${distance()}`,
                pin: true,
                scrub: 0.75,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  if (bar) bar.style.scale = `${self.progress} 1`;
                  if (stageEl && items.length) {
                    const idx = Math.min(items.length - 1, Math.floor(self.progress * items.length * 0.999));
                    stageEl.textContent = `${two(idx + 1)} / ${two(items.length)}`;
                  }
                },
              },
            });
            const onFocus = (e: FocusEvent) => {
              const card = (e.target as Element).closest<HTMLElement>('[data-pipe-item]');
              const st = tween.scrollTrigger;
              const d = distance();
              if (!card || !st || !d) return;
              const first = pipeTrack.firstElementChild as HTMLElement;
              const p = gsap.utils.clamp(0, 1, (card.offsetLeft - first.offsetLeft) / d);
              window.scrollTo({ top: st.start + p * (st.end - st.start), behavior: 'auto' });
            };
            pipeTrack.addEventListener('focusin', onFocus);
            offs.push(() => {
              pipeTrack.removeEventListener('focusin', onFocus);
              pipe.classList.remove('pipe--pinned');
              if (bar) bar.style.scale = '';
              if (stageEl) stageEl.textContent = `01 / ${two(items.length)}`;
            });
          } else {
            gsap.from(items, {
              x: 44,
              autoAlpha: 0,
              duration: 0.95,
              ease: ease.out,
              stagger: 0.08,
              scrollTrigger: { trigger: pipeViewport, start: 'top 85%', once: true },
            });
          }
        }

        return () => offs.forEach((f) => f());
      },
    );
    return () => mm.revert();
  });
  return null;
}
