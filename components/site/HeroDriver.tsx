'use client';
// The Counter: one driver. A single value, cy (the countertop's y in the stage), positions every
// layer that carries the concept: the front mask, the back mask, the countertop, both lanes and
// the header tone. Scroll moves cy. Time moves the lane (the idle state). Both run on GSAP's ticker.
// Masks are wrapper/inner translate pairs written straight to style.translate: compositor only.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePage } from '@/engine/next';
import { ease, isMobile, prefersReducedMotion } from '@/engine';
import { setSectionTone } from '@/motion/tone';

const HOLD = 1.9; // seconds a request waits on the counter between crossings
const CROSS = 0.9;
const TONE_LINE = 42;

const px = (v: string) => {
  const n = parseFloat(v);
  if (v.trim().endsWith('rem')) return n * parseFloat(getComputedStyle(document.documentElement).fontSize);
  return n || 0;
};

export function HeroDriver() {
  usePage(({ intro }) => {
    const hero = document.querySelector<HTMLElement>('.hero');
    if (!hero || prefersReducedMotion()) return;
    const q = <T extends Element = HTMLElement>(s: string) => hero.querySelector<T>(s)!;
    const stage = q('[data-stage]');
    const probe = q('[data-probe]');
    const front = q('[data-layer="front"]');
    const back = q('[data-layer="back"]');
    const frontInner = front.querySelector<HTMLElement>('[data-inner]')!;
    const backInner = back.querySelector<HTMLElement>('[data-inner]')!;
    const counter = q('[data-counter]');
    const laneF = q('[data-lane="front"]');
    const laneB = q('[data-lane="back"]');
    const cue = q('[data-cue]');
    const token = q('[data-token]');
    const toggle = q<HTMLButtonElement>('[data-lane-toggle]');
    const slips = [...laneF.children] as HTMLElement[];
    const records = [...laneB.children] as HTMLElement[];
    const N = slips.length;

    // ---------- Scroll: the counter rises through the headline ----------
    let stageH = 0, cy0 = 0, ch = 0, phone = false;
    let cachedGeo = { h: 0, g: 0, step: 0 };
    const measureGeo = () => {
      const h = slips[0].offsetHeight;
      const g = px(getComputedStyle(hero).getPropertyValue('--lane-gap'));
      cachedGeo = { h, g, step: h + g };
    };
    const measure = () => {
      stageH = stage.offsetHeight;
      cy0 = probe.offsetHeight;
      ch = counter.offsetHeight;
      phone = isMobile();
      measureGeo();
    };
    const short = matchMedia('(max-height: 543px)');
    // The lift: on arrival the countertop comes up from below the fold and settles under the
    // headline. Only while something covers the stage (the loader on a first visit, the curtain
    // on a client-side navigation), so a visitor never sees the jump to the start position.
    const root = document.documentElement;
    const covered = root.classList.contains('is-loaded')
      ? true
      : !root.classList.contains('seen') && performance.now() < 800;
    const lift = { v: covered && scrollY < 10 && !short.matches ? 1 : 0 };
    const render = (p: number) => {
      const t = short.matches ? 0 : Math.min(1, p / 0.82);
      const end = -ch;
      const base = cy0 + (end - cy0) * t;
      const cy = base + (stageH - base) * lift.v;
      front.style.translate = `0 ${cy - stageH}px`;
      frontInner.style.translate = `0 ${stageH - cy}px`;
      back.style.translate = `0 ${cy + ch}px`;
      backInner.style.translate = `0 ${-(cy + ch)}px`;
      counter.style.translate = `0 ${cy}px`;
      laneF.style.translate = `0 ${cy}px`;
      // Records stay where they were written while the counter rises past them, so the back
      // office keeps its ledger on screen and never rides over the outlined headline.
      laneB.style.translate = `0 ${cy0 + ch}px`;
      cue.style.opacity = String(Math.max(0, 1 - t * 5));
      setSectionTone(hero, cy < TONE_LINE ? 'back' : 'front');
    };
    measure();
    const st = ScrollTrigger.create({
      trigger: hero,
      start: 'top top',
      end: 'bottom bottom',
      invalidateOnRefresh: true,
      onRefresh: (self) => { measure(); render(self.progress); },
      onUpdate: (self) => render(self.progress),
    });
    render(st.progress);
    const lifting = gsap.to(lift, {
      v: 0, duration: 1.35, ease: ease.inOut, paused: true,
      onUpdate: () => render(st.progress),
    });

    // ---------- Time: requests cross the counter and come out as records ----------
    let head = 3; // index of the request at the front of the queue
    let serving = 42;
    const rankOf = (i: number) => (i - head + N) % N; // 0 = next to cross
    const slotOf = (i: number) => (head - 1 - i + N) % N; // 0 = newest record
    const geo = () => cachedGeo;
    const frontY = (r: number, step: number) => -(r + 1) * step;
    const backY = (s: number, step: number, g: number) => g + s * step;
    const shownFront = () => (phone ? 1 : 2);
    const shownBack = () => (phone ? 1 : 3);

    const place = () => {
      const { g, step } = geo();
      slips.forEach((el, i) => {
        const r = rankOf(i);
        gsap.set(el, { y: frontY(Math.min(r, 2), step), autoAlpha: r < shownFront() ? 1 : 0 });
      });
      records.forEach((el, i) => {
        const s = slotOf(i);
        gsap.set(el, { y: backY(Math.min(s, 3), step, g), autoAlpha: s < shownBack() ? 1 : 0 });
      });
    };
    laneF.classList.add('lane--live');
    laneB.classList.add('lane--live');
    place();

    let cycle: gsap.core.Timeline | null = null;
    let timer: gsap.core.Tween | null = null;
    let running = false;
    let userPaused = false;
    let inView = true;
    let entered = false; // the lane waits for its entrance (after the loader)

    const cross = () => {
      const { h, g, step } = geo();
      const goer = head;
      const tl = gsap.timeline({ defaults: { duration: CROSS, ease: ease.inOut } });
      // The request at the front sinks behind the countertop.
      tl.to(slips[goer], { y: g + 4 }, 0);
      // The queue steps down; the next one arrives from above.
      for (let r = 1; r <= 2; r++) {
        const el = slips[(goer + r) % N];
        const visible = r - 1 < shownFront();
        tl.to(el, { y: frontY(r - 1, step), autoAlpha: visible ? 1 : 0 }, 0.08 * r);
      }
      // Below the counter the record slides out from under the top, the older ones step down.
      tl.fromTo(records[goer], { y: -h - 4, autoAlpha: 0 }, { y: backY(0, step, g), autoAlpha: 1 }, 0.38);
      for (let s = 0; s <= 2; s++) {
        const el = records[(goer - 1 - s + N) % N];
        const ns = s + 1;
        tl.to(el, { y: backY(ns, step, g), autoAlpha: ns < shownBack() ? 1 : 0 }, 0.38);
      }
      tl.call(() => {
        serving += 1;
        token.textContent = String(serving).padStart(3, '0');
      }, undefined, 0.38 + CROSS * 0.6);
      tl.call(() => {
        // Recycle the slip that crossed: park it at the top of the queue, hidden.
        gsap.set(slips[goer], { y: frontY(2, step), autoAlpha: 0 });
        head = (head + 1) % N;
      });
      return tl;
    };

    const schedule = () => {
      timer?.kill();
      timer = gsap.delayedCall(HOLD, () => {
        cycle = cross();
        cycle.eventCallback('onComplete', () => { if (running) schedule(); });
      });
    };
    const play = () => {
      if (running || userPaused || !inView || !entered) return;
      running = true;
      schedule();
    };
    const stop = () => {
      running = false;
      timer?.kill();
    };

    const setLabel = () => {
      toggle.querySelector('[data-toggle-label]')!.textContent = userPaused ? 'Play' : 'Pause';
      toggle.querySelector<SVGElement>('[data-icon="pause"]')!.toggleAttribute('hidden', userPaused);
      toggle.querySelector<SVGElement>('[data-icon="play"]')!.toggleAttribute('hidden', !userPaused);
    };
    const onToggle = () => {
      userPaused = !userPaused;
      setLabel();
      if (userPaused) stop(); else play();
    };
    toggle.addEventListener('click', onToggle);

    // Pause when the hero is off screen.
    ScrollTrigger.create({
      trigger: hero,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => {
        inView = self.isActive;
        if (inView) play(); else stop();
      },
    });

    // Re-seat the lane when the layout changes size (rotation, breakpoint).
    const onRefreshInit = () => { if (!cycle?.isActive()) place(); };
    ScrollTrigger.addEventListener('refresh', onRefreshInit);

    // Entrance: the waiting requests drop onto the counter, the records slide out, then the lane runs.
    const enter = gsap.timeline({ paused: true });
    const firstSlips = slips.filter((_, i) => rankOf(i) < shownFront());
    const firstRecords = records.filter((_, i) => slotOf(i) < shownBack());
    enter
      .from(firstSlips, { y: '-=36', autoAlpha: 0, duration: 0.9, ease: ease.out, stagger: 0.09 }, 0.15)
      .from(firstRecords, { y: '-=24', autoAlpha: 0, duration: 0.9, ease: ease.out, stagger: 0.07 }, 0.3)
      .from(counter.querySelectorAll('.counter__sides > span, .counter__cue, .counter__token'), {
        yPercent: 60, autoAlpha: 0, duration: 0.8, ease: ease.out, stagger: 0.06,
      }, 0.1)
      .call(() => { entered = true; play(); }, undefined, 0.9);
    let wait: gsap.core.Tween | null = null;
    intro.add(() => {
      if (lift.v > 0) {
        lifting.play();
        wait = gsap.delayedCall(0.8, () => enter.play());
      } else enter.play();
    }, 0);

    return () => {
      stop();
      cycle?.kill();
      enter.kill();
      lifting.kill();
      wait?.kill();
      toggle.removeEventListener('click', onToggle);
      ScrollTrigger.removeEventListener('refresh', onRefreshInit);
      laneF.classList.remove('lane--live');
      laneB.classList.remove('lane--live');
      [front, frontInner, back, backInner, counter, laneF, laneB, cue].forEach((el) => {
        el.style.translate = '';
        el.style.opacity = '';
      });
    };
  });
  return null;
}
