// Header tone: one variable on <html> (data-tone) that the header reads for its colour.
// Each section names the ground it paints with data-tone="…"; whichever section sits under the header wins.
// The colours themselves are in site.css (shared tones) and in each page's stylesheet (its own).
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let active: HTMLElement | null = null;
const LINE = 34; // px from the top: the header's midline

export function applyTone() {
  const tone = active?.dataset.tone || 'white';
  if (document.documentElement.dataset.tone !== tone) document.documentElement.dataset.tone = tone;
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

/** For a section that changes its own ground while it is under the header (the contact form does). */
export function setSectionTone(el: HTMLElement, tone: string) {
  if (el.dataset.tone === tone) return;
  el.dataset.tone = tone;
  if (active === el) applyTone();
}
