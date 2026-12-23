// Declarative motion through data attributes. One idea: things rise into place. Text comes up out of
// its baseline, blocks wipe up from their bottom edge.
//   data-split="lines|words|chars"   masked text reveal (SplitText), on scroll
//   data-reveal="up|clip|line"        block reveal; "line" draws a rule from the left
//   data-intro                        part of the page's opening: plain CSS (site.css), not handled here
//   data-delay="0.2"                  extra delay (seconds)
// Every effect is skipped under reduced motion; CSS keeps content visible without JS.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ease, prefersReducedMotion } from './env';

gsap.registerPlugin(ScrollTrigger, SplitText);

const durations = { lines: 1.1, words: 1, chars: 0.9 } as const;
const staggers = { lines: 0.08, words: 0.035, chars: 0.018 } as const;

function splitTween(el: HTMLElement) {
  const type = (el.dataset.split || 'lines') as keyof typeof durations;
  const delay = parseFloat(el.dataset.delay || '0');
  let done = false;
  const isHeading = /^H[1-6]$/.test(el.tagName);
  SplitText.create(el, {
    type: type === 'lines' ? 'lines' : `lines,${type}`,
    mask: 'lines',
    autoSplit: true,
    linesClass: 'split-line',
    aria: isHeading ? 'auto' : 'none',
    onSplit(self) {
      gsap.set(el, { visibility: 'visible' });
      if (done) return;
      const targets = type === 'lines' ? self.lines : type === 'words' ? self.words : self.chars;
      return gsap.from(targets, {
        yPercent: 110,
        duration: durations[type],
        stagger: staggers[type],
        ease: ease.out,
        delay,
        onComplete: () => { done = true; },
        scrollTrigger: { trigger: el, start: 'clamp(top 88%)', once: true },
      });
    },
  });
}

function blockTween(el: HTMLElement) {
  const kind = el.dataset.reveal || 'up';
  const delay = parseFloat(el.dataset.delay || '0');
  const from: gsap.TweenVars =
    kind === 'clip' ? { clipPath: 'inset(100% 0% 0% 0%)' }
    : kind === 'line' ? { scaleX: 0, transformOrigin: '0% 50%' }
    : { yPercent: 18, clipPath: 'inset(100% 0% 0% 0%)' };
  const to: gsap.TweenVars =
    kind === 'line' ? { scaleX: 1 } : { yPercent: 0, clipPath: 'inset(0% 0% 0% 0%)' };
  gsap.set(el, { visibility: 'visible' });
  gsap.fromTo(el, from, {
    ...to,
    duration: 1.2,
    ease: ease.out,
    delay,
    clearProps: kind === 'line' ? 'transform' : 'clipPath,transform',
    scrollTrigger: { trigger: el, start: 'clamp(top 90%)', once: true },
  });
}

/** Wire every reveal inside `root`. Below-the-fold splits wait for fonts + near-viewport so initial paint/TBT stay minimal. */
export function initReveals(root: ParentNode = document) {
  const intro = gsap.timeline({ paused: true });
  if (prefersReducedMotion()) return intro;

  const splits = [...root.querySelectorAll<HTMLElement>('[data-split]:not([data-intro])')];
  const reveals = [...root.querySelectorAll<HTMLElement>('[data-reveal]:not([data-intro])')];

  let cancelled = false;
  let observer: IntersectionObserver | null = null;
  const timers: ReturnType<typeof setTimeout>[] = [];

  const mountDeferred = () => {
    if (cancelled) return;
    const runImmediate = window.scrollY > 10 || Boolean(window.location.hash);

    if (runImmediate || typeof IntersectionObserver === 'undefined') {
      reveals.forEach(blockTween);
      splits.forEach(splitTween);
      return;
    }

    const done = new WeakSet<HTMLElement>();
    const isSplit = new Set<HTMLElement>(splits);

    observer = new IntersectionObserver(
      (entries) => {
        if (cancelled) return;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          if (done.has(el)) continue;
          done.add(el);
          observer?.unobserve(el);
          // Each new trigger measures itself. No refresh of the whole page here: that would run mid-scroll.
          if (isSplit.has(el)) splitTween(el);
          else blockTween(el);
        }
      },
      { rootMargin: '600px 0px' },
    );

    for (const el of [...reveals, ...splits]) observer.observe(el);
  };

  if (window.scrollY > 10 || Boolean(window.location.hash)) {
    mountDeferred();
  } else {
    // Wait until fonts are ready so SplitText only ever splits once with final metrics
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
