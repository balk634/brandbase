'use client';
// Nine live sites. Each one is a panel in a colour taken from the site itself, with its desktop and phone
// screens, and the whole panel opens the real thing. The filter narrows the list; nothing is hidden before that.
import Image from 'next/image';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { work } from '@/data/site';
import { workPage } from '@/data/pages';
import { Arrow } from '../Button';

const kinds = [...new Set(work.map((w) => w.kind))];
const { index } = workPage;

export function WorkList() {
  const [kind, setKind] = useState('all');
  const root = useRef<HTMLUListElement>(null);
  const list = kind === 'all' ? work : work.filter((w) => w.kind === kind);

  const pick = (k: string) => {
    if (k === kind) return;
    flushSync(() => setKind(k));
    ScrollTrigger.refresh(); // the page has a new height
    if (!root.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(root.current.querySelectorAll('.wk__pics'), { yPercent: 24 }, { yPercent: 0, duration: 0.8, stagger: 0.05, ease: 'power4.out', clearProps: 'transform' });
  };

  return (
    <>
      <div className="wk__bar wrap">
        <div className="picks" role="group" aria-label={index.filter}>
          {['all', ...kinds].map((k) => (
            <button key={k} type="button" className="pick" aria-pressed={kind === k} onClick={() => pick(k)}>{k === 'all' ? index.all : k}</button>
          ))}
        </div>
        <p aria-live="polite">{index.showing(list.length)}</p>
      </div>
      <ul className="wk" id="sites" ref={root}>
        {list.map((w, i) => (
          <li key={w.name} data-site={w.name} data-tone="white">
            <a href={w.url} target="_blank" rel="noopener">
              <span className="wk__say">
                <span className="wk__name">{w.name}</span>
                <span className="wk__what">{w.sector}{w.city ? `, ${w.city}` : ''}</span>
                <span className="wk__built">{w.built.join(', ')}</span>
                <span className="wk__go">{index.visit}<Arrow dir="↗" /><span className="sr-only"> (opens in a new tab)</span></span>
              </span>
              <span className="wk__pics" aria-hidden="true">
                <span className="wk__desk"><Image src={w.image} alt="" width={1920} height={912} sizes="(min-width: 900px) 63vw, 92vw" loading={i ? 'lazy' : 'eager'} fetchPriority={i ? 'auto' : 'high'} /></span>
                {w.phone ? <span className="wk__phone phone"><span className="phone__screen"><Image data-scroll-site src={w.phone} alt="" width={520} height={3333} sizes="(min-width: 900px) 14vw, 21vw" /></span></span> : null}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
