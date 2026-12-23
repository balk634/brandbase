'use client';
// The approval sheet: a month of posts grouped by channel, one weekday each, and the one button a client
// has to press. Pressing it stamps every post in turn. The state lives in one attribute; CSS does the rest.
import { useState } from 'react';
import { growth } from '@/data/growth';
import { ChannelLogo } from './Logos';
import { MonthPost } from './Posts';

const { sheet } = growth.split;

export function MonthSheet() {
  const [ok, setOk] = useState(false);
  return (
    <div className="month" data-ok={ok ? '' : undefined} data-month>
      <div className="month__head">
        <p className="month__title">{sheet.title}</p>
        <button type="button" className="month__yes" aria-pressed={ok} onClick={() => setOk(!ok)}>
          <span className="month__yes-roll"><span>{sheet.ask}</span><span aria-hidden="true">{sheet.done}</span></span>
        </button>
      </div>
      <div className="month__cols">
        {sheet.channels.map((c, col) => (
          <section className="month__col" key={c.name}>
            <h4 className="month__ch"><ChannelLogo name={c.name} />{c.name}</h4>
            <p className="month__job">{c.job}</p>
            <ul>
              {c.posts.map((p, row) => (
                <li className="month__post" key={p.date} data-month-post style={{ '--n': row * 3 + col } as React.CSSProperties}>
                  <div className="month__pic" aria-hidden="true">
                    <MonthPost kind={p.kind} />
                    <svg className="month__tick" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" /><path d="M6.500 12.500l3.800 3.800l7.200 -8.300" /></svg>
                  </div>
                  <p className="month__what"><span>{c.day} {p.date}</span>{p.text}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="month__after" role="status">{ok ? sheet.after : sheet.before}</p>
    </div>
  );
}
