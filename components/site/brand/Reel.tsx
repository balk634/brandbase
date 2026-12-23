'use client';
// A phone clip on the cutting table. Every piece is as long as its seconds. Cut it, and the bad ones fall away.
import Image from 'next/image';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { gsap } from 'gsap';
import { flip, useFlip } from '@/engine/flip';
import { brandPage } from '@/data/brand';
import { BtnBody, btnClass } from '../Button';
import { useDemo } from '../useDemo';

const { reel } = brandPage;

export function Reel() {
  useFlip();
  const root = useRef<HTMLDivElement>(null);
  const [cut, setCut] = useState(false);
  const toggle = () => {
    const el = root.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) { setCut(!cut); return; }
    const kept = el.querySelectorAll('[data-keep]');
    const close = () => {
      const Flip = flip();
      const state = Flip?.getState(kept);
      flushSync(() => setCut(!cut));
      if (state) Flip?.from(state, { duration: 0.7, ease: 'power4.inOut', simple: true, scale: false });
      gsap.fromTo(el.querySelectorAll('.rl__cap, .rl__done'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.08, delay: 0.45, ease: 'power3.out', clearProps: 'all' });
    };
    if (cut) { close(); return; }
    const bad = el.querySelectorAll('li:not([data-keep])'); // never clear 'all' on these: their length, --s, is inline too
    gsap.to(bad, { y: 70, rotation: (i) => (i % 2 ? 7 : -7), autoAlpha: 0, duration: 0.4, stagger: 0.07, ease: 'power3.in', onComplete: () => { close(); gsap.set(bad, { clearProps: 'transform,opacity,visibility' }); } });
  };
  const mine = useDemo(root, () => { if (!cut) toggle(); }, { delay: 1400, share: 0.6 });

  return (
    <div className="rl" ref={root} data-cut={cut || undefined} role="group" aria-label={reel.label}>
      <p className="rl__state" aria-live="polite">{cut ? reel.cut : reel.raw}</p>
      <div className="rl__strip">
        <ol>
          {reel.clips.map((c) => (
            <li key={c.what} data-keep={c.keep ? '' : undefined} data-clip={c.src} data-flip-id={c.what} style={{ '--s': c.s } as React.CSSProperties}>
              <Image src={`/images/growth/${c.src}.webp`} alt="" width={c.w ?? 1000} height={c.h ?? 1000} sizes={`(min-width: 768px) 28vw, ${c.keep ? 26 : 50}vw`} />
              <span className="rl__what">{c.what}</span>
              {c.keep ? <span className="rl__cap">{c.keep}</span> : null}
            </li>
          ))}
        </ol>
        <p className="rl__done" aria-hidden={!cut}>{reel.done}</p>
      </div>
      <button type="button" className={btnClass({})} onClick={() => { mine(); toggle(); }}><BtnBody>{cut ? reel.again : reel.action}</BtnBody></button>
    </div>
  );
}
