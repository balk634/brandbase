'use client';
// A website that feeds the system behind it: book a time on the phone and it appears in the restaurant's list,
// and that time is full from then on.
import Image from 'next/image';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { gsap } from 'gsap';
import { flip, useFlip } from '@/engine/flip';
import { home } from '@/data/home';
import { useDemo } from '../useDemo';

const b = home.websites.booking;
const TAKEN = b.rows.map((r) => r.time).filter((t) => t !== '8:00');

export function Booking() {
  useFlip();
  const root = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState('8:30');
  const [booked, setBooked] = useState<string | null>(null);

  const move = (change: () => void) => {
    const el = root.current;
    const calm = !el || matchMedia('(prefers-reduced-motion: reduce)').matches;
    const Flip = calm ? undefined : flip();
    const state = el && Flip?.getState(el.querySelectorAll('[data-flip-id]'));
    flushSync(change);
    if (!state || !Flip) return;
    Flip.from(state, {
      targets: el.querySelectorAll('[data-flip-id]'), duration: 0.6, ease: 'power3.inOut', simple: true, scale: false,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, x: -90 }, { autoAlpha: 1, x: 0, duration: 0.75, delay: 0.15, ease: 'power4.out', clearProps: 'all' }),
    });
  };
  const book = () => move(() => setBooked(time));
  const mine = useDemo(root, book, { delay: 1300 });
  const rows = [...b.rows, ...(booked ? [{ time: booked, name: b.guest, how: b.by, mine: true }] : [])].sort((x, y) => x.time.localeCompare(y.time));

  return (
    <div className="hb" ref={root} role="group" aria-label={b.label}>
      <div className="hb__phone phone">
        <div className="phone__screen hb__site">
          <Image className="hb__bun" src="/images/growth/bun-butter.webp" alt="" width={900} height={900} sizes="(min-width: 640px) 22rem, 90vw" />
          <p className="hb__place">{b.place}</p>
          {booked ? (
            <div className="hb__done" role="status">
              <p><b>{b.done}</b> {b.doneLine(booked)}</p>
              <button type="button" onClick={() => { mine(); move(() => { setBooked(null); setTime('8:30'); }); }}>{b.again}</button>
            </div>
          ) : (
            <div className="hb__form">
              <p>{b.ask}</p>
              <div className="hb__times" role="group" aria-label={b.ask}>
                {b.times.map((t) => {
                  const full = TAKEN.includes(t);
                  return <button key={t} type="button" disabled={full} aria-pressed={t === time} onClick={() => { mine(); setTime(t); }}>{t}{full ? <small>{b.full}</small> : null}</button>;
                })}
              </div>
              <button type="button" className="hb__book" onClick={() => { mine(); book(); }}>{b.action(time)}</button>
            </div>
          )}
        </div>
      </div>
      <div className="hb__list">
        <h3>{b.list}</h3>
        <ol>
          {rows.map((r) => (
            <li key={r.name} data-flip-id={r.name} data-mine={'mine' in r || undefined}><b>{r.time}</b><span>{r.name}</span><em>{r.how}</em></li>
          ))}
        </ol>
        <p className="note">{b.note}</p>
      </div>
    </div>
  );
}
