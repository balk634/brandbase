'use client';
// The spreadsheet itself, with the headline sitting in it like one big merged cell.
// Two people edit the same cells for a few seconds after load, then it rests: "paid", "NOT paid".
// Scroll on and everything typed into it falls out (CustomDriver).
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { custom } from '@/data/custom';

const { hero } = custom;
const COPY = { from: 4, rows: 9, cols: 6 }; // rows 5 to 13, columns A to F

export function Sheet({ children }: { children: ReactNode }) {
  const [step, setStep] = useState(-1);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = hero.edits.map((_, i) => window.setTimeout(() => setStep(i), 1400 + i * 1050));
    return () => t.forEach(window.clearTimeout);
  }, []);

  const at = (r: number, c: number) => hero.edits.slice(0, step + 1).findLast((e) => e.at[0] === r && e.at[1] === c);
  const now = hero.edits[step];

  return (
    <div className="sh">
      <div className="sh__grid">
        <div aria-hidden="true" className="sh__cells">
          <span className="sh__corner" />
          {hero.columns.map((c, i) => <span key={c} className="sh__col" data-c={i} style={{ '--c': i } as CSSProperties}>{c}</span>)}
          {hero.rows.map((row, r) => (
            <span key={r} className="sh__row">
              <span className="sh__n" style={{ '--r': r } as CSSProperties}>{r + 1}</span>
              {row.map((text, c) => {
                if (r >= COPY.from && r < COPY.from + COPY.rows && c < COPY.cols) return null;
                const e = at(r, c);
                const live = now && now.at[0] === r && now.at[1] === c;
                return (
                  <span key={c} className="sh__cell" data-c={c} data-head={r === 0 ? '' : undefined} data-live={live ? '' : undefined} style={{ '--r': r, '--c': c } as CSSProperties}>
                    <span className="sh__drop" data-drop={r > 0 && (e?.text ?? text) ? '' : undefined}><span key={e?.text} className="sh__text">{e?.text ?? text}</span></span>
                    {live ? <span className="sh__who">{now.who}</span> : null}
                  </span>
                );
              })}
            </span>
          ))}
        </div>
        <div className="sh__copy">{children}</div>
      </div>
      <ul className="sh__tabs" aria-hidden="true">{hero.tabs.map((t, i) => <li key={t} data-on={i === 2 ? '' : undefined}>{t}</li>)}</ul>
    </div>
  );
}
