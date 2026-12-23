'use client';
// Rented software adds a fee for every person. Ours has one. Change the number and watch only one side grow.
import { useRef, useState } from 'react';
import { home } from '@/data/home';
import { useDemo } from '../useDemo';

const { logins } = home;
const MOST = 12;

export function Logins() {
  const root = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(3);
  const mine = useDemo(root, () => {
    // Ten people are hired, one after another
    let i = 3;
    const tick = window.setInterval(() => { i += 1; setN(i); if (i >= 10) clearInterval(tick); }, 170);
    const stop = () => clearInterval(tick);
    root.current?.addEventListener('pointerdown', stop, { once: true });
    root.current?.addEventListener('keydown', stop, { once: true });
  }, { delay: 700, share: 0.7 });
  const step = (by: number) => { mine(); setN((x) => Math.min(MOST, Math.max(1, x + by))); };

  return (
    <div className="hl" ref={root}>
      <div className="hl__set">
        <p id="hl-people">{logins.people}</p>
        <div role="group" aria-labelledby="hl-people">
          <button type="button" onClick={() => step(-1)} disabled={n === 1} aria-label={logins.fewer}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h14" /></svg></button>
          <output aria-live="polite">{n}</output>
          <button type="button" onClick={() => step(1)} disabled={n === MOST} aria-label={logins.more}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h14M10 3v14" /></svg></button>
        </div>
      </div>
      <div className="hl__row hl__row--rented">
        <p><b>{logins.rented}</b><span>{logins.rentedLine(n)}</span></p>
        <div className="hl__fees" aria-hidden="true">{Array.from({ length: MOST }, (_, i) => <i key={i} data-on={i < n || undefined} />)}</div>
      </div>
      <div className="hl__row hl__row--ours">
        <p><b>{logins.ours}</b><span>{logins.oursLine}</span></p>
        <div className="hl__fees" aria-hidden="true"><i data-on="" /></div>
      </div>
    </div>
  );
}
