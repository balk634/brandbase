'use client';
// A short checkout on a phone. The PIN code fills in the state, and the total never changes at the end.
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { PIN_EXCEPTIONS, PIN_STATES, storePage } from '@/data/websites';
import { useDemo } from '../useDemo';

const c = storePage.checkout.phone;
const soap = storePage.hero.soaps[0].picture;

function stateOf(pin: string) {
  if (pin.length < 6) return null;
  const two = Number(pin.slice(0, 2));
  return PIN_EXCEPTIONS[pin.slice(0, 3)] ?? PIN_STATES.find(([a, b]) => two >= a && two <= b)?.[2] ?? '';
}

export function Checkout() {
  const root = useRef<HTMLDivElement>(null);
  const [pin, setPin] = useState(c.start);
  const [paid, setPaid] = useState(false);
  const typing = useRef(0);
  useEffect(() => () => clearInterval(typing.current), []);
  const mine = useDemo(root, () => {
    let i = 0;
    setPin('');
    typing.current = window.setInterval(() => { i += 1; setPin(c.start.slice(0, i)); if (i >= c.start.length) clearInterval(typing.current); }, 190);
  }, { delay: 1000, share: 0.5 });
  const touch = () => { mine(); clearInterval(typing.current); };
  const state = stateOf(pin);

  return (
    <div className="phone st-phone" ref={root}>
      <div className="phone__screen st-co">
        <p className="st-co__shop">{c.shop}</p>
        <div className="st-co__item"><Image src={soap.src} alt="" width={soap.width} height={soap.height} sizes="84px" /><p>{c.item}</p><b>{c.price}</b></div>
        {paid ? (
          <div className="st-co__paid" role="status">
            <Image src={storePage.hero.box.closed.src} alt="" width={1400} height={1180} sizes="16rem" />
            <p><b>{c.paid}</b>{c.paidLine}</p>
            <button type="button" className="st-pay st-pay--quiet" onClick={() => { touch(); setPaid(false); }}>{c.again}</button>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); touch(); if (state) setPaid(true); }}>
            <div className="st-co__field"><span>{c.number}</span><p>{c.sample}</p></div>
            <label className="st-co__field"><span>{c.pin} <em>{c.hint}</em></span><input type="text" inputMode="numeric" autoComplete="off" maxLength={6} value={pin} onChange={(e) => { touch(); setPin(e.target.value.replace(/\D/g, '')); }} /></label>
            <p className="st-co__to" data-ok={state ? true : undefined} role="status">{state === null ? c.wait : state ? c.to(state) : c.odd}</p>
            <p className="st-co__total"><span>{c.total}</span><b>{c.price}</b></p>
            <button type="submit" className="st-pay" disabled={!state}>{c.pay}</button>
          </form>
        )}
      </div>
    </div>
  );
}
