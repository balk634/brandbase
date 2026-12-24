// The box that packs itself: a short film, one picture per step of the scroll, drawn on a canvas. The pictures are
// fetched only when the section is close, and phones get half as many, smaller. Frames come from brand/pictures.
import { gsap } from 'gsap';

const FRAMES = 54;

export function packing(root: HTMLElement) {
  const canvas = root.querySelector('canvas');
  const pen = canvas?.getContext('2d');
  const steps = [...root.querySelectorAll<HTMLElement>('[data-step]')];
  if (!canvas || !pen) return;

  const small = innerWidth < 700;
  const every = small ? 2 : 1;
  const list = Array.from({ length: Math.ceil(FRAMES / every) }, (_, i) => Math.min(FRAMES - 1, i * every));
  if (list[list.length - 1] !== FRAMES - 1) list.push(FRAMES - 1);
  const film: (HTMLImageElement | undefined)[] = [];
  const run = { p: 0 };
  let shown = -1;

  const draw = () => {
    const played = Math.min(1, Math.max(0, (run.p - 0.02) / 0.88)); // the finished box rests a moment before the page moves on
    const want = Math.round(played * (list.length - 1));
    // Not here yet: the nearest one that is
    let at = -1;
    for (let d = 0; d < list.length && at < 0; d++) at = film[want - d] ? want - d : film[want + d] ? want + d : -1;
    if (at >= 0 && at !== shown) {
      const img = film[at]!;
      if (canvas.width !== img.naturalWidth) { canvas.width = img.naturalWidth; canvas.height = img.naturalHeight; }
      pen.clearRect(0, 0, canvas.width, canvas.height);
      pen.drawImage(img, 0, 0);
      shown = at;
    }
    const now = played < 0.05 ? 0 : played < 0.84 ? 1 : 2;
    steps.forEach((s, i) => s.toggleAttribute('data-on', i <= now));
  };

  let gone = false;
  const fetchAll = () => {
    // First, last and every fourth, then the ones between, so an early scroll already has something to show
    const order = [...list.keys()].sort((a, b) => Number(a % 4 !== 0) - Number(b % 4 !== 0) || a - b);
    const next = () => {
      const i = order.shift();
      if (i === undefined || gone) return;
      const img = new Image();
      img.src = `/images/websites/packing/${small ? 's' : 'l'}-${String(list[i]).padStart(2, '0')}.webp`;
      img.decode().then(() => { film[i] = img; if (!gone) draw(); }, () => {}).finally(next);
    };
    for (let k = 0; k < 6; k++) next();
  };
  const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); fetchAll(); } }, { rootMargin: '120% 0px' });
  near.observe(root);

  draw();
  gsap.to(run, { p: 1, ease: 'none', onUpdate: draw, scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.25 } });
  return () => { gone = true; near.disconnect(); steps.forEach((s) => s.setAttribute('data-on', '')); };
}
