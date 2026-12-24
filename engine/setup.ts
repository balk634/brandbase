// Project motion. Runs once on the client before the first page.
// No intro screen: the page is usable the moment it paints. Between pages the colour of the page you asked for
// opens from the thing you pressed until it fills the screen, then clears from the top down, headline first.
// Pages without a colour of their own, and anyone who asked for less motion, get a quick fade through white.
import { gsap } from 'gsap';
import { prefersReducedMotion, setTransition } from '@/engine';
import { subjects } from '@/data/subjects';

const OPEN = 'inset(0px 0px 0px 0px round 0px)';

/** The rectangle of `el` as a clip-path on a full-screen layer, kept inside the screen. */
function clipTo(el: Element) {
  const r = el.getBoundingClientRect();
  const px = (n: number) => `${Math.max(0, Math.round(n))}px`;
  return `inset(${px(r.top)} ${px(innerWidth - r.right)} ${px(innerHeight - r.bottom)} ${px(r.left)} round 8px)`;
}

export function setup() {
  setTransition({
    leave: (el, link) => {
      const id = link && subjects[link.pathname]?.id;
      if (!link || !id || id === 'studio' || prefersReducedMotion()) {
        delete el.dataset.subject;
        return gsap.fromTo(el, { autoAlpha: 0, clipPath: OPEN }, { autoAlpha: 1, duration: 0.18, ease: 'power1.out' });
      }
      el.dataset.subject = id;
      // From the coloured word itself, not the picture beside it
      const from = link.querySelector('.word__ink') ?? link;
      gsap.set(el, { autoAlpha: 1 });
      return gsap.fromTo(el, { clipPath: clipTo(from) }, { clipPath: OPEN, duration: 0.46, ease: 'power2.inOut' });
    },
    enter: (el) => {
      if (!el.dataset.subject) return gsap.to(el, { autoAlpha: 0, duration: 0.25, ease: 'power1.out', delay: 0.02 });
      return gsap.to(el, { clipPath: 'inset(100% 0px 0px 0px round 0px)', duration: 0.5, ease: 'power2.inOut', onComplete: () => { gsap.set(el, { autoAlpha: 0 }); } });
    },
  });
}
