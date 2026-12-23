'use client';
// Six things one small bakery already has, in six different styles. One press and they are one brand.
// Both versions are in the page; the first is wiped off the second, piece by piece (all of it CSS).
import Image from 'next/image';
import { useRef, useState } from 'react';
import { brandPage } from '@/data/brand';
import { BakeryPost } from '../growth/Posts';
import { useDemo } from '../useDemo';

const { kit } = brandPage;
const Mark = () => <span className="bk__mark">Subah<br />Bakery</span>;
const Pav = ({ n, w, sizes, first }: { n: string; w: number; sizes: string; first?: boolean }) => <Image src={`/images/growth/${n}.webp`} alt="" width={w} height={w} sizes={sizes} loading={first ? 'eager' : 'lazy'} fetchPriority={first ? 'high' : 'auto'} />;

const PIECES: { id: keyof typeof kit.names; was: React.ReactNode; now: React.ReactNode }[] = [
  {
    id: 'sign',
    was: <><b>SUBAH BAKERY</b><i>Cakes ★ Bread ★ Biscuits ★ Cold Drinks</i></>,
    now: <><Mark /><Pav n="pav-tray" w={1200} sizes="(min-width: 900px) 33vw, 54vw" first /></>,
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
  const root = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const mine = useDemo(root, () => setOn(true), { delay: 1500, share: 0.3 });
  const pick = (v: boolean) => { mine(); setOn(v); };
  return (
    <div className="bk wrap" ref={root} data-on={on || undefined}>
      <div className="bk__bar">
        <div className="picks" role="group" aria-label={kit.label}>
          <button type="button" className="pick" aria-pressed={!on} onClick={() => pick(false)}>{kit.before}</button>
          <button type="button" className="pick" aria-pressed={on} onClick={() => pick(true)}>{kit.after}</button>
        </div>
        <p>{kit.note}</p>
      </div>
      <ul className="bk__set">
        {PIECES.map((p, i) => (
          <li key={p.id} className={`bk__one bk__one--${p.id}`} style={{ '--i': i } as React.CSSProperties}>
            <div className="bk__thing" aria-hidden="true"><div className="bk__was">{p.was}</div><div className="bk__now">{p.now}</div></div>
            <p>{kit.names[p.id]}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
