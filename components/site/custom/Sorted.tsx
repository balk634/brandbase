'use client';
// The same six orders, as rows in the sheet and as a sorted day in the system. The rows themselves travel.
// It turns by itself once when it comes into view; after that the switch is the visitor's.
import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { flip, useFlip } from '@/engine/flip';
import { applyTone } from '@/motion/tone';
import { custom, type Order } from '@/data/custom';

gsap.registerPlugin(ScrollTrigger);
const { sorted } = custom;
const GROUPS = ['you', 'today', 'done'] as const;
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Sorted() {
  useFlip();
  const root = useRef<HTMLElement>(null);
  const touched = useRef(false);
  const [on, setOn] = useState(true); // without JS or motion the finished system is what you see
  const [sent, setSent] = useState<string[]>([]);

  const turn = (next: boolean) => {
    const el = root.current;
    if (!el) return;
    const Flip = calm() ? undefined : flip();
    const state = Flip?.getState(el.querySelectorAll('[data-flip-id]'));
    const h = el.querySelector<HTMLElement>('.so__stage')!;
    const from = h.offsetHeight;
    flushSync(() => setOn(next));
    applyTone();
    if (!state || !Flip) return;
    const cards = el.querySelectorAll('[data-flip-id]');
    // The rows are out of the flow while they travel, so every list and the stage hold their height until the last one lands.
    const lists = [...el.querySelectorAll('.so__stage ul')];
    lists.map((u) => (u as HTMLElement).offsetHeight).forEach((px, i) => gsap.set(lists[i], { minHeight: px }));
    const settle = () => { gsap.set([h, ...lists], { clearProps: 'height,minHeight' }); ScrollTrigger.refresh(); };
    gsap.killTweensOf(h);
    gsap.fromTo(h, { height: from }, { height: h.offsetHeight, duration: 0.9, ease: 'power3.inOut' });
    gsap.fromTo(el.querySelectorAll('[data-fade]'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, delay: 0.45, clearProps: 'all' });
    gsap.fromTo(el.querySelectorAll('[data-inside]'), { opacity: 0 }, { opacity: 1, duration: 0.4, delay: 0.3, stagger: { amount: 0.3 }, clearProps: 'all' });
    Flip.from(state, { targets: cards, duration: 0.95, ease: 'power3.inOut', stagger: 0.05, scale: false, absolute: true, zIndex: 2, onComplete: settle });
  };

  // Start in the sheet (off screen, before anyone sees it), then turn once.
  const auto = useRef(turn);
  useEffect(() => { auto.current = turn; });
  useEffect(() => {
    const el = root.current;
    if (!el || calm()) return;
    const stage = el.querySelector<HTMLElement>('.so__stage')!;
    let timer = 0;
    let gone = false;
    // Only while it is still below the screen: nobody should see the finished day flick back to the sheet.
    // Fonts first, or the height it keeps is the fallback font's.
    document.fonts.ready.then(() => {
      if (gone || touched.current || el.getBoundingClientRect().top < window.innerHeight) return;
      stage.style.minHeight = `${stage.offsetHeight}px`; // keep the finished height, so turning moves nothing below
      flushSync(() => setOn(false));
      applyTone();
      io.observe(stage);
    });
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      timer = window.setTimeout(() => { if (!touched.current) auto.current(true); }, 1200);
    }, { rootMargin: '0px 0px -40% 0px' });
    return () => { io.disconnect(); window.clearTimeout(timer); gone = true; };
  }, []);

  const card = (o: Order) => (
    <li key={o.id} className="so__card" data-group={o.group} data-flip-id={o.id}>
      <div data-inside>
        <p className="so__when">{o.when}</p>
        <h4 className="so__name">{o.name}</h4>
        <p className="so__line">{o.line}</p>
        {o.action ? <button type="button" className="so__go" disabled={sent.includes(o.id)} onClick={() => { touched.current = true; setSent((s) => [...s, o.id]); }}>{sent.includes(o.id) ? sorted.sent : o.action}<span className="sr-only"> to {o.name}</span></button> : null}
      </div>
    </li>
  );

  return (
    <section className="cs-sorted" ref={root} id="sorted" data-tone={on ? 'back' : 'cs-paper'} data-on={on ? '' : undefined} aria-labelledby="sorted-title">
      <div className="wrap">
        <div className="cs-sorted__head">
          <h2 className="cs-title h-xl" id="sorted-title" data-split="lines">{sorted.title[0]} <br />{sorted.title[1]}</h2>
          <p className="cs-intro" data-reveal="up">{sorted.intro}</p>
        </div>
        <fieldset className="so__switch">
          <legend className="sr-only">{sorted.pick}</legend>
          {[false, true].map((x) => (
            <label key={String(x)}><input className="sr-only" type="radio" name="so" checked={on === x} onChange={() => { touched.current = true; turn(x); }} /><span>{x ? sorted.system : sorted.sheet}</span></label>
          ))}
        </fieldset>
        <div className="so__stage">
          {on ? (
            <div className="so__day">
              {GROUPS.map((g) => (
                <section key={g} data-group={g} aria-label={sorted.groups[g]}>
                  <h3 data-fade>{sorted.groups[g]}</h3>
                  <ul>{sorted.orders.filter((o) => o.group === g).map(card)}</ul>
                </section>
              ))}
            </div>
          ) : (
            <div className="so__sheet">
              <p className="so__row so__row--head" data-fade>{sorted.head.map((x) => <span key={x}>{x}</span>)}</p>
              <ul>
                {sorted.orders.map((o) => (
                  <li key={o.id} className="so__row" data-flip-id={o.id}>{o.sheet.map((x, i) => <span key={i} data-inside>{x}</span>)}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <p className="so__note">{sorted.note}</p>
      </div>
    </section>
  );
}
