// Declarative motion through data attributes. The verb is "pass across the counter": every
// reveal opens from a horizontal line (text rises out of its baseline, blocks wipe up).
//   data-split="lines|words|chars"   masked text reveal (SplitText), on scroll or on intro
//   data-reveal="up|clip|line"        block reveal; "line" draws a rule from the left
//   data-intro                        play with the page intro instead of on scroll
//   data-delay="0.2"                  extra delay (seconds)
// Every effect is skipped under reduced motion; CSS keeps content visible without JS.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ease, prefersReducedMotion } from './env';

gsap.registerPlugin(ScrollTrigger, SplitText);

const durations = { lines: 1.1, words: 1, chars: 0.9 } as const;
const staggers = { lines: 0.08, words: 0.035, chars: 0.018 } as const;

function splitTween(el: HTMLElement, isIntro: boolean) {
  const type = (el.dataset.split || 'lines') as keyof typeof durations;
  const delay = parseFloat(el.dataset.delay || '0');
  const s = { tween: undefined as gsap.core.Tween | undefined, done: false, requested: false };
  const isHeading = /^H[1-6]$/.test(el.tagName);
  SplitText.create(el, {
    type: type === 'lines' ? 'lines' : `lines,${type}`,
    mask: 'lines',
    autoSplit: true,
    linesClass: 'split-line',
    aria: isHeading ? 'auto' : 'none',
    onSplit(self) {
      gsap.set(el, { visibility: 'visible' });
      if (s.done) return;
      const targets = type === 'lines' ? self.lines : type === 'words' ? self.words : self.chars;
      s.tween = gsap.from(targets, {
        yPercent: 110,
        duration: durations[type],
        stagger: staggers[type],
        ease: ease.out,
        delay,
        paused: isIntro && !s.requested,
        onComplete: () => { s.done = true; },
        scrollTrigger: isIntro ? undefined : { trigger: el, start: 'top 88%', once: true },
      });
      return s.tween;
    },
  });
  return () => { s.requested = true; s.tween?.play(); };
}

function blockTween(el: HTMLElement, paused: boolean) {
  const kind = el.dataset.reveal || 'up';
  const delay = parseFloat(el.dataset.delay || '0');
  const from: gsap.TweenVars =
    kind === 'clip' ? { clipPath: 'inset(100% 0% 0% 0%)' }
    : kind === 'line' ? { scaleX: 0, transformOrigin: '0% 50%' }
    : { yPercent: 18, clipPath: 'inset(100% 0% 0% 0%)' };
  const to: gsap.TweenVars =
    kind === 'line' ? { scaleX: 1 } : { yPercent: 0, clipPath: 'inset(0% 0% 0% 0%)' };
  gsap.set(el, { visibility: 'visible' });
  return gsap.fromTo(el, from, {
    ...to,
    duration: 1.2,
    ease: ease.out,
    delay,
    paused,
    clearProps: kind === 'line' ? 'transform' : 'clipPath,transform',
    scrollTrigger: paused ? undefined : { trigger: el, start: 'top 90%', once: true },
  });
}

/** Wire every reveal inside `root`. Below-the-fold splits wait for fonts + near-viewport so initial paint/TBT stay minimal. */
export function initReveals(root: ParentNode = document) {
  const intro = gsap.timeline({ paused: true });
  if (prefersReducedMotion()) return intro;

  const splits = [...root.querySelectorAll<HTMLElement>('[data-split]')];
  const reveals = [...root.querySelectorAll<HTMLElement>('[data-reveal]')];

  const deferredSplits: HTMLElement[] = [];
  const deferredReveals: HTMLElement[] = [];

  for (const el of splits) {
    if (el.hasAttribute('data-intro')) {
      intro.add(splitTween(el, true), 0);
    } else {
      deferredSplits.push(el);
    }
  }
  for (const el of reveals) {
    if (el.hasAttribute('data-intro')) {
      const t = blockTween(el, true);
      intro.add(() => { t.play(); }, 0);
    } else {
      deferredReveals.push(el);
    }
  }

  let cancelled = false;
  let observer: IntersectionObserver | null = null;
  const timers: ReturnType<typeof setTimeout>[] = [];

  const mountDeferred = () => {
    if (cancelled) return;
    const runImmediate = window.scrollY > 10 || Boolean(window.location.hash);

    if (runImmediate || typeof IntersectionObserver === 'undefined') {
      for (const el of deferredReveals) blockTween(el, false);
      for (const el of deferredSplits) splitTween(el, false);
      return;
    }

    const done = new WeakSet<HTMLElement>();
    const splitSet = new Set<HTMLElement>(deferredSplits);

    observer = new IntersectionObserver(
      (entries) => {
        if (cancelled) return;
        let ran = false;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          if (done.has(el)) continue;
          done.add(el);
          observer?.unobserve(el);
          ran = true;
          if (splitSet.has(el)) {
            splitTween(el, false);
          } else {
            blockTween(el, false);
          }
        }
        if (ran) {
          // Ensure newly created ScrollTriggers measure cleanly after intersection
          requestAnimationFrame(() => {
            if (!cancelled) ScrollTrigger.refresh();
          });
        }
      },
      { rootMargin: '600px 0px' },
    );

    for (const el of deferredReveals) observer.observe(el);
    for (const el of deferredSplits) observer.observe(el);
  };

  if (window.scrollY > 10 || Boolean(window.location.hash)) {
    mountDeferred();
  } else {
    // Wait until fonts are ready (during loader) so SplitText only ever splits once with final metrics
    document.fonts.ready.then(() => {
      if (cancelled) return;
      timers.push(setTimeout(mountDeferred, 0));
    });
  }

  const prevKill = intro.kill.bind(intro);
  intro.kill = () => {
    cancelled = true;
    observer?.disconnect();
    observer = null;
    timers.forEach(clearTimeout);
    return prevKill();
  };

  return intro;
}
