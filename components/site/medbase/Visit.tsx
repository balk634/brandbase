'use client';
// Two sections that share one visit: what the doctor marks in the record is what the bill charges for.
// The record changes with the kind of clinic. It opens on General, because most visits are.
import Image from 'next/image';
import { useEffect, useId, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { medbase, type Kind } from '@/data/medbase';
import type { Treatment } from './Teeth';
import { rupees } from './Queue';
import { Dental, General, Plan, treatment, type Marks } from './Records';
import { Status } from './Status';
import { shareVisit } from './visitStore';

const { consult, desk } = medbase;
const { records } = consult;
type Way = (typeof desk.ways)[number];
type Item = { id: string; name: string; note?: string; price: number };

const services = (kind: Kind): Item[] =>
  kind === 'general' ? records.general.services
  : kind === 'skin' || kind === 'hair' ? records[kind].phases.flatMap((p) => p.sessions)
  : [];

export function Visit() {
  const id = useId();
  const [kind, setKind] = useState<Kind>('general');
  const [picked, setPicked] = useState<Record<Exclude<Kind, 'dental'>, string[]>>({ general: records.general.start, skin: records.skin.start, hair: records.hair.start });
  const [marks, setMarks] = useState<Marks>({ 36: 'root' });
  const [switched, setSwitched] = useState(false);
  const [way, setWay] = useState<Way>('UPI');
  const [paid, setPaid] = useState(false);

  const record = records[kind];
  const done: Item[] = kind === 'dental'
    ? Object.entries(marks).map(([n, t]) => ({ id: n, name: treatment(t).name, note: `tooth ${n}`, price: treatment(t).price }))
    : services(kind).filter((s) => picked[kind].includes(s.id));
  const total = desk.consultation.price + record.rx.price + done.reduce((s, d) => s + d.price, 0);

  useEffect(() => { shareVisit(kind, total); }, [kind, total]);
  // The four records differ in height, so everything below them moves.
  useEffect(() => { if (switched) ScrollTrigger.refresh(); }, [kind, switched]);

  const choose = (k: Kind) => { setKind(k); setSwitched(true); setPaid(false); };
  const toggle = (item: string) => {
    if (kind === 'dental') return;
    setPicked({ ...picked, [kind]: picked[kind].includes(item) ? picked[kind].filter((x) => x !== item) : [...picked[kind], item] });
    setPaid(false);
  };
  const tap = (n: number, t: Treatment) => {
    const next = { ...marks };
    if (next[n] === t) delete next[n];
    else next[n] = t;
    setMarks(next);
    setPaid(false);
  };
  const clear = () => {
    if (kind === 'dental') setMarks({});
    else setPicked({ ...picked, [kind]: [] });
    setPaid(false);
  };

  return (
    <>
      <section className="mb-doc" id="consult" data-tone="mb-doctor" aria-labelledby="consult-title">
        <div className="wrap">
          <div className="mb-head grid">
            <div className="mb-head__main">
              <Status stage="doctor" name={medbase.follow} status={consult.status} />
              <h2 className="mb-title h-xl" id="consult-title" data-split="lines">{consult.title}</h2>
            </div>
            <p className="mb-intro" data-reveal="up">{consult.intro}</p>
          </div>

          <fieldset className="kindpick">
            <legend>{consult.pick}</legend>
            {consult.kinds.map((k) => (
              <label key={k.id}>
                <input type="radio" name={`${id}-kind`} value={k.id} checked={kind === k.id} onChange={() => choose(k.id)} />
                <span>{k.name}</span>
              </label>
            ))}
          </fieldset>

          <div className="visitrec" key={kind} data-record data-switched={switched || undefined}>
            <p className="visitrec__hint">{record.hint}</p>
            {kind === 'general' ? <General done={picked.general} toggle={toggle} />
              : kind === 'dental' ? <Dental marks={marks} onTap={tap} />
              : <Plan title={records[kind].plan} phases={records[kind].phases} done={picked[kind]} toggle={toggle} />}
          </div>

          <div className="notes grid">
            <div className="notes__card" data-reveal="up">
              <h3>{consult.marked}</h3>
              {done.length ? (
                <ul className="notes__list" aria-live="polite">
                  {done.map((d) => <li key={d.id}><span>{d.name}</span><span>{d.note ?? rupees(d.price)}</span></li>)}
                </ul>
              ) : <p className="notes__none">{consult.none}</p>}
              {done.length ? <button type="button" className="notes__clear" onClick={clear}>{consult.clear}</button> : null}
            </div>
            <div className="notes__card" data-reveal="up" data-delay="0.06">
              <h3>{consult.rxTitle}</h3>
              <p className="notes__med">{record.rx.name}</p>
              <ul className="notes__times" aria-label="When to take it">
                {consult.times.map((t) => {
                  const on = record.rx.when.includes(t);
                  return <li key={t} data-on={on || undefined} aria-hidden={!on}>{t}</li>;
                })}
              </ul>
              <p>{record.rx.note}</p>
            </div>
            <div className="notes__card" data-reveal="up" data-delay="0.12">
              <h3>{consult.pastTitle}</h3>
              <ul className="notes__list">
                {record.past.map((r) => <li key={r.date}><span>{r.what}</span><span>{r.date}</span></li>)}
              </ul>
              <p className="notes__facts">{consult.facts}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-pay" id="billing" data-tone="mb-checkout" aria-labelledby="billing-title">
        <div className="wrap">
          <div className="mb-head grid">
            <div className="mb-head__main">
              <Status stage="checkout" name={medbase.follow} status={desk.status} />
              <h2 className="mb-title h-xl" id="billing-title" data-split="lines">{desk.title}</h2>
            </div>
            <p className="mb-intro" data-reveal="up">{desk.intro}</p>
          </div>

          <div className="desk grid">
            <div className="bill" data-bill>
              <div className="bill__head"><p>{desk.clinic}</p><p>{medbase.follow}</p></div>
              <ul className="bill__rows" aria-live="polite">
                <li><span>{desk.consultation.name}</span><span>{rupees(desk.consultation.price)}</span></li>
                {done.map((d) => <li key={`${kind}-${d.id}`} className="bill__new"><span>{d.note ? `${d.name}, ${d.note}` : d.name}</span><span>{rupees(d.price)}</span></li>)}
                <li><span>{record.rx.bill}</span><span>{rupees(record.rx.price)}</span></li>
              </ul>
              <p className="bill__total"><span>{desk.total}</span><b>{rupees(total)}</b></p>
              {paid ? (
                <div className="bill__paid" role="status">
                  <p className="bill__stamp">{desk.paid}</p>
                  <p>{desk.paidNote[way]}.<br />{desk.receipt}.</p>
                  <button type="button" onClick={() => setPaid(false)}>{desk.undo}</button>
                </div>
              ) : (
                <div className="bill__pay">
                  <fieldset className="bill__ways">
                    <legend>{desk.how}</legend>
                    {desk.ways.map((w) => (
                      <label key={w}>
                        <input type="radio" name={`${id}-way`} value={w} checked={way === w} onChange={() => setWay(w)} />
                        <span>{w}</span>
                      </label>
                    ))}
                  </fieldset>
                  <button type="button" className="bill__go" onClick={() => setPaid(true)}>{desk.collect} {rupees(total)}</button>
                </div>
              )}
              <p className="bill__sample">{desk.sample}</p>
            </div>

            <div className="stock">
              <div className="stock__pic" data-strip>
                <Image src="/images/medbase/strip.webp" alt={desk.stock.alt} width={1200} height={1000} sizes="(min-width: 1024px) 53vw, 100vw" />
                <p className="stock__tag"><b>{desk.stock.item}</b><span>{desk.stock.left}</span><span>{desk.stock.batch}</span></p>
              </div>
              <h3 className="stock__title" data-split="lines">{desk.stock.title}</h3>
              <p className="stock__text" data-reveal="up">{desk.stock.text}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
