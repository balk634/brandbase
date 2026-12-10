// Header tone: one variable on <html> (data-tone = front | back | counter) that every piece of
// fixed UI reads. Each section declares the ground it paints with data-tone; whichever section
// sits under the header wins. The hero changes its own data-tone as the counter rises.
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let active: HTMLElement | null = null;
const LINE = 34; // px from the top: the header's midline

export function applyTone() {
  const tone = active?.dataset.tone || 'front';
  if (document.documentElement.dataset.tone !== tone) document.documentElement.dataset.tone = tone;
  // "Where am I": the section name beside the logo, and the matching nav link.
  const where = active?.dataset.where ?? '';
  const label = document.querySelector('[data-where-label]');
  if (label && label.textContent !== where) label.textContent = where;
  document.querySelectorAll<HTMLElement>('[data-sec]').forEach((a) => {
    a.classList.toggle('is-here', !!active && a.dataset.sec === active.id);
  });
}

/** Call inside onPage/usePage so the triggers are reverted on navigation. */
export function initTone() {
  const sections = [...document.body.querySelectorAll<HTMLElement>('[data-tone]')];
  sections.forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: `top top+=${LINE}`,
      end: `bottom top+=${LINE}`,
      onToggle: (self) => {
        if (self.isActive) { active = el; applyTone(); }
      },
    });
  });
  active =
    window.scrollY <= 10
      ? sections[0] ?? null
      : sections.find((el) => {
          const r = el.getBoundingClientRect();
          return r.top <= LINE && r.bottom > LINE;
        }) ?? sections[0] ?? null;
  applyTone();
  return () => { active = null; };
}

/** The hero calls this when its own tone changes while it is under the header. */
export function setSectionTone(el: HTMLElement, tone: 'front' | 'back' | 'counter') {
  if (el.dataset.tone === tone) return;
  el.dataset.tone = tone;
  if (active === el) applyTone();
}
