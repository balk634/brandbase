'use client';
// A four-bar soap shop. Press a bar and it drops into the box; pay and the box closes with its label on.
import Image from 'next/image';
import { gsap } from 'gsap';
import { useEffect, useRef, useState } from 'react';
import { storePage } from '@/data/websites';
import { useDemo } from '../useDemo';

const { hero: h } = storePage;
type Id = (typeof h.soaps)[number]['id'];

export function Shop() {
  const root = useRef<HTMLDivElement>(null);
  const [inBox, setInBox] = useState<Id[]>(['haldi']); // one is in already, so nobody opens the page on an empty box
  const [paid, setPaid] = useState(false);
  const [sold, setSold] = useState<Id[]>([]); // one of each leaves the stock when it is paid for
  const timers = useRef<number[]>([]);
  useEffect(() => { const t = timers.current; return () => t.forEach(clearTimeout); }, []);

  const add = (id: Id) => {
    const el = root.current;
    const from = el?.querySelector(`[data-shelf="${id}"] img`)?.getBoundingClientRect();
    const slot = el?.querySelector<HTMLElement>(`[data-slot="${id}"]`);
    setInBox((b) => (b.includes(id) ? b : [...b, id]));
    if (!from || !slot || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.killTweensOf(slot);
    gsap.set(slot, { clearProps: 'transform' });
    const to = slot.getBoundingClientRect();
    const x = from.left + from.width / 2 - to.left - to.width / 2;
    const y = from.top + from.height / 2 - to.top - to.height / 2;
    gsap.timeline()
      .fromTo(slot, { x, y, scale: from.width / to.width, rotation: 0 }, { x: x * 0.45, y: Math.min(y, 0) - 90, scale: 1.25, rotation: -14, duration: 0.42, ease: 'power2.out' })
      .to(slot, { x: 0, y: 0, scale: 1, rotation: 0, duration: 0.34, ease: 'power2.in', clearProps: 'transform' })
      .fromTo('.st-box__open', { y: 0 }, { y: 7, duration: 0.09, repeat: 1, yoyo: true, ease: 'power1.out' }, '-=0.02');
  };
  const toggle = (id: Id) => { if (inBox.includes(id)) setInBox((b) => b.filter((x) => x !== id)); else add(id); };
  const mine = useDemo(root, () => {
    timers.current.push(window.setTimeout(() => add('rose'), 0));
  }, { delay: 1100, share: 0.4 });
  const press = (run: () => void) => { mine(); timers.current.forEach(clearTimeout); timers.current = []; run(); };

  const total = h.soaps.filter((s) => inBox.includes(s.id)).reduce((t, s) => t + s.price, 0);
  const names = h.soaps.filter((s) => inBox.includes(s.id)).map((s) => s.name).join(', ');

  return (
    <div className="st-shop" ref={root} role="group" aria-label={h.label}>
      <div className="st-box" data-paid={paid || undefined} aria-hidden="true">
        <div className="st-box__open">
          <Image src={h.box.open.src} alt="" width={h.box.open.width} height={h.box.open.height} sizes="(min-width: 900px) 36vw, (min-width: 600px) 50vw, 90vw" priority />
          {h.soaps.map((s) => (
            <span key={s.id} className="st-box__slot" data-slot={s.id} data-in={inBox.includes(s.id) || undefined}><Image src={s.picture.src} alt="" width={s.picture.width} height={s.picture.height} sizes="(min-width: 900px) 14vw, (min-width: 600px) 20vw, 36vw" /></span>
          ))}
        </div>
        <Image className="st-box__closed" src={h.box.closed.src} alt="" width={h.box.closed.width} height={h.box.closed.height} sizes="(min-width: 900px) 36vw, (min-width: 600px) 50vw, 90vw" fetchPriority="low" />
      </div>
      <p className="st-shelf__ask">{h.shelf}</p>
      <ul className="st-shelf">
        {h.soaps.map((s) => (
          <li key={s.id}>
            <button type="button" data-shelf={s.id} aria-pressed={inBox.includes(s.id)} disabled={paid} onClick={() => press(() => toggle(s.id))}>
              <Image src={s.picture.src} alt="" width={s.picture.width} height={s.picture.height} sizes="(min-width: 900px) 14vw, (min-width: 600px) 20vw, 36vw" loading="eager" />
              <b>{s.name}</b><span>₹{s.price}</span><small>{h.left(s.stock - sold.filter((x) => x === s.id).length)}</small>
            </button>
          </li>
        ))}
      </ul>
      <div className="st-bill" role="status">
        {paid ? (
          <>
            <p><b>{h.done.title}</b>{h.done.line}</p>
            <button type="button" className="st-pay st-pay--quiet" onClick={() => press(() => { setPaid(false); setInBox([]); })}>{h.done.again}</button>
          </>
        ) : (
          <>
            <p><b>{names || h.bill.empty}</b>{h.bill.ship} {h.bill.free.toLowerCase()}</p>
            <button type="button" className="st-pay" disabled={!total} onClick={() => press(() => { setSold((x) => [...x, ...inBox]); setPaid(true); })}>{total ? h.bill.pay(total) : h.bill.off}</button>
          </>
        )}
      </div>
    </div>
  );
}
