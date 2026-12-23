'use client';
// "What do you run?" Pick a business and its system fills in: five things it would look after, each with a sample entry.
import Image from 'next/image';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { gsap } from 'gsap';
import { home } from '@/data/home';
import { pictures } from '@/data/subjects';
import { useDemo } from '../useDemo';

const { office } = home;

export function Kinds() {
  const root = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState<string>(office.kinds[0].id);
  const pick = (id: string) => {
    if (id === on) return;
    flushSync(() => setOn(id));
    const el = root.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const now = el.querySelector(`[data-kind="${id}"]`)!;
    gsap.fromTo(now.querySelectorAll('li > *'), { yPercent: 105 }, { yPercent: 0, duration: 0.7, stagger: 0.035, ease: 'power4.out', clearProps: 'all' });
    gsap.fromTo(now.querySelector('.hk__pic'), { x: 160, rotation: 16, autoAlpha: 0 }, { x: 0, rotation: 0, autoAlpha: 1, duration: 0.9, ease: 'power4.out', clearProps: 'all' });
  };
  const mine = useDemo(root, () => pick('gym'), { delay: 2600, share: 0.5 });

  return (
    <div className="hk" ref={root}>
      <div className="picks" role="group" aria-label={office.title}>
        {office.kinds.map((k) => (
          <button key={k.id} type="button" className="pick" aria-pressed={on === k.id} onClick={() => { mine(); pick(k.id); }}>{k.name}</button>
        ))}
      </div>
      <div className="hk__stage">
        {office.kinds.map((k) => {
          const p = pictures[k.picture];
          return (
            <div key={k.id} data-kind={k.id} className="hk__one" data-on={on === k.id || undefined} aria-hidden={on !== k.id}>
              <span className={`hk__pic hk__pic--${k.picture}`} aria-hidden="true"><Image src={p.src} alt="" width={p.width} height={p.height} sizes="(min-width: 900px) 40vw, (min-width: 600px) 46vw, 70vw" /></span>
              <ul>
                {k.holds.map(([what, sample]) => <li key={what}><span>{what}</span><b>{sample}</b></li>)}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
