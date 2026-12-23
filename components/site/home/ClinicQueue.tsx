'use client';
// A waiting room that runs itself: send one patient in, the list moves up, and whoever is now first is told on WhatsApp.
// The list never empties: someone new walks in each time, so the card keeps its height.
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { gsap } from 'gsap';
import { flip, useFlip } from '@/engine/flip';
import { home } from '@/data/home';
import { BtnBody, btnClass } from '../Button';
import { useDemo } from '../useDemo';

const q = home.clinics.queue;
const SHOWN = 4;
const at = (i: number) => q.people[i % q.people.length];

export function ClinicQueue() {
  useFlip();
  const root = useRef<HTMLDivElement>(null);
  const [turn, setTurn] = useState(0); // whose turn it is: everything on the card follows from this
  const send = () => {
    const el = root.current;
    if (!el) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const Flip = calm ? undefined : flip();
    const state = Flip?.getState(el.querySelectorAll('[data-flip-id]'));
    flushSync(() => setTurn((t) => t + 1));
    if (!state || !Flip) return;
    Flip.from(state, {
      targets: el.querySelectorAll('[data-flip-id]'),
      duration: 0.8, ease: 'power3.inOut', simple: true, scale: false,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, x: 40 }, { autoAlpha: 1, x: 0, duration: 0.6, delay: 0.25, ease: 'power3.out', clearProps: 'all' }),
    });
    gsap.fromTo(el.querySelector('[data-wa]'), { autoAlpha: 0, y: 26, scale: 0.92 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, delay: 0.75, ease: 'back.out(1.6)', clearProps: 'all' });
  };
  const mine = useDemo(root, send);
  const first = at(turn + 1).name.split(' ')[0];

  return (
    <div className="hq" ref={root} role="group" aria-label={q.label}>
      <div className="hq__card">
        <p className="hq__h">{q.doctor}</p>
        <ul className="hq__in">
          <li className="hq__row" key={turn} data-flip-id={`p${turn}`}><b>{at(turn).name}</b><span>{at(turn).why}</span></li>
        </ul>
        <p className="hq__h">{q.waiting}</p>
        <ol className="hq__list">
          {Array.from({ length: SHOWN }, (_, i) => turn + 1 + i).map((n, i) => (
            <li className="hq__row" key={n} data-flip-id={`p${n}`} data-first={i === 0 || undefined}>
              <b>{at(n).name}</b><span>{at(n).why}</span>{i === 0 ? <em>{q.next}</em> : null}
            </li>
          ))}
        </ol>
        <button type="button" className={btnClass({ arrow: '→' })} onClick={() => { mine(); send(); }}><BtnBody arrow="→">{q.action}</BtnBody></button>
      </div>
      <figure className="hq__wa" data-wa>
        <figcaption>{q.from}</figcaption>
        <p aria-live="polite">{q.message(first)}</p>
      </figure>
      <p className="note">{q.note}</p>
    </div>
  );
}
