'use client';
// One order in three places: the waiter's phone, the kitchen screen and the bill, all reading the same list.
// Once in view it adds one dish and marks one ready by itself, once, so the link between the three is plain.
// With the scroll, the noodles go from the phone to the kitchen's line and on to the bill's (FoodbaseDriver).
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { foodbase, type DishId } from '@/data/foodbase';
import { rupees } from './money';
import { useDemo } from '../useDemo';

const { order, dishes } = foodbase;
const { waiter, kitchen, bill } = order;
const dish = (id: DishId) => dishes.find((d) => d.id === id)!;
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const trip = dish(order.start[0].id);
type Pay = (typeof bill.pay)[number];

export function Order() {
  const root = useRef<HTMLDivElement>(null);
  const waiterRef = useRef<HTMLElement>(null);
  const [rows, setRows] = useState(order.start);
  const [pay, setPay] = useState<Pay>('UPI');
  const [paid, setPaid] = useState(false);
  const [said, setSaid] = useState('');
  const total = rows.reduce((n, r) => n + r.qty * dish(r.id).price, 0);

  // The plate goes from the waiter's phone to the kitchen ticket.
  const send = (id: DishId) => {
    const el = root.current;
    const img = el?.querySelector<HTMLImageElement>(`[data-dish="${id}"] img`);
    const to = el?.querySelector<HTMLElement>('[data-ticket]');
    if (!el || !img || !to || calm()) return;
    const a = img.getBoundingClientRect(), b = to.getBoundingClientRect(), o = el.getBoundingClientRect();
    const ghost = img.cloneNode() as HTMLImageElement;
    ghost.className = 'order__fly';
    ghost.alt = '';
    Object.assign(ghost.style, { left: `${a.left - o.left}px`, top: `${a.top - o.top}px`, width: `${a.width}px`, height: `${a.height}px` });
    el.append(ghost);
    gsap.timeline({ onComplete: () => ghost.remove() })
      .to(ghost, { x: b.left + Math.min(b.width * 0.7, 280) - a.left, duration: 0.7, ease: 'power2.inOut' }, 0)
      .to(ghost, { y: b.top + b.height * 0.45 - a.top, duration: 0.7, ease: 'power2.in' }, 0)
      .to(ghost, { rotation: 160, scale: 0.5, duration: 0.7, ease: 'power1.inOut' }, 0)
      .to(ghost, { autoAlpha: 0, duration: 0.15 }, 0.58);
  };

  const add = (id: DishId, fly = true) => {
    if (fly) send(id);
    setRows((l) => (l.some((r) => r.id === id) ? l.map((r) => (r.id === id ? { ...r, qty: Math.min(9, r.qty + 1), ready: false } : r)) : [...l, { id, qty: 1, ready: false }]));
    setSaid(`${dish(id).name} sent to the kitchen and added to the bill`);
  };
  const less = (id: DishId) => {
    setRows((l) => l.map((r) => (r.id === id ? { ...r, qty: r.qty - 1 } : r)).filter((r) => r.qty > 0));
    setSaid(`One ${dish(id).name} taken off`);
  };
  const ready = (id: DishId) => {
    setRows((l) => l.map((r) => (r.id === id ? { ...r, ready: true } : r)));
    setSaid(`${dish(id).name} is ready to serve`);
  };
  const again = () => { setRows(order.start); setPaid(false); setSaid(''); };
  const byHand = (go: () => void) => { mine(); window.clearTimeout(second.current); go(); };

  // Watched on the waiter's phone, the first of the three: on a small screen they stack, and a dish added while someone
  // reads the bill would push the page under them.
  const auto = useRef({ add, ready });
  useEffect(() => { auto.current = { add, ready }; });
  const second = useRef(0);
  const mine = useDemo(waiterRef, () => {
    auto.current.add('chicken', false); // one plate in the air at a time
    second.current = window.setTimeout(() => auto.current.ready('gyoza'), 1800);
  }, { delay: 1500, share: 0.5 });
  useEffect(() => () => window.clearTimeout(second.current), []);

  return (
    <div className="order" ref={root} data-order>
      <section className="waiter" ref={waiterRef} aria-labelledby="waiter-title" data-panel>
        <h3 className="order__label" id="waiter-title">{waiter.title} <span>{waiter.hint}</span></h3>
        <div className="waiter__body">
          <p className="waiter__table">{waiter.table}</p>
          <ul>
            {dishes.map((d) => {
              const r = rows.find((x) => x.id === d.id);
              return (
                <li key={d.id} className="mdish" data-dish={d.id}>
                  <Image src={d.src} alt="" width={1100} height={1100} sizes="68px" />
                  <div>
                    <p className="mdish__name"><i className={d.veg ? 'veg' : 'veg veg--non'} role="img" aria-label={d.veg ? 'Vegetarian' : 'Non-vegetarian'} />{d.name}</p>
                    <p className="mdish__price">{r?.ready ? <b>{order.carry}</b> : rupees(d.price)}</p>
                  </div>
                  <div className="mdish__qty">
                    {r ? <button type="button" onClick={() => byHand(() => less(d.id))} disabled={paid} aria-label={`One less ${d.name}`}>−</button> : null}
                    {r ? <b>{r.qty}</b> : null}
                    <button type="button" className="mdish__add" onClick={() => byHand(() => add(d.id))} disabled={paid} aria-label={`Add ${d.name}`}>+</button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="kds" aria-labelledby="kds-title" data-panel>
        <h3 className="order__label" id="kds-title">{kitchen.title} <span>{kitchen.hint}</span></h3>
        <div className="kds__screen">
          <article className="tkt tkt--ours" data-ticket>
            <header><p className="tkt__who">{kitchen.table}</p><p>{kitchen.kind}</p></header>
            <p className="tkt__note">{kitchen.note}</p>
            <ul>
              {rows.map((r) => (
                <li key={r.id} data-line={r.id} data-ready={r.ready ? '' : undefined}>
                  <span className="tkt__item"><b key={r.qty}>{r.qty}</b> × {dish(r.id).name}</span>
                  {r.ready ? <span className="tkt__done">{kitchen.done}</span> : <button type="button" onClick={() => byHand(() => ready(r.id))} disabled={paid}>{kitchen.ready}<span className="sr-only">, {dish(r.id).name}</span></button>}
                </li>
              ))}
              {rows.length === 0 ? <li className="tkt__empty">{kitchen.empty}</li> : null}
            </ul>
          </article>
          {kitchen.others.map((o) => (
            <article className="tkt" key={o.who}>
              <header><p className="tkt__who">{o.who}</p><p>{o.kind}</p></header>
              <p className="tkt__note">{o.note}</p>
              <ul>{o.items.map((x) => <li key={x}><span className="tkt__item">{x}</span></li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="tab" aria-labelledby="tab-title" data-panel>
        <h3 className="order__label" id="tab-title">{bill.title}</h3>
        <div className="tab__paper" data-tab>
          <p className="tab__table">{bill.table}</p>
          <ul className="tab__rows">
            {rows.map((r) => <li key={r.id} data-line={r.id}><span>{r.qty} × {dish(r.id).name}</span> <span>{rupees(r.qty * dish(r.id).price)}</span></li>)}
            {rows.length === 0 ? <li>{bill.empty}</li> : null}
          </ul>
          <p className="tab__total"><span>{bill.total}</span> <b>{rupees(total)}</b></p>
          {paid ? (
            <div className="tab__paid"><p><b>{bill.paid} {pay}.</b> {bill.free}</p><button type="button" className="tab__go" onClick={() => byHand(again)}>{bill.again}</button></div>
          ) : (
            <div className="tab__pay">
              <fieldset>
                <legend className="sr-only">Payment</legend>
                {bill.pay.map((x) => <label key={x}><input className="sr-only" type="radio" name="tab-pay" checked={pay === x} onChange={() => byHand(() => setPay(x))} /><span>{x}</span></label>)}
              </fieldset>
              <button type="button" className="tab__go" disabled={!rows.length} onClick={() => byHand(() => { setPaid(true); setSaid(`${rupees(total)} paid by ${pay}. ${bill.free}`); })}>{bill.settle} {rupees(total)}</button>
            </div>
          )}
        </div>
        <p className="tab__note">{bill.note}</p>
      </section>
      <span className="order__trip" data-trip={trip.id} aria-hidden="true"><Image src={trip.src} alt="" width={1100} height={1100} sizes="150px" /></span>
      <p className="sr-only" role="status">{said}</p>
    </div>
  );
}
