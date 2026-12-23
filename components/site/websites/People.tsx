'use client';
// One guesthouse site, and the three people who use it. What the staff type shows on the site at once, and a booking
// made on the site turns up for the guest who signs in.
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { customPage } from '@/data/websites';
import { useDemo } from '../useDemo';

const { people: p } = customPage;
const s = p.site;
const rupees = (n: number) => n.toLocaleString('en-IN');
const list = (x: string[]) => (x.length < 2 ? x.join('') : `${x.slice(0, -1).join(', ')} and ${x[x.length - 1]}`);

export function People() {
  const root = useRef<HTMLDivElement>(null);
  const [headline, setHeadline] = useState(s.headline);
  const [price, setPrice] = useState(String(s.price));
  const [nights, setNights] = useState<number[]>(s.start);
  const [booked, setBooked] = useState(false);
  const typing = useRef(0);
  useEffect(() => () => clearInterval(typing.current), []);

  // The staff member types a new headline, once, by themself
  const mine = useDemo(root, () => {
    let i = 0;
    typing.current = window.setInterval(() => {
      i += 1;
      setHeadline(p.edit.typed.slice(0, i));
      if (i >= p.edit.typed.length) clearInterval(typing.current);
    }, 55);
  }, { delay: 1100, share: 0.35 });
  const touch = () => {
    mine();
    clearInterval(typing.current);
  };

  const rate = Number(price) || 0;
  const chosen = [...nights].sort((a, b) => a - b).map((i) => s.days[i]);
  const toggle = (i: number) => { touch(); setBooked(false); setNights((n) => (n.includes(i) ? n.filter((x) => x !== i) : [...n, i])); };

  return (
    <div className="cw-three" ref={root}>
      <div className="cw-who cw-who--guest"><h3>{p.guest.name}</h3><p>{p.guest.line}</p></div>
      <div className="nr" role="group" aria-label={`The website of ${s.name}, a sample guesthouse`}>
        <p className="nr__bar">{p.address}</p>
        <div className="nr__top">
          <Image src={s.photo.src} alt={s.photo.alt} width={s.photo.width} height={s.photo.height} sizes="(min-width: 1024px) 64vw, 94vw" />
          <p className="nr__name">{s.name}<span>{s.place}</span></p>
          <p className="nr__headline">{headline || ' '}</p>
        </div>
        <div className="nr__book">
          <div className="nr__nights" role="group" aria-label={s.nights}>
            <p>{s.nights}</p>
            <div>
              {s.days.map((d, i) => {
                const full = s.full.includes(i);
                return (
                  <button key={d} type="button" disabled={full} aria-pressed={full ? undefined : nights.includes(i)} onClick={() => toggle(i)}>
                    <span>{d.split(' ').map((x) => <b key={x}>{x}</b>)}</span>{full ? <small>{s.fullLabel}</small> : <small>₹{rupees(rate)}</small>}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="nr__pay" role="status">
            {booked
              ? <><p>{s.done}</p><button type="button" className="nr__again" onClick={() => { touch(); setBooked(false); }}>{s.change}</button></>
              : <button type="button" className="nr__go" disabled={!nights.length} onClick={() => { touch(); setBooked(true); }}>{nights.length ? s.book(nights.length, rupees(rate * nights.length)) : s.none}</button>}
          </div>
        </div>
      </div>

      <div className="cw-side cw-side--staff">
        <div className="cw-who"><h3>{p.staff.name}</h3><p>{p.staff.line}</p></div>
        <form className="cw-edit" onSubmit={(e) => e.preventDefault()}>
          <p className="cw-edit__title">{p.edit.title}</p>
          <label className="field"><span>{p.edit.headline}</span><input type="text" maxLength={44} value={headline} autoComplete="off" onChange={(e) => { touch(); setHeadline(e.target.value); }} /></label>
          <label className="field"><span>{p.edit.price}</span><span className="cw-edit__money"><i aria-hidden="true">₹</i><input type="text" inputMode="numeric" maxLength={5} value={price} autoComplete="off" onChange={(e) => { touch(); setPrice(e.target.value.replace(/\D/g, '')); }} /></span></label>
          <p className="cw-edit__live">{p.edit.live}</p>
        </form>
      </div>

      <div className="cw-side cw-side--back">
        <div className="cw-who"><h3>{p.back.name}</h3><p>{p.back.line}</p></div>
        <div className="cw-login">
          <p className="cw-login__hello">{p.login.hello}</p>
          <dl>
            <div data-new={booked || undefined}><dt>{p.login.next}</dt><dd>{booked ? p.login.stay(list(chosen)) : p.login.nothing}</dd></div>
            {p.login.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      </div>
    </div>
  );
}
