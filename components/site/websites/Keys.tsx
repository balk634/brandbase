'use client';
// Nine hooks and the keys of the rooms that are free. Book one and its key leaves the rack.
import Image from 'next/image';
import { useRef, useState } from 'react';
import { customPage } from '@/data/websites';
import { useDemo } from '../useDemo';

const { keys: k } = customPage;
const rooms = Array.from({ length: 9 }, (_, i) => i + 1);

export function Keys() {
  const root = useRef<HTMLDivElement>(null);
  const [taken, setTaken] = useState<number[]>(k.taken);
  const [last, setLast] = useState<number | null>(null);
  const take = (n: number) => { setTaken((t) => [...t, n]); setLast(n); };
  const mine = useDemo(root, () => take(4), { delay: 1100 });

  return (
    <div className="cw-keys" ref={root}>
      <ul className="cw-rack" aria-label={k.pick}>
        {rooms.map((n) => {
          const gone = taken.includes(n);
          return (
            <li key={n} data-gone={gone || undefined}>
              <button type="button" disabled={gone} onClick={() => { mine(); take(n); }}>
                <span className="cw-rack__key" aria-hidden="true">
                  <Image src={k.hook.src} alt="" width={k.hook.width} height={k.hook.height} sizes="(min-width: 900px) 14vw, (min-width: 600px) 22vw, 36vw" />
                  <span className="cw-rack__hang">
                    <Image src={k.key.src} alt="" width={k.key.width} height={k.key.height} sizes="(min-width: 900px) 14vw, (min-width: 600px) 22vw, 36vw" />
                    <b>{n}</b>
                  </span>
                </span>
                <span className="cw-rack__label"><span className="sr-only">{k.room} {n}, </span>{gone ? k.states.taken : k.states.free}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="cw-keys__bar">
        <p role="status">{k.free(9 - taken.length)}</p>
        {last ? <button type="button" className="pick" onClick={() => { mine(); setTaken(k.taken); setLast(null); }}>{k.again}</button> : null}
      </div>
      <div className="cw-log">
        <h3>{k.log.title(last)}</h3>
        <ol key={last ?? 0} data-run={last ? true : undefined}>{k.log.lines.map((l, i) => <li key={l} style={{ '--i': i } as React.CSSProperties}>{l}</li>)}</ol>
      </div>
    </div>
  );
}
