'use client';
// What a delivery app's cut comes to, on the visitor's own numbers. No averages, no claims of ours.
import { useState } from 'react';
import { foodbase } from '@/data/foodbase';
import { rupees } from './money';

const { sums } = foodbase.delivery;

export function Keep() {
  const [sales, setSales] = useState(200000);
  const [cut, setCut] = useState(25);
  return (
    <div className="keep">
      <h3 className="keep__title">{sums.title}</h3>
      <label className="keep__in"><span>{sums.sales}</span><b>{rupees(sales)}</b>
        <input type="range" min={20000} max={1000000} step={10000} value={sales} aria-valuetext={rupees(sales)} style={{ '--at': `${((sales - 20000) / 980000) * 100}%` } as React.CSSProperties} onChange={(e) => setSales(+e.target.value)} />
      </label>
      <label className="keep__in"><span>{sums.cut}</span><b>{cut}%</b>
        <input type="range" min={5} max={40} step={1} value={cut} aria-valuetext={`${cut}%`} style={{ '--at': `${((cut - 5) / 35) * 100}%` } as React.CSSProperties} onChange={(e) => setCut(+e.target.value)} />
      </label>
      <p className="keep__sum"><output><b>{rupees((sales * cut) / 100)}</b></output> {sums.keep}</p>
      <p className="keep__note">{sums.note}</p>
    </div>
  );
}
