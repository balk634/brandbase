'use client';
// Table 6, seen from above. Order a dish and three things happen at once: it lands on the table,
// the kitchen has it, and the bill has it. All four places are always there, so nothing below moves.
import Image from 'next/image';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { gsap } from 'gsap';
import { home } from '@/data/home';
import { foodbase, type Dish } from '@/data/foodbase';
import { useDemo } from '../useDemo';

const t = home.restaurants.table;
const dishes: Dish[] = foodbase.dishes;
const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export function Table() {
  const root = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState<string[]>(['noodles']);
  const toggle = (id: string) => {
    const adding = !on.includes(id);
    flushSync(() => setOn((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id])));
    const el = root.current;
    if (!el || !adding || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(el.querySelectorAll(`[data-line="${id}"]`), { x: -24, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.5, delay: 0.2, ease: 'power3.out', clearProps: 'all' });
  };
  const mine = useDemo(root, () => { if (!on.includes('gyoza')) toggle('gyoza'); });
  const bill = on.map((id) => dishes.find((d) => d.id === id)!);

  return (
    <div className="ht" ref={root} role="group" aria-label={t.label}>
      <p className="ht__hint">{t.hint}</p>
      <ul className="ht__plates">
        {dishes.map((d) => {
          const here = on.includes(d.id);
          return (
            <li key={d.id} data-plate={d.id} data-on={here || undefined}>
              <button type="button" aria-pressed={here} onClick={() => { mine(); toggle(d.id); }}>
                <span className="ht__dish">
                  <Image src={d.src} alt={d.alt} width={1100} height={1100} sizes="(min-width: 900px) 17vw, (min-width: 600px) 27vw, 45vw" />
                  <span className="ht__mark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d={here ? 'M5 12.5l4.6 4.6L19 7.4' : 'M12 5v14M5 12h14'} /></svg></span>
                </span>
                <span className="ht__name">{d.name}<b>{rupees(d.price)}</b></span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="ht__bill" aria-live="polite">
        <p className="ht__head"><b>{t.bill}</b><span>{t.kitchen}</span></p>
        <ul>
          {bill.map((d) => <li key={d.id} data-line={d.id}><span>{d.name}</span><b>{rupees(d.price)}</b></li>)}
        </ul>
        <p className="ht__total"><span>{t.total}</span><b>{rupees(bill.reduce((n, d) => n + d.price, 0))}</b></p>
      </div>
      <p className="note">{t.note}</p>
    </div>
  );
}
