'use client';
// The dining room from above, on one Saturday. Picking a time changes every table, and the picture itself says how it
// stands: bare when free, a card when booked, chopsticks when they've ordered, food when it's served.
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { foodbase, type RoomTable, type TableState } from '@/data/foodbase';
import { swap } from '@/engine/swap';
import { rupees } from './money';
import { useDemo } from '../useDemo';

const { room, dishes } = foodbase;
const LIGHT = ['#f3e2c1', '#ecd2a4', '#e2bd8a', '#d6aa7b']; // the evening light, by time
const SIZE = { 2: [700, 700], 4: [700, 700], 6: [760, 760], 8: [1200, 800] } as const;
// Where plates sit on each table, in % of its picture.
const SPOTS: Record<RoomTable['seats'], [number, number][]> = {
  2: [[42.5, 49], [57.5, 49]],
  4: [[50, 38.5], [60.5, 49.5], [50, 60], [39.5, 49.5]],
  6: [[50, 34.5], [62, 42], [62, 56.5], [50, 63], [38, 56.5], [38, 42]],
  8: [[33, 42], [44.5, 40.5], [56, 42], [67.5, 41], [33, 57], [44.5, 58], [56, 56.5], [67.5, 58]],
};

const says = (s: TableState) =>
  s.is === 'booked' ? `Booked ${s.at}, ${s.who}` : s.is === 'served' ? `${room.states.served}, ${rupees(s.bill)}` : room.states[s.is];

/** What lies on a table: a reserved card, chopsticks while the kitchen cooks, or the dishes. */
const laid = (x: (typeof room.tables)[number], s: TableState) =>
  s.is === 'booked' ? <span className="tbl__card">Reserved<b>{s.at}</b></span>
  : s.is === 'kitchen' ? SPOTS[x.seats].map(([l, y], i) => (
    <span className="tbl__on tbl__on--sticks" key={i} style={{ left: `${l}%`, top: `${y}%`, '--i': i } as React.CSSProperties}><Image src="/images/foodbase/chopsticks-rest.webp" alt="" width={1100} height={380} sizes="64px" /></span>
  ))
  : s.is === 'served' ? SPOTS[x.seats].map(([l, y], i) => (
    <span className="tbl__on" key={i} style={{ left: `${l}%`, top: `${y}%`, '--i': i } as React.CSSProperties}><Image src={dishes[(i * 3 + x.n) % 4].src} alt="" width={1100} height={1100} sizes="68px" /></span>
  ))
  : null;

export function Room() {
  const root = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(0);
  const [was, setWas] = useState<number>(); // set only when it moves on by itself: what leaves the tables fades out
  const [light, setLight] = useState(0);
  const open = room.tables.filter((x) => x.evening[t].is === 'free').map((x) => x.n);
  const list = open.length > 1 ? `Tables ${open.slice(0, -1).join(', ')} and ${open.at(-1)}` : `Table ${open[0]}`;

  // The light belongs to the whole section and to the header above it.
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--fb-room', LIGHT[light]);
    return () => { root.style.removeProperty('--fb-room'); };
  }, [light]);

  // Moves on to 8 pm by itself, once, when the tables come into view. Only the tables change then: the colour of the
  // whole section never shifts unless someone picks a time. After that the evening is the visitor's.
  const mine = useDemo(root, () => { setWas(0); setT(1); }, { delay: 2200, share: 0.4 });

  return (
    <div className="room" ref={root} data-room data-moved={t > 0 || was !== undefined || undefined}>
      <div className="room__bar">
        <fieldset className="room__times">
          <legend>{room.pick}</legend>
          {room.times.map((x, i) => (
            <label key={x}><input className="sr-only" type="radio" name="room-time" checked={t === i} onChange={() => { mine(); swap(() => { setWas(undefined); setT(i); setLight(i); }); }} /><span>{x}</span></label>
          ))}
        </fieldset>
        <p className="room__free" role="status"><span key={t}>{open.length ? <><b>{list}</b> {open.length > 1 ? room.freeNow.many : room.freeNow.one}</> : <b>{room.freeNow.none}</b>}</span></p>
        <p className="room__hint">{room.hint}</p>
      </div>
      <ul className="room__floor">
        {room.tables.map((x) => {
          const s = x.evening[t];
          const before = was === undefined ? undefined : x.evening[was];
          return (
            <li key={x.n} className="tbl" data-seats={x.seats} data-is={s.is} data-table>
              <div className="tbl__pic" aria-hidden="true">
                <Image src={`/images/foodbase/table-${x.seats}.webp`} alt="" width={SIZE[x.seats][0]} height={SIZE[x.seats][1]} sizes={x.seats === 8 ? '(min-width: 900px) 34vw, 68vw' : '(min-width: 900px) 22vw, 45vw'} />
                {before && says(before) !== says(s) ? <span className="tbl__was" key={`was-${was}`}>{laid(x, before)}</span> : null}
                <span className="tbl__now" key={says(s)}>{laid(x, s)}</span>
              </div>
              <h3 className="tbl__n">Table {x.n}</h3>
              <div className="tbl__says">
                {before && says(before) !== says(s) ? <span className="tbl__is tbl__is--was" data-is={before.is} aria-hidden="true">{says(before)}</span> : null}
                <p className="tbl__is" key={says(s)} data-is={s.is}>{says(s)}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
