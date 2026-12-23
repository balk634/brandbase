'use client';
// Twelve months in a row: nothing first, then the plan. By the month it is twelve payments, by the year it is one.
import Image from 'next/image';
import { useState } from 'react';
import { staticPage } from '@/data/websites';
import type { PlanOption } from '@/data/pages';

const { pay: p } = staticPage;

export function Pay({ plans }: { plans: PlanOption[] }) {
  const [yearly, setYearly] = useState(false);
  return (
    <div className="ps-pay">
      <div className="ps-pay__bar">
        <div className="picks" role="group" aria-label={p.pick}>
          <button type="button" className="pick" aria-pressed={!yearly} onClick={() => setYearly(false)}>{p.monthly.label}</button>
          <button type="button" className="pick" aria-pressed={yearly} onClick={() => setYearly(true)}>{p.yearly.label}</button>
        </div>
        <p role="status">{yearly ? p.yearly.line : p.monthly.line}</p>
      </div>
      <div className="ps-year" data-yearly={yearly || undefined}>
        <div className="ps-year__zero"><b>{p.zero}</b><span>{p.build}</span></div>
        <ol aria-label="Twelve months">{Array.from({ length: 12 }, (_, i) => <li key={i} style={{ '--i': i } as React.CSSProperties}><span className="sr-only">{p.month} </span>{i + 1}</li>)}</ol>
        <div className="ps-year__end">
          <Image src={p.keys.src} alt="" width={p.keys.width} height={p.keys.height} sizes="(min-width: 900px) and (max-width: 1199px) 24rem, 15rem" />
          <p><b>{p.end}</b> {p.endLine}</p>
        </div>
      </div>
      <ul className="ps-plans">
        {plans.map((x) => (
          <li key={x.id}><h3>{x.label}</h3><p>{x.summary}</p><ul>{x.details.map((d) => <li key={d}>{d}</li>)}</ul></li>
        ))}
      </ul>
    </div>
  );
}
