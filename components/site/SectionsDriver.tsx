'use client';
// Page motion below the hero, all on the engine's clock and reverted on navigation.
// Every scroll effect lives inside gsap.matchMedia, so reduced motion gets the static page.
//   Behind:   each old habit is struck through in carbon pink as you scroll past it (scrubbed).
//   Systems:  the rail fills with scroll, the screen on the stage changes with the chapter.
//   Turn:     the statement fills in word by word (scrubbed).
//   Work:     the reel pins and travels sideways; images drift inside their frames.
//   Compare:  the generic answer is struck out row by row (scrubbed).
//   Process:  the line fills and each token is called as it passes.
//   Footer:   the shutter comes down over the panel as it arrives (scrubbed).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { usePage } from '@/engine/next';
import { ease, scrollToY } from '@/engine';

gsap.registerPlugin(ScrollTrigger, SplitText);

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];

export function SectionsDriver() {
  usePage(() => {
    let mm: gsap.MatchMedia | null = null;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let cancelled = false;

    const mount = () => {
      if (cancelled) return;
      mm = gsap.matchMedia();

      mm.add(
        {
          motion: '(prefers-reduced-motion: no-preference)',
          desk: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
          reel: '(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)',
        },
        (ctx) => {
          const { motion, desk, reel } = ctx.conditions as Record<string, boolean>;
          const offs: (() => void)[] = [];
          if (!motion) return;

          const subTimers: ReturnType<typeof setTimeout>[] = [];
          let ioTurn: IntersectionObserver | null = null;
          offs.push(() => {
            subTimers.forEach(clearTimeout);
            ioTurn?.disconnect();
          });

          const wireBehind = () => {
            if (cancelled) return;
            // ---------- Strikes (Behind, Compare): the pen moves with the scroll ----------
            $$('[data-strike-row], [data-compare-row]').forEach((row) => {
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
          };

          const wireSystems = () => {
            if (cancelled) return;
            // ---------- Systems: chapter entrances ----------
            $$('[data-chapter]').forEach((ch) => {
              gsap.from($$('[data-ch-part]', ch), {
                y: 44, autoAlpha: 0, duration: 1.1, ease: ease.out, stagger: 0.07,
                scrollTrigger: { trigger: ch, start: desk ? 'top 70%' : 'top 82%', once: true },
              });
            });

            // ---------- Systems: the stage and its rail (desktop) ----------
            if (desk) {
              const screens = $$('.stage__screens [data-screen]');
              const steps = $$('[data-rail-step]');
              const fill = $('[data-rail-fill]');
              const chapters = $$('[data-chapter]');
              if (screens.length && chapters.length) {
                const systemsSec = $('#systems');
                if (systemsSec) {
                  ScrollTrigger.create({
                    trigger: systemsSec,
                    start: 'top 200%',
                    once: true,
                    onEnter: () => {
                      screens.forEach((f) => { const img = $<HTMLImageElement>('img', f); if (img) img.loading = 'eager'; });
                    },
                  });
                }
                let current = -1;
                const show = (k: number) => {
                  if (k === current) return;
                  current = k;
                  screens.forEach((f, i) => { f.dataset.state = i === k ? 'active' : i < k ? 'past' : 'next'; });
                  steps.forEach((s, i) => { if (i <= k) s.dataset.state = 'on'; else delete s.dataset.state; });
                };
                chapters.forEach((ch, k) => {
                  ScrollTrigger.create({
                    trigger: ch, start: 'top 55%', end: 'bottom 55%',
                    onToggle: (self) => { if (self.isActive) show(k); },
                  });
                });
                if (fill) {
                  ScrollTrigger.create({
                    trigger: chapters[0], start: 'center center',
                    endTrigger: chapters[chapters.length - 1], end: 'center center',
                    onUpdate: (self) => { fill.style.scale = `${self.progress} 1`; },
                    onRefresh: (self) => { fill.style.scale = `${self.progress} 1`; },
                  });
                }
                show(0);
                offs.push(() => {
                  screens.forEach((f, i) => { f.dataset.state = i === 0 ? 'active' : 'next'; });
                  steps.forEach((s, i) => { if (i === 0) s.dataset.state = 'on'; else delete s.dataset.state; });
                  if (fill) fill.style.scale = '';
                });
              }
            }
          };

          const wireTurnAndFront = () => {
            if (cancelled) return;
            // ---------- Turn: the line fills in word by word (split lazily near viewport) ----------
            const line = $('[data-scrub-words]');
            if (line) {
              const mountTurn = () => {
                if (cancelled || !line.isConnected) return;
                const split = SplitText.create(line, {
                  type: 'words',
                  wordsClass: 'w',
                  tag: 'span',
                  aria: /^H[1-6]$/.test(line.tagName) ? 'auto' : 'none',
                });
                gsap.fromTo(split.words, { opacity: 0.14 }, {
                  opacity: 1, ease: 'none', stagger: 0.12,
                  scrollTrigger: { trigger: line, start: 'top 78%', end: 'bottom 52%', scrub: 0.5 },
                });
                offs.push(() => split.revert());
              };
              if (window.scrollY > 10 || window.location.hash || typeof IntersectionObserver === 'undefined') {
                mountTurn();
              } else {
                ioTurn = new IntersectionObserver(
                  (entries) => {
                    if (entries.some((e) => e.isIntersecting)) {
                      ioTurn?.disconnect();
                      ioTurn = null;
                      mountTurn();
                      requestAnimationFrame(() => { if (!cancelled) ScrollTrigger.refresh(); });
                    }
                  },
                  { rootMargin: '800px 0px' },
                );
                ioTurn.observe(line);
              }
            }

            // ---------- Front: the four signs come up in turn ----------
            const offers = $('[data-offers]');
            if (offers) {
              gsap.from(offers.children, {
                y: 48, autoAlpha: 0, duration: 1, ease: ease.out, stagger: 0.08,
                scrollTrigger: { trigger: offers, start: 'top 95%', once: true },
              });
            }
          };

          const wireWork = () => {
            if (cancelled) return;
            // ---------- Work: the reel ----------
            const reelEl = $('[data-reel]');
            const viewport = $('[data-reel-viewport]');
            const track = $('[data-reel-track]');
            if (reelEl && viewport && track) {
              if (reel) {
                reelEl.classList.add('reel--pinned');
                const bar = $('[data-reel-bar]', reelEl);
                const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
                const travel = gsap.to(track, {
                  x: () => -distance(),
                  ease: 'none',
                  scrollTrigger: {
                    trigger: reelEl,
                    start: 'top top',
                    end: () => `+=${distance()}`,
                    pin: true,
                    scrub: 0.8,
                    invalidateOnRefresh: true,
                    onUpdate: (self) => { if (bar) bar.style.scale = `${self.progress} 1`; },
                  },
                });
                // Inside each frame the screenshot drifts against the travel (containerAnimation).
                $$('[data-card-img]', track).forEach((img) => {
                  gsap.fromTo(img, { xPercent: -3.2 }, {
                    xPercent: 3.2, ease: 'none',
                    scrollTrigger: { trigger: img.closest('.reel__item')!, containerAnimation: travel, start: 'left right', end: 'right left', scrub: true },
                  });
                });
                // Keyboard: focusing a card scrolls the page to the point where that card is in view.
                const onFocus = (e: FocusEvent) => {
                  const card = (e.target as Element).closest<HTMLElement>('.reel__item');
                  const st = travel.scrollTrigger;
                  if (!card || !st) return;
                  const d = distance();
                  if (!d) return;
                  const first = track.firstElementChild as HTMLElement;
                  const p = gsap.utils.clamp(0, 1, (card.offsetLeft - first.offsetLeft) / d);
                  scrollToY(st.start + p * (st.end - st.start));
                };
                track.addEventListener('focusin', onFocus);
                offs.push(() => {
                  track.removeEventListener('focusin', onFocus);
                  reelEl.classList.remove('reel--pinned');
                  if (bar) bar.style.scale = '';
                });
              } else {
                gsap.from($$('.reel__item', track), {
                  x: 60, autoAlpha: 0, duration: 1.1, ease: ease.out, stagger: 0.08,
                  scrollTrigger: { trigger: viewport, start: 'top 85%', once: true },
                });
              }
            }
          };

          const wireProcessAndShutter = () => {
            if (cancelled) return;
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

            // ---------- Footer: the shutter comes down ----------
            const ribs = $('[data-shutter-ribs]');
            const panel = $('[data-shutter]');
            if (ribs && panel) {
              gsap.fromTo(ribs, { yPercent: -100 }, {
                yPercent: 0, ease: 'none',
                scrollTrigger: { trigger: panel, start: 'top bottom', end: 'top 15%', scrub: 0.4 },
              });
            }
          };

          if (window.scrollY > 10 || window.location.hash) {
            wireBehind();
            wireSystems();
            wireTurnAndFront();
            wireWork();
            wireProcessAndShutter();
          } else {
            const stepsQueue = [
              wireBehind,
              wireSystems,
              wireTurnAndFront,
              wireWork,
              wireProcessAndShutter,
              () => ScrollTrigger.refresh(),
            ];
            let sIdx = 0;
            const runNext = () => {
              if (cancelled || sIdx >= stepsQueue.length) return;
              ctx.add(stepsQueue[sIdx++]);
              if (sIdx < stepsQueue.length) {
                subTimers.push(setTimeout(runNext, 0));
              }
            };
            runNext();
          }

          return () => offs.forEach((f) => f());
        },
      );
    };

    if (window.scrollY > 10 || window.location.hash) {
      mount();
    } else {
      timer = setTimeout(mount, 0);
    }

    return () => {
      cancelled = true;
      if (timer !== null) clearTimeout(timer);
      mm?.revert();
    };
  });
  return null;
}
