// The first word of the sentence, "clinics", opens onto the MedBase panel. The sentence and the panel lie one over
// the other and hold still while it does: the word goes to its place at the top of the panel, and the yellow growing
// from it uncovers the rest, so the screen is never just a colour. All of it is worked out from one number.
import { gsap } from 'gsap';
import { setSectionTone } from '@/engine/tone';

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const part = (p: number, from: number, to: number) => Math.min(1, Math.max(0, (p - from) / (to - from)));

export function opening(root: HTMLElement) {
  const find = (s: string) => root.querySelector<HTMLElement>(s);
  const say = find('.h-say'), word = find('.word'), ink = find('.word__ink'), fill = find('[data-open-fill]');
  const holder = find('.h-panel'), panel = find('.hp--clinics'), inner = find('.hp--clinics .hp__in'), slot = find('[data-open-slot]');
  if (!say || !word || !ink || !fill || !holder || !panel || !inner || !slot) return;
  const comma = word.nextElementSibling; // it would hang there alone

  // A sentence taller than the screen is read to its end before it holds
  const over = () => Math.max(0, say.offsetHeight - innerHeight);
  const hold = () => holder.offsetHeight - panel.offsetHeight;
  // Everything is measured from the top left of the sentence
  let m = { x: 0, y: 0, l: 0, t: 0, r: 0, b: 0, w: 0, h: 0, top: 0, round: 8, toX: 0, toY: 0, grow: 1, tall: 0, view: 0 };
  const measure = () => {
    say.style.top = `${-over()}px`;
    holder.style.marginTop = `${over()}px`;
    gsap.set([word, inner], { clearProps: 'transform' });
    const s = say.getBoundingClientRect(), w = word.getBoundingClientRect(), i = ink.getBoundingClientRect();
    const p = panel.getBoundingClientRect(), k = slot.getBoundingClientRect();
    const top = over(), grow = k.height / w.height;
    m = {
      x: w.left - s.left + w.width / 2, y: w.top - s.top + w.height / 2, // middle of the word
      l: i.left - s.left, t: i.top - s.top, r: i.right - s.left, b: i.bottom - s.top,
      w: s.width, h: s.height, top, round: parseFloat(getComputedStyle(ink).borderTopLeftRadius) || 0,
      toX: k.left - p.left + (w.width * grow) / 2, toY: top + k.top - p.top + k.height / 2, grow,
      tall: p.height, view: innerHeight,
    };
  };

  const run = { p: 0 };
  const travel = gsap.parseEase('power2.inOut'), spread = gsap.parseEase('power2.in'), settle = gsap.parseEase('power2.out');
  const px = (n: number) => `${Math.max(0, n).toFixed(1)}px`;
  const draw = () => {
    const a = travel(part(run.p, 0, 0.8)), q = spread(part(run.p, 0, 0.88)), f = part(run.p, 0.6, 0.95);
    const s = mix(1, m.grow, a);
    const cx = mix(m.x, m.toX, a), cy = mix(m.y, m.toY, a);
    gsap.set(word, { x: cx - m.x, y: cy - m.y, scale: s });
    gsap.set(comma, { opacity: Math.max(0, 1 - a * 12) });
    // The four edges of the yellow, from the word to the whole screen. Left and top are near, so they get there first
    // and no line of the panel is ever cut at its beginning.
    const near = 1 - (1 - q) ** 4;
    const l = mix(cx + (m.l - m.x) * s, 0, near), t = mix(cy + (m.t - m.y) * s, 0, near);
    const r = mix(cx + (m.r - m.x) * s, m.w, q), b = mix(cy + (m.b - m.y) * s, m.top + m.view, q);
    const round = px(m.round * s * (1 - q));
    fill.style.visibility = run.p > 0 ? 'visible' : 'hidden';
    fill.style.clipPath = `inset(${px(t)} ${px(m.w - r)} ${px(m.h - b)} ${px(l)} round ${round})`;
    panel.style.clipPath = run.p <= 0 ? '' : q >= 1 ? 'none' : `inset(${px(t - m.top)} ${px(m.w - r)} ${px(m.tall - (b - m.top))} ${px(l)} round ${round})`;
    gsap.set(inner, { opacity: f, y: 56 * (1 - settle(f)) });
    panel.toggleAttribute('data-shut', f < 0.7); // the queue waits to play until it can be seen (useDemo)
    const tone = q > 0.5 && t < m.top + 30 ? 'yellow' : 'white';
    setSectionTone(say, tone);
    setSectionTone(holder, tone);
  };

  measure();
  draw();
  gsap.to(run, {
    p: 1, ease: 'none', onUpdate: draw,
    scrollTrigger: { trigger: root, start: () => `top+=${over()} top`, end: () => `+=${hold() * 0.94}`, scrub: 0.3, onRefreshInit: measure, onRefresh: draw },
  });

  // Someone tabbing to a button that is covered gets the side it is on
  const toSay = (e: FocusEvent) => { if (!word.contains(e.target as Node) && run.p > 0.05) scrollTo({ top: over(), behavior: 'instant' }); };
  const toPanel = () => { if (run.p < 0.9) scrollTo({ top: over() + hold(), behavior: 'instant' }); };
  say.addEventListener('focusin', toSay);
  panel.addEventListener('focusin', toPanel);
  return () => {
    say.removeEventListener('focusin', toSay);
    panel.removeEventListener('focusin', toPanel);
    say.style.top = '';
    panel.removeAttribute('data-shut');
    [holder, panel, fill].forEach((el) => el.removeAttribute('style'));
  };
}
