'use client';
// Six things one small bakery already has, in six different styles. Scroll, and each joins the brand as you reach it.
// Both versions are in the page; the first is wiped off the second (all of it CSS).
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { brandPage } from '@/data/brand';
import { BakeryPost } from '../growth/Posts';

const { kit } = brandPage;
const Mark = () => <span className="bk__mark">Subah<br />Bakery</span>;
const Pav = ({ n, w, sizes, first }: { n: string; w: number; sizes: string; first?: boolean }) => <Image src={`/images/growth/${n}.webp`} alt="" width={w} height={w} sizes={sizes} loading={first ? 'eager' : 'lazy'} fetchPriority={first ? 'high' : 'auto'} />;

const PIECES: { id: keyof typeof kit.names; was: React.ReactNode; now: React.ReactNode }[] = [
  {
    id: 'sign',
    was: <><b>SUBAH BAKERY</b><i>Cakes ★ Bread ★ Biscuits ★ Cold Drinks</i></>,
    now: <><Mark /><Pav n="buns-tray" w={1200} sizes="(min-width: 900px) 33vw, 54vw" first /></>,
  },
  {
    id: 'card',
    was: <><b>Subah Bakery</b><i>All types of cakes undertaken</i><small>Prop. &amp; Partner. Orders taken on phone.</small></>,
    now: <><Mark /><span className="bk__small">Open from 6 am<br />Bread, cake and chai</span></>,
  },
  {
    id: 'menu',
    was: <><b><u>MENU CARD</u></b><ul>{kit.menu.map(([n, p]) => <li key={n}><span>{n.toUpperCase()}</span><span>Rs.{p}/-</span></li>)}</ul></>,
    now: <><span className="bk__menu">Today</span><ul>{kit.menu.map(([n, p]) => <li key={n}><span>{n}</span><span>₹{p}</span></li>)}</ul></>,
  },
  {
    id: 'post',
    was: <><i>Good Morning</i><b>FRESH CAKES AVAILABLE!!</b><small>dm for price</small></>,
    now: <BakeryPost sizes="(min-width: 900px) 30vw, 52vw" />,
  },
  {
    id: 'bag',
    was: <><b>THANK YOU</b><i>Visit Again</i></>,
    now: <Mark />,
  },
  {
    id: 'wa',
    was: <><span className="bk__top"><span className="bk__dp" /><b>bakery new no.</b></span><span className="bk__msg">Hi are you open?</span><span className="bk__msg bk__msg--us">yes</span></>,
    now: <><span className="bk__top"><span className="bk__dp">Subah</span><b>Subah Bakery</b></span><span className="bk__msg">Hi, are you open?</span><span className="bk__msg bk__msg--us">Good morning! Yes, and the second tray is just out.</span></>,
  },
];

export function Kit() {
  const set = useRef<HTMLUListElement>(null);
  const touched = useRef(false); // once a button is pressed, nothing changes by itself
  const [on, setOn] = useState(() => PIECES.map(() => false));
  const after = on.some(Boolean);
  const pick = (v: boolean) => { touched.current = true; setOn(PIECES.map(() => v)); };

  // Every piece is seen as it was, then changes. None of it happens off the screen.
  useEffect(() => {
    const list = set.current;
    if (!list || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const pieces = [...list.children];
    const timers: number[] = [];
    const began = performance.now();
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
      const i = pieces.indexOf(e.target);
      clearTimeout(timers[i]);
      if (!e.isIntersecting || touched.current) return;
      const wait = Math.max(350, 1500 - (performance.now() - began)); // the first ones, once the headline has been read
      timers[i] = window.setTimeout(() => {
        seen.unobserve(e.target);
        if (!touched.current) setOn((was) => was.map((x, k) => x || k === i));
      }, wait);
    }), { threshold: 0.6 });
    pieces.forEach((p) => seen.observe(p));
    return () => { timers.forEach((t) => clearTimeout(t)); seen.disconnect(); };
  }, []);

  return (
    <div className="bk wrap">
      <div className="bk__bar">
        <div className="picks" role="group" aria-label={kit.label}>
          <button type="button" className="pick" aria-pressed={!after} onClick={() => pick(false)}>{kit.before}</button>
          <button type="button" className="pick" aria-pressed={after} onClick={() => pick(true)}>{kit.after}</button>
        </div>
        <p>{kit.note}</p>
      </div>
      <ul className="bk__set" ref={set}>
        {PIECES.map((p, i) => (
          <li key={p.id} className={`bk__one bk__one--${p.id}`} data-on={on[i] || undefined} style={{ '--i': i } as React.CSSProperties}>
            <div className="bk__thing" aria-hidden="true"><div className="bk__was">{p.was}</div><div className="bk__now">{p.now}</div></div>
            <p>{kit.names[p.id]}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
