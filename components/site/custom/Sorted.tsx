'use client';
// The same six orders, as rows in the sheet and as a sorted day in the system. The rows themselves travel (turn.ts).
// The scroll sorts them the first time; nothing here moves or changes colour by itself. After that there is the switch.
import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { custom, type Order } from '@/data/custom';
import { look, travel } from './turn';

gsap.registerPlugin(ScrollTrigger);
const { sorted } = custom;
const GROUPS = ['you', 'today', 'done'] as const;
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Sorted() {
  const root = useRef<HTMLElement>(null);
  const layer = useRef<HTMLDivElement>(null); // what is leaving fades out in here
  const moving = useRef<gsap.core.Timeline>(undefined);
  const drive = useRef<ScrollTrigger>(undefined);
  const [on, setOn] = useState(true); // which one is in the page; without JS or motion, the finished system
  const [pick, setPick] = useState(true); // which half of the switch is lit: halfway down the scroll it changes over
  const [sent, setSent] = useState<string[]>([]);

  /** Swap the sheet and the system, and get the journey between them. It starts at 0, looking exactly like before. */
  const swap = (next: boolean) => {
    const stage = root.current!.querySelector<HTMLElement>('.so__stage')!;
    const before = look(stage);
    moving.current?.kill();
    stage.style.height = '';
    flushSync(() => setOn(next));
    moving.current = travel(stage, layer.current!, before, (resized) => {
      drive.current?.kill();
      drive.current = undefined;
      moving.current = undefined;
      stage.style.minHeight = '';
      if (resized) ScrollTrigger.refresh();
    });
    return moving.current;
  };

  const press = (next: boolean) => {
    drive.current?.kill(); // from now on it is the visitor's
    drive.current = undefined;
    setPick(next);
    if (calm()) { setOn(next); return; }
    const t = moving.current;
    if (next !== on) swap(next).timeScale(1).play();
    else if (t) { gsap.killTweensOf(t); t.play(); }
  };

  // It starts as the sheet and the scroll sorts it: the rows follow the page down, and back up.
  const go = useRef(swap);
  useEffect(() => { go.current = swap; });
  useEffect(() => {
    const el = root.current;
    if (!el || calm()) return;
    const stage = el.querySelector<HTMLElement>('.so__stage')!;
    let gone = false;
    // A new screen size: the measured journey no longer fits, so it is simply over
    const finish = () => {
      const t = moving.current;
      if (!drive.current || !t) return;
      gsap.killTweensOf(t);
      t.progress(1);
      setPick(true);
    };
    // Only while the switch and the orders are still below the screen: nobody should see the finished day flick back to the sheet.
    // Fonts first, or the height it keeps is the fallback font's.
    document.fonts.ready.then(() => {
      if (gone || el.querySelector('.so__switch')!.getBoundingClientRect().top < window.innerHeight) return;
      stage.style.minHeight = `${stage.offsetHeight}px`; // keep the finished height, so sorting moves nothing below
      flushSync(() => { setOn(false); setPick(false); });
      let wide = window.innerWidth;
      drive.current = ScrollTrigger.create({
        trigger: stage,
        start: 'top 62%',
        end: 'top 16%',
        onRefresh: () => { if (window.innerWidth !== wide) { wide = window.innerWidth; finish(); } },
        onUpdate: (self) => {
          const t = moving.current ?? go.current(true).pause(0);
          gsap.to(t, { progress: self.progress, duration: 0.45, ease: 'power2.out', overwrite: true, onUpdate: () => { setPick(t.progress() > 0.5); } });
        },
      });
    });
    return () => { gone = true; drive.current?.kill(); if (moving.current) { gsap.killTweensOf(moving.current); moving.current.kill(); } };
  }, []);

  const card = (o: Order) => (
    <li key={o.id} data-order={o.id} data-group={o.group}>
      <div className="so__card" data-group={o.group}><div data-face>
        <p className="so__when" data-rest>{o.when}</p>
        <h4 className="so__name" data-name>{o.name}</h4>
        <p className="so__line" data-rest>{o.line}</p>
        {o.action ? <button type="button" className="so__go" data-rest disabled={sent.includes(o.id)} onClick={() => { setSent((s) => [...s, o.id]); }}>{sent.includes(o.id) ? sorted.sent : o.action}<span className="sr-only"> to {o.name}</span></button> : null}
      </div></div>
    </li>
  );

  return (
    <section className="cs-sorted" ref={root} id="sorted" data-tone="cs-ops" aria-labelledby="sorted-title">
      <div className="wrap">
        <div className="cs-sorted__head">
          <h2 className="cs-title h-xl" id="sorted-title" data-split="lines">{sorted.title[0]} <br />{sorted.title[1]}</h2>
          <p className="cs-intro" data-reveal="up">{sorted.intro}</p>
        </div>
        <fieldset className="so__switch" data-on={pick ? '' : undefined}>
          <legend className="sr-only">{sorted.pick}</legend>
          <span className="so__thumb" aria-hidden="true" />
          {[false, true].map((x) => (
            <label key={String(x)}><input className="sr-only" type="radio" name="so" checked={pick === x} onChange={() => press(x)} /><span>{x ? sorted.system : sorted.sheet}</span></label>
          ))}
        </fieldset>
        <div className="so__stage">
          {on ? (
            <div className="so__side so__day">
              {GROUPS.map((g) => (
                <section key={g} data-group={g} aria-label={sorted.groups[g]}>
                  <h3 data-loose>{sorted.groups[g]}</h3>
                  <ul>{sorted.orders.filter((o) => o.group === g).map(card)}</ul>
                </section>
              ))}
            </div>
          ) : (
            <div className="so__side so__sheet">
              <p className="so__row so__row--head" data-loose>{sorted.head.map((x) => <span key={x}>{x}</span>)}</p>
              <ul>
                {sorted.orders.map((o) => (
                  <li key={o.id} data-order={o.id} data-group={o.group}><div className="so__strip"><div className="so__row" data-face>{o.sheet.map((x, i) => (i ? <span key={i} data-rest>{x}</span> : <span key={i}><span data-name>{x}</span></span>))}<i className="so__rule" data-rest /></div></div></li>
                ))}
              </ul>
            </div>
          )}
          <div className="so__leaving so__day" ref={layer} aria-hidden="true" />
        </div>
        <p className="so__note">{sorted.note}</p>
      </div>
    </section>
  );
}
