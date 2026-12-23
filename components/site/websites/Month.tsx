'use client';
// One bar of soap over thirty days, and the message that sells the next one.
import Image from 'next/image';
import { useState } from 'react';
import { storePage } from '@/data/websites';

const { month: m } = storePage;

export function Month() {
  const [again, setAgain] = useState(false);
  const last = m.days.length - 1;
  return (
    <div className="st-month">
      <ol className="st-days">
        {m.days.map((d, i) => (
          <li key={d.day} data-day data-again={(i === last && again) || undefined}>
            <span><Image src={d.picture.src} alt="" width={d.picture.width} height={d.picture.height} sizes="(min-width: 768px) 26vw, 50vw" />
              {i === last ? <Image className="st-days__new" src={m.days[0].picture.src} alt="" width={800} height={600} sizes="(min-width: 768px) 26vw, 50vw" /> : null}</span>
            <p>{i === last && again ? m.fresh : d.day}</p>
          </li>
        ))}
      </ol>
      <div className="st-note">
        <p className="st-note__from">{m.message.from}</p>
        <p className="st-note__text">{m.message.text}</p>
        <div role="status">
          {again ? <p className="st-note__done">{m.message.done}</p> : <button type="button" className="st-pay" onClick={() => setAgain(true)}>{m.message.button}</button>}
        </div>
      </div>
      <p className="st-month__by">{m.message.by}</p>
    </div>
  );
}
