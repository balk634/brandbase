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
  const leaving = useRef<gsap.core.Timeline>(undefined);
  const pick = (id: string) => {
    if (id === on) return;
    const el = root.current;
    leaving.current?.progress(1); // a quick second press starts clean
    const was = el?.querySelector<HTMLElement>(`[data-kind="${on}"]`);
    flushSync(() => setOn(id));
    if (!el || !was || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // The old one makes room: its lines go up and its object goes out on the left while the new one comes in from the right
    const pic = was.querySelector('.hk__pic'), lines = was.querySelectorAll('li > *'), list = was.querySelector('ul');
    leaving.current = gsap.timeline({ onComplete: () => { gsap.set([was, pic, list, ...lines], { clearProps: 'all' }); } })
      .set(was, { visibility: 'visible' })
      .to(pic, { x: -130, rotation: -12, opacity: 0, duration: 0.45, ease: 'power2.in' }, 0)
      .to(lines, { yPercent: -70, opacity: 0, duration: 0.34, stagger: 0.018, ease: 'power2.in' }, 0)
      .to(list, { opacity: 0, duration: 0.2, ease: 'none' }, 0.34);
    const now = el.querySelector(`[data-kind="${id}"]`)!;
    gsap.fromTo(now.querySelectorAll('li > *'), { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.035, delay: 0.32, ease: 'power3.out', clearProps: 'all' });
    gsap.fromTo(now.querySelector('.hk__pic'), { x: 150, rotation: 14, autoAlpha: 0 }, { x: 0, rotation: 0, autoAlpha: 1, duration: 0.85, delay: 0.26, ease: 'power3.out', clearProps: 'all' });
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
