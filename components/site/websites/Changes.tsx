'use client';
// Text us, and the site changes. Three messages an owner might send, and what each one does to a small shop's site.
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { staticPage } from '@/data/websites';
import { useDemo } from '../useDemo';

const { changes: c } = staticPage;
type Id = (typeof c.messages)[number]['id'];

export function Changes() {
  const root = useRef<HTMLDivElement>(null);
  const [sent, setSent] = useState<Id[]>([]); // what you have texted
  const [done, setDone] = useState<Id[]>([]); // what is on the site by now
  const timers = useRef<number[]>([]);
  useEffect(() => { const t = timers.current; return () => t.forEach(clearTimeout); }, []);

  const send = (id: Id) => {
    setSent((s) => (s.includes(id) ? s : [...s, id]));
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    timers.current.push(window.setTimeout(() => setDone((d) => (d.includes(id) ? d : [...d, id])), calm ? 0 : 900));
  };
  const reset = () => { timers.current.forEach(clearTimeout); timers.current = []; setSent([]); setDone([]); };
  const mine = useDemo(root, () => send('photo'), { delay: 1200, share: 0.4 });
  const has = (id: Id) => done.includes(id);
  const s = c.shop;

  return (
    <div className="ps-ch" ref={root}>
      <div className="ps-chat">
        <p className="ps-chat__who">{c.from}</p>
        <div className="ps-chat__log" role="log" aria-label="Messages">
          <p className="ps-msg">{c.hello}</p>
          {c.before.map(([you, us]) => <div className="ps-msgs ps-msgs--old" key={you}><p className="ps-msg ps-msg--you">{you}</p><p className="ps-msg">{us}</p></div>)}
          {sent.map((id) => {
            const m = c.messages.find((x) => x.id === id)!;
            return (
              <div className="ps-msgs" key={id}>
                <p className="ps-msg ps-msg--you">{id === 'photo' ? <Image src={s.shirt.src} alt="" width={160} height={160} sizes="8rem" /> : null}{m.text}</p>
                {has(id) ? <p className="ps-msg">{c.reply}</p> : null}
              </div>
            );
          })}
        </div>
        <div className="ps-chat__picks">
          <p>{c.pick}</p>
          <div className="picks">
            {c.messages.map((m) => (
              <button key={m.id} type="button" className="pick" disabled={sent.includes(m.id)} onClick={() => { mine(); send(m.id); }}>{m.chip}</button>
            ))}
            {done.length === c.messages.length ? <button type="button" className="pick" onClick={() => { mine(); reset(); }}>{c.again}</button> : null}
          </div>
        </div>
      </div>

      <div className="kj" role="group" aria-label={`The website of ${s.name}, a sample tailor`}>
        <p className="kj__bar">{s.address}</p>
        <p className="kj__open" data-new={has('closed') || undefined}>{has('closed') ? s.closed : s.open}</p>
        <div className="kj__top"><b>{s.name}</b><span>{s.links.map((l) => <i key={l}>{l}</i>)}</span></div>
        <div className="kj__pic" data-new={has('photo') || undefined}>
          <Image src={s.threads.src} alt={s.threads.alt} width={s.threads.width} height={s.threads.height} sizes="(min-width: 1200px) 43vw, (min-width: 600px) 64vw, 90vw" />
          {/* Clipped away until it is texted in, so the browser would not fetch it. Asked for as soon as the text is sent. */}
          <Image className="kj__second" src={s.shirt.src} alt={has('photo') ? s.shirt.alt : ''} width={s.shirt.width} height={s.shirt.height} sizes="(min-width: 1200px) 32vw, (min-width: 600px) 49vw, 90vw" loading={sent.includes('photo') ? 'eager' : 'lazy'} />
          <p>{s.line}</p>
        </div>
        <div className="kj__foot">
          <dl>
            {s.prices.map(([k, v], i) => (
              <div key={k}><dt>{k}</dt><dd data-new={(i === 0 && has('price')) || undefined}>{i === 0 && has('price') ? s.newPrice : v}</dd></div>
            ))}
          </dl>
          <span className="kj__call">{s.call}</span>
        </div>
      </div>
    </div>
  );
}
