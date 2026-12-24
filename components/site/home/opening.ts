// The first word of the sentence, "clinics", opens until it is the MedBase panel. The sentence holds still while it
// does. Word and colour are worked out from one number, so the colour never leaves the word it grows from.
import { gsap } from 'gsap';
import { setSectionTone } from '@/engine/tone';

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export function opening(root: HTMLElement) {
  const say = root.querySelector<HTMLElement>('.h-say');
  const word = root.querySelector<HTMLElement>('.word');
  const ink = word?.querySelector<HTMLElement>('.word__ink');
  const fill = root.querySelector<HTMLElement>('[data-open-fill]');
  if (!say || !word || !ink || !fill) return;
  const comma = word.nextElementSibling; // it would hang there alone

  // A sentence taller than the screen is read to its end before it holds
  const over = () => Math.max(0, say.offsetHeight - innerHeight);
  let m = { x: 0, y: 0, l: 0, t: 0, r: 0, b: 0, w: 0, h: 0, top: 0, round: 8, grow: 2 };
  const measure = () => {
    say.style.top = `${-over()}px`;
    gsap.set(word, { clearProps: 'transform' });
    const s = say.getBoundingClientRect(), w = word.getBoundingClientRect(), i = ink.getBoundingClientRect();
    m = {
      x: w.left - s.left + w.width / 2, y: w.top - s.top + w.height / 2, // middle of the word
      l: i.left - s.left, t: i.top - s.top, r: i.right - s.left, b: i.bottom - s.top,
      w: s.width, h: s.height, top: over(), round: parseFloat(getComputedStyle(ink).borderTopLeftRadius) || 0,
      grow: Math.min(3, (s.width * 0.66) / w.width),
    };
  };

  const run = { p: 0 };
  const travel = gsap.parseEase('power2.inOut'), spread = gsap.parseEase('power3.in');
  const draw = () => {
    const a = travel(Math.min(1, run.p / 0.8)), q = spread(Math.min(1, run.p / 0.9));
    const s = mix(1, m.grow, a);
    const cx = mix(m.x, m.w / 2, a), cy = mix(m.y, m.top + (m.h - m.top) * 0.56, a);
    gsap.set(word, { x: cx - m.x, y: cy - m.y, scale: s });
    gsap.set(comma, { opacity: Math.max(0, 1 - a * 12) });
    const l = mix(cx + (m.l - m.x) * s, 0, q), t = mix(cy + (m.t - m.y) * s, 0, q);
    const r = mix(m.w - cx - (m.r - m.x) * s, 0, q), b = mix(m.h - cy - (m.b - m.y) * s, 0, q);
    fill.style.visibility = run.p > 0 ? 'visible' : 'hidden';
    fill.style.clipPath = `inset(${t.toFixed(1)}px ${r.toFixed(1)}px ${b.toFixed(1)}px ${l.toFixed(1)}px round ${(m.round * s * (1 - q)).toFixed(1)}px)`;
    setSectionTone(say, q > 0.5 && t < m.top + 30 ? 'yellow' : 'white');
  };

  measure();
  gsap.to(run, {
    p: 1, ease: 'none', onUpdate: draw,
    scrollTrigger: { trigger: root, start: () => `top+=${over()} top`, end: 'bottom bottom', scrub: 0.3, onRefreshInit: measure, onRefresh: draw },
  });

  // Someone tabbing back to a button the colour has covered gets the sentence back
  const back = (e: FocusEvent) => { if (!word.contains(e.target as Node) && run.p > 0.05) scrollTo({ top: over(), behavior: 'instant' }); };
  say.addEventListener('focusin', back);
  return () => {
    say.removeEventListener('focusin', back);
    say.style.top = '';
    fill.removeAttribute('style');
  };
}
