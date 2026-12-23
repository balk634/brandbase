'use client';
// One small working screen for each kind of software. They look different on purpose: no two businesses get the same one.
import { useState } from 'react';
import { custom } from '@/data/custom';

const { ops, crm, apps, b2b } = custom.build;
const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;

function Ops() {
  return (
    <div className="tl tl--ops">
      <p className="tl__title">{ops.title}</p>
      <ul>
        {ops.items.map((x) => (
          <li key={x.name} data-low={x.low ? '' : undefined}>
            <p><span>{x.name}</span><b>{x.left} {ops.unit}</b></p>
            <span className="tl__bar"><i style={{ width: `${(x.left / x.of) * 100}%` }} data-bar /></span>
            {x.low ? <p className="tl__low">{x.low}</p> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Crm() {
  const [done, setDone] = useState(false);
  return (
    <div className="tl tl--crm">
      <ol className="tl__steps">{crm.steps.map((s) => <li key={s.name}><b>{s.n}</b>{s.name}</li>)}</ol>
      <div className="tl__call">
        <p className="tl__title">{crm.title}</p>
        <p className="tl__who">{crm.who}</p>
        <p>{crm.why}</p>
        <p className="tl__quiet">{crm.last}</p>
        <button type="button" onClick={() => setDone((d) => !d)} aria-pressed={done}>{done ? crm.done : crm.go}</button>
      </div>
    </div>
  );
}

function Apps() {
  return (
    <div className="tl tl--apps">
      <svg className="tl__map" viewBox="0 0 400 420" aria-hidden="true">
        <rect width="400" height="420" fill="#cfe6e4" />
        <path d="M-10 60 410 20M-10 170 410 150M-10 300 410 330M70-10 90 430M210-10 200 430M330-10 345 430" stroke="#fff" strokeWidth="16" fill="none" />
        <path d="M108 40h84v98h-84zM226 180h96v112h-96z" fill="#a9d3c6" />
        <path d="M-10 238C80 210 120 262 190 236S320 220 410 250" stroke="#8fc3dd" strokeWidth="26" fill="none" />
        <path className="tl__route" d="M83 306 78 166 206 160 200 36 334 27" pathLength="1" stroke="#0a4a52" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" data-route />
        <circle cx="334" cy="27" r="15" fill="#fff" stroke="#0a4a52" strokeWidth="8" />
        <g data-van><circle cx="0" cy="0" r="22" fill="#ff5b3a" stroke="#fff" strokeWidth="6" /><path d="M-10-6h12v11h-12zM3-2h5l3 4v3h-8z" fill="#fff" /></g>
      </svg>
      <div className="tl__eta">
        <p>{apps.title}</p>
        <p className="tl__time">{apps.eta}</p>
        <p className="tl__tech"><span>{apps.who}</span><span className="tl__callbtn">{apps.call}</span></p>
      </div>
    </div>
  );
}

function B2b() {
  const [qty, setQty] = useState(b2b.qty);
  const [done, setDone] = useState(false);
  const change = (n: number) => { setDone(false); setQty((q) => Math.min(200, Math.max(5, q + n))); };
  return (
    <div className="tl tl--b2b">
      <p className="tl__hello">{b2b.hello}</p>
      <p className="tl__item">{b2b.item}</p>
      <p className="tl__pack">{b2b.packed}</p>
      <dl className="tl__rates">
        <div><dt>{b2b.your}</dt><dd>{rupees(b2b.rate)}</dd></div>
        <div className="tl__mrp"><dt>{b2b.printed}</dt><dd>{rupees(b2b.mrp)}</dd></div>
      </dl>
      <div className="tl__qty">
        <button type="button" onClick={() => change(-5)} aria-label="Five cartons less">−</button>
        <p><b>{qty}</b> {b2b.cartons}</p>
        <button type="button" onClick={() => change(5)} aria-label="Five cartons more">+</button>
      </div>
      <p className="tl__sum"><b>{rupees(qty * b2b.pack * b2b.rate)}</b></p>
      <button type="button" className="tl__order" onClick={() => setDone(true)}>{done ? b2b.done : b2b.order}</button>
    </div>
  );
}

const TOOLS = { ops: Ops, crm: Crm, apps: Apps, b2b: B2b };
export function Tool({ id }: { id: string }) {
  const T = TOOLS[id as keyof typeof TOOLS];
  return <T />;
}
