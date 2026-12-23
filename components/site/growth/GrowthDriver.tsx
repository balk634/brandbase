'use client';
// Scroll motion for /growth, below the hero (the feed drives itself in Feed.tsx).
//   Channels: one stack of frames is dealt out into five shapes, scrubbed by the scroll.
//   Redesign: the post on the stage takes on each principle as its step passes.
//             A strip of small versions fills up beside it, then a row of its sister posts slides by.
//   Tests:    the weaker idea starts on top and is flicked off the better one.
//   Split:    our list is ticked off row by row; the month fills with posts.
//             The line under it is struck out as it is read.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePage } from '@/engine/next';
import { ease } from '@/engine';

gsap.registerPlugin(ScrollTrigger);

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];

export function GrowthDriver() {
  usePage(() => {
    const mm = gsap.matchMedia();

    // ---------- Channels: dealt from one stack ----------
    const cuts = $('[data-cuts]');
    if (cuts) {
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const arts = $$('[data-cut]', cuts);
        const texts = $$('[data-cut-text]', cuts);
        const mid = (arts.length - 1) / 2;
        // Offsets are read from layout (not from transformed boxes), so a refresh stays correct.
        const toCentre = (el: HTMLElement) => {
          const li = el.offsetParent as HTMLElement;
          return cuts.clientWidth / 2 - (li.offsetLeft + el.offsetLeft + el.offsetWidth / 2);
        };
        gsap.fromTo(arts,
          { x: (i, el) => toCentre(el), rotation: (i) => (i - mid) * 5 },
          {
            x: 0, rotation: 0, ease: 'power2.inOut', stagger: { each: 0.05, from: 'edges' },
            scrollTrigger: { trigger: cuts, start: 'top 82%', end: 'top 24%', scrub: 0.6, invalidateOnRefresh: true },
          });
        // The plan for each channel arrives once its frame has landed.
        gsap.set(texts, { autoAlpha: 0, y: 24 });
        ScrollTrigger.create({
          trigger: cuts, start: 'top 38%', once: true,
          onEnter: () => { gsap.to(texts, { autoAlpha: 1, y: 0, duration: 0.8, ease: ease.out, stagger: 0.06 }); },
        });
      });
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        const arts = $$('[data-cut]', cuts);
        gsap.set(arts, { x: (i) => (i % 2 ? 40 : -40), rotation: (i) => (i % 2 ? 4 : -4), autoAlpha: 0 });
        // Triggered from the still row, not the frame that moves. A plain callback, because a
        // refresh (the page changed height) would strand a waiting from() tween.
        arts.forEach((el) => {
          ScrollTrigger.create({
            trigger: el.parentElement, start: 'top 84%', once: true,
            onEnter: () => { gsap.to(el, { x: 0, rotation: 0, autoAlpha: 1, duration: 0.9, ease: ease.out }); },
          });
        });
      });
    }

    // ---------- A pav is pulled in two as it crosses the screen ----------
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      $$('[data-torn]').forEach((torn) => {
        gsap.fromTo($$('[data-half]', torn),
          { xPercent: (i, el) => Number((el as HTMLElement).dataset.half) * -5.5, rotation: (i, el) => Number((el as HTMLElement).dataset.half) * -5 },
          { xPercent: (i, el) => Number((el as HTMLElement).dataset.half) * -1.5, rotation: (i, el) => Number((el as HTMLElement).dataset.half) * 3, ease: 'none',
            scrollTrigger: { trigger: torn.closest('li, .month') ?? torn, start: 'top 70%', end: 'bottom 45%', scrub: 0.8 } });
      });
    });

    // ---------- Redesign: state follows the scroll. Content, so it also runs under reduced motion
    // (CSS drops the transitions there). ----------
    const stage = $('[data-redo]');
    const steps = $$('[data-redo-step]');
    const versions = $$('[data-version]');
    const show = (k: number) => {
      if (!stage) return;
      stage.dataset.step = String(k);
      steps.forEach((s, i) => s.toggleAttribute('data-on', i === k));
      versions.forEach((v, i) => { v.toggleAttribute('data-on', i === k); v.toggleAttribute('data-ahead', i > k); });
    };
    if (stage && steps.length) {
      const phone = matchMedia('(max-width: 1023px)').matches;
      steps.forEach((s, k) => {
        ScrollTrigger.create({
          trigger: s,
          start: phone ? 'top 78%' : 'top 58%',
          end: phone ? 'bottom 78%' : 'bottom 58%',
          onEnter: () => show(k),
          onEnterBack: () => show(k),
        });
      });
      show(0);
    }

    // ---------- The clinic's other posts slide past, moved by the scroll ----------
    const series = $('[data-series]');
    const row = $('[data-series-row]');
    if (series && row) {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(row, { x: () => series.clientWidth * 0.12 }, {
          x: () => series.clientWidth - row.scrollWidth, ease: 'none',
          scrollTrigger: { trigger: series, start: 'top bottom', end: 'bottom top', scrub: 0.5, invalidateOnRefresh: true },
        });
      });
    }

    // ---------- Tests: the weaker one goes with a flick ----------
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      $$('[data-strike-row]').forEach((row) => {
        gsap.fromTo($('[data-strike]', row), { '--strike': '0%' }, { '--strike': '100%', ease: 'none', scrollTrigger: { trigger: row, start: 'top 60%', end: 'top 30%', scrub: 0.6 } });
      });
      $$('[data-trial]').forEach((trial, i) => {
        const card = $('[data-flick]', trial);
        if (!card) return;
        const wide = matchMedia('(min-width: 900px)').matches;
        gsap.set(card, { x: () => trial.clientWidth * 0.30, y: () => -trial.clientHeight * 0.03, rotation: 9, scale: 1.24, zIndex: 2 });
        ScrollTrigger.create({
          trigger: trial, start: wide ? 'top 42%' : 'top 40%', once: true,
          onEnter: () => {
            gsap.timeline({ delay: wide ? i * 0.28 : 0 })
              .to(card, { x: () => -trial.clientWidth * 0.12, rotation: -16, duration: 0.34, ease: 'power3.out' })
              .set(card, { zIndex: 0 })
              .to(card, { x: 0, y: 0, rotation: -6, scale: 1, duration: 0.8, ease: ease.out });
          },
        });
      });
    });

    // ---------- Split: the month fills up ----------
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const month = $('[data-month]');
      if (!month) return;
      const posts = $$('[data-month-post]', month);
      gsap.set(posts, { y: 28, autoAlpha: 0 });
      ScrollTrigger.create({
        trigger: month, start: 'top 78%', once: true,
        onEnter: () => { gsap.to(posts, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.045, ease: ease.out }); },
      });
    });

    // ---------- Split: ticks ----------
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ticks = $$('[data-tick]');
      if (!ticks.length) return;
      gsap.set(ticks, { strokeDasharray: 24, strokeDashoffset: 24 });
      ScrollTrigger.batch(ticks, {
        start: 'top 84%',
        once: true,
        onEnter: (els) => { gsap.to(els, { strokeDashoffset: 0, duration: 0.5, stagger: 0.09, ease: ease.soft }); },
      });
    });

    return () => {
      mm.revert();
      if (stage) stage.dataset.step = String(steps.length - 1);
      steps.forEach((s) => s.removeAttribute('data-on'));
      versions.forEach((v) => { v.removeAttribute('data-on'); v.removeAttribute('data-ahead'); });
    };
  });
  return null;
}
