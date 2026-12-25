// From the sheet to the system and back, as one movement. Every order is a box that is always on screen: it travels,
// changes size and colour, and its name goes with it. What only one side has fades out early or in late, so no box is
// ever empty. A press halfway starts from wherever everything is at that moment.
import { gsap } from 'gsap';

const LENGTH = 0.9;
const EASE = 'power2.inOut';
type Was = { box: DOMRect; colour: string; radius: string; name: DOMRect; face: HTMLElement };
export type Before = { stage: DOMRect; boxes: Map<string, Was>; loose: { at: DOMRect; el: HTMLElement }[] };

const orders = (stage: Element) => [...stage.querySelectorAll<HTMLElement>('[data-order]')];
const nameOf = (el: Element) => el.querySelector<HTMLElement>('[data-name]')!;

/** A copy that keeps its look when it leaves its place: only for the eye, never for a reader or the keyboard. */
function copy(el: HTMLElement) {
  const c = el.cloneNode(true) as HTMLElement;
  c.querySelectorAll('.so__was').forEach((x) => x.remove());
  c.inert = true;
  c.setAttribute('aria-hidden', 'true');
  c.style.color = getComputedStyle(el).color;
  return c;
}

/** What is on screen now. Call it before the change. */
export function look(stage: HTMLElement): Before {
  return {
    stage: stage.getBoundingClientRect(),
    boxes: new Map(orders(stage).map((li) => {
      const box = li.firstElementChild as HTMLElement;
      const s = getComputedStyle(box);
      const face = copy(box);
      face.classList.add('so__was');
      return [li.dataset.order!, { box: box.getBoundingClientRect(), colour: s.backgroundColor, radius: s.borderTopLeftRadius, name: nameOf(li).getBoundingClientRect(), face }];
    })),
    loose: [...stage.querySelectorAll<HTMLElement>('[data-loose]')].map((el) => ({ at: el.getBoundingClientRect(), el: copy(el) })),
  };
}

/** Moves everything from where it was to where it is now. Call it right after the change. */
export function travel(stage: HTMLElement, layer: HTMLElement, was: Before, done: (resized: boolean) => void) {
  // Read everything first, then write
  const to = stage.getBoundingClientRect();
  const now = orders(stage).map((li) => {
    const box = li.firstElementChild as HTMLElement;
    const s = getComputedStyle(box);
    return { li, box, at: box.getBoundingClientRect(), colour: s.backgroundColor, radius: s.borderTopLeftRadius, name: nameOf(li), nameAt: nameOf(li).getBoundingClientRect(), from: was.boxes.get(li.dataset.order!)! };
  });
  const tl = gsap.timeline({
    paused: true,
    defaults: { duration: LENGTH, ease: EASE },
    onComplete: () => {
      now.forEach(({ li, box, name, from }) => {
        from.face.remove();
        gsap.set([li, box, name, ...box.querySelectorAll('[data-rest]')], { clearProps: 'all' });
      });
      layer.replaceChildren();
      gsap.set(stage, { clearProps: 'height' });
      done(Math.abs(to.height - was.stage.height) > 1);
    },
  });

  if (Math.abs(to.height - was.stage.height) > 1) tl.fromTo(stage, { height: was.stage.height }, { height: to.height }, 0);

  // Headings and column names belong to one side only
  layer.replaceChildren(...was.loose.map(({ at, el }) => {
    gsap.set(el, { position: 'absolute', margin: 0, left: at.left - was.stage.left, top: at.top - was.stage.top, width: at.width });
    return el;
  }));
  if (was.loose.length) tl.to(layer.children, { opacity: 0, duration: 0.25, ease: 'none' }, 0);
  tl.fromTo(stage.querySelectorAll('.so__side [data-loose]'), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'none', clearProps: 'opacity' }, 0.5);

  now.forEach(({ li, box, at, colour, radius, name, nameAt, from }, i) => {
    const t = i * 0.025;
    // Both faces keep their own full width while the box around them changes, so no line ever re-wraps on the way
    gsap.set(li, { height: at.height });
    gsap.set(from.face, { position: 'absolute', left: 0, top: 0, width: from.box.width, height: from.box.height, x: 0, y: 0, background: 'none', borderRadius: 0 });
    box.append(from.face);
    const inner = box.querySelector<HTMLElement>('[data-face]')!;
    gsap.set(inner, { width: at.width, height: at.height });
    tl.fromTo(box,
      { position: 'absolute', left: 0, top: 0, x: from.box.left - was.stage.left - (at.left - to.left), y: from.box.top - was.stage.top - (at.top - to.top), width: from.box.width, height: from.box.height, backgroundColor: from.colour, borderRadius: from.radius },
      { x: 0, y: 0, width: at.width, height: at.height, backgroundColor: colour, borderRadius: radius }, t);
    // The name: the old one and the new one share a path, and one becomes the other on the way
    const dx = nameAt.left - at.left - (from.name.left - from.box.left);
    const dy = nameAt.top - at.top - (from.name.top - from.box.top);
    const old = nameOf(from.face);
    tl.to(old, { x: `+=${dx}`, y: `+=${dy}` }, t)
      .fromTo(name, { x: -dx, y: -dy }, { x: 0, y: 0 }, t)
      .to(old, { opacity: 0, duration: 0.1, ease: 'none' }, t + 0.42)
      .fromTo(name, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: 'none' }, t + 0.4)
      .to(from.face.querySelectorAll('[data-rest]'), { opacity: 0, duration: 0.25, ease: 'none' }, t)
      .fromTo(inner.querySelectorAll('[data-rest]'), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'none' }, t + 0.45);
  });
  return tl;
}
