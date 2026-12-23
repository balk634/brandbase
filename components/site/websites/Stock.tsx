'use client';
// Ten bars on one shelf, and the three places that sell them. Every sale takes a bar off the shelf for all three.
import Image from 'next/image';
import { useRef, useState } from 'react';
import { storePage } from '@/data/websites';
import { useDemo } from '../useDemo';

const { stock: s } = storePage;

export function Stock() {
  const root = useRef<HTMLDivElement>(null);
  const [left, setLeft] = useState(s.start);
  const [by, setBy] = useState<string | null>(null);
  const sell = (id: string) => { setLeft((n) => Math.max(0, n - 1)); setBy(id); };
  const mine = useDemo(root, () => sell('shop'), { delay: 1000 });

  return (
    <div className="st-stock" ref={root}>
      <div className="st-row" role="img" aria-label={s.label(left)}>
        {Array.from({ length: s.start }, (_, i) => (
          <span key={i} data-sold={i >= left || undefined}><Image src={s.bar.src} alt="" width={s.bar.width} height={s.bar.height} sizes="(min-width: 900px) 13vw, 23vw" /></span>
        ))}
      </div>
      <ul className="st-places">
        {s.places.map((p) => (
          <li key={p.id} data-by={by === p.id || undefined}>
            <h3>{p.name}</h3>
            <p className="st-places__n" key={left}>{s.left(left)}</p>
            {p.sell
              ? <button type="button" className="pick" disabled={!left} onClick={() => { mine(); sell(p.id); }}>{p.sell}</button>
              : <p className="st-places__self">{p.self}</p>}
          </li>
        ))}
      </ul>
      <div className="st-stock__fill">{left < s.start ? <button type="button" className="pick" onClick={() => { mine(); setLeft(s.start); setBy(null); }}>{s.again}</button> : null}</div>
    </div>
  );
}
