'use client';
// What the doctor fills in, for each kind of clinic: readings and services (general), a plan in sessions (skin, hair),
// or the tooth chart (dental). Whatever is marked here goes to the bill.
import { useId, useState } from 'react';
import { medbase } from '@/data/medbase';
import { QUADRANTS, Tooth, toothName, toothWidth, type Treatment } from './Teeth';
import { rupees } from './Queue';

const { records, last } = medbase.consult;
export type Marks = Record<number, Treatment>;
export const treatment = (id: Treatment) => records.dental.treatments.find((t) => t.id === id)!;

export function General({ done, toggle }: { done: string[]; toggle: (id: string) => void }) {
  return (
    <div className="vit">
      <dl className="vit__row">
        {records.general.vitals.map((v) => (
          <div key={v.name} data-enter>
            <dt>{v.name}</dt>
            <dd><b>{v.now}</b> {v.unit}</dd>
            <dd className="vit__last">{last} {v.last}</dd>
          </div>
        ))}
      </dl>
      <div className="vit__services">
        {records.general.services.map((s) => (
          <button key={s.id} type="button" className="tick" aria-pressed={done.includes(s.id)} onClick={() => toggle(s.id)} data-enter>
            <i aria-hidden="true" /><span>{s.name}</span><span className="tick__price">{rupees(s.price)}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

type Phase = { name: string; sessions: { id: string; name: string; price: number; on?: string }[] };

export function Plan({ phases, title, done, toggle }: { phases: Phase[]; title: string; done: string[]; toggle: (id: string) => void }) {
  return (
    <div className="plan">
      <p className="plan__title">{title}</p>
      <ol className="plan__phases" style={{ gridTemplateColumns: phases.map((p) => `${p.sessions.length}fr`).join(' ') }}>
        {phases.map((p, i) => (
          <li key={p.name}>
            <p className="plan__phase">Phase {i + 1}: {p.name}</p>
            <ul className="plan__cells" style={{ '--n': p.sessions.length } as React.CSSProperties}>
              {p.sessions.map((s) => (
                <li key={s.id} data-enter>
                  {s.on ? (
                    <div className="cell cell--past"><i aria-hidden="true" /><b>{s.name}</b><span>Done {s.on}</span></div>
                  ) : (
                    <button type="button" className="cell" aria-pressed={done.includes(s.id)} onClick={() => toggle(s.id)}>
                      <i aria-hidden="true" /><b>{s.name}</b><span>{done.includes(s.id) ? 'Done today' : rupees(s.price)}</span>
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Dental({ marks, onTap }: { marks: Marks; onTap: (n: number, t: Treatment) => void }) {
  const id = useId();
  const d = records.dental;
  const [tool, setTool] = useState<Treatment>('filling');
  return (
    <div className="chart">
      <fieldset className="chart__tools">
        <legend>{d.pick}</legend>
        {d.treatments.map((t) => (
          <label key={t.id} className="chart__tool" data-kind={t.id}>
            <input type="radio" name={`${id}-tool`} value={t.id} checked={tool === t.id} onChange={() => setTool(t.id as Treatment)} />
            <span><i aria-hidden="true" />{t.name}</span>
          </label>
        ))}
      </fieldset>
      <div className="chart__mouth">
        {QUADRANTS.map((q) => (
          <div className="chart__quad" data-quad={q.id} key={q.id} role="group" aria-label={d.quadrants[q.id]}>
            <p className="chart__side" aria-hidden="true">{d.quadrants[q.id]}</p>
            <div className="chart__row" style={{ gridTemplateColumns: q.teeth.map((n) => `${toothWidth(n)}fr`).join(' ') }}>
              {q.teeth.map((n) => (
                <button key={n} type="button" className="tooth" aria-pressed={Boolean(marks[n])} onClick={() => onTap(n, tool)} data-mark={marks[n]} style={{ '--from-middle': n % 10 } as React.CSSProperties}>
                  <span className="tooth__no" aria-hidden="true">{n}</span>
                  <Tooth n={n} mark={marks[n]} />
                  <span className="sr-only">Tooth {n}, {toothName(n)}{marks[n] ? `, ${treatment(marks[n]).name}` : ''}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
