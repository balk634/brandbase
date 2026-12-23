'use client';
// The bell on the front desk. Each ring gets one request handled. It rings through all four by itself, once.
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { customPage } from '@/data/websites';
import { useDemo } from '../useDemo';

const { hero } = customPage;
const all = hero.asks.length;

/** A small brass ding, only ever on the visitor's own press. */
let audio: AudioContext | null = null;
function ding() {
  try {
    audio ??= new AudioContext();
    const t = audio.currentTime;
    for (const [hz, gain, length] of [[2093, 0.05, 1.3], [4710, 0.018, 0.7], [6270, 0.008, 0.35]]) {
      const osc = audio.createOscillator(), vol = audio.createGain();
      osc.frequency.value = hz;
      vol.gain.setValueAtTime(0, t);
      vol.gain.linearRampToValueAtTime(gain, t + 0.004);
      vol.gain.exponentialRampToValueAtTime(0.0001, t + length);
      osc.connect(vol).connect(audio.destination);
      osc.start(t);
      osc.stop(t + length);
    }
  } catch { /* no sound is fine */ }
}

export function Desk() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(0);
  const [down, setDown] = useState(false);
  const timers = useRef<number[]>([]);
  useEffect(() => { const t = timers.current; return () => t.forEach(clearTimeout); }, []);
  const later = (ms: number, run: () => void) => { timers.current.push(window.setTimeout(run, ms)); };

  const ring = () => {
    setDown(true);
    later(130, () => setDown(false));
    later(160, () => setDone((d) => (d >= all ? 1 : d + 1)));
  };
  const mine = useDemo(root, () => { for (let i = 0; i < all; i++) later(i * 1150, ring); }, { delay: 1300, share: 0.3 });
  const press = () => { mine(); timers.current.forEach(clearTimeout); timers.current = []; ding(); ring(); };

  return (
    <div className="cw-desk" ref={root}>
      <button type="button" className="cw-bell" data-down={down || undefined} aria-label={hero.ring} onClick={press}>
        <Image src={hero.bell.up.src} alt="" width={hero.bell.up.width} height={hero.bell.up.height} sizes="(min-width: 900px) 33vw, (min-width: 600px) 40vw, 78vw" priority />
        <Image src={hero.bell.down.src} alt="" width={hero.bell.down.width} height={hero.bell.down.height} sizes="(min-width: 900px) 33vw, (min-width: 600px) 40vw, 78vw" loading="eager" fetchPriority="low" />
      </button>
      <ol className="cw-asks" aria-label={hero.label}>
        {hero.asks.map((a, i) => (
          <li key={a.ask} data-done={i < done || undefined} style={{ '--i': i } as React.CSSProperties}>
            <p className="cw-asks__who">{a.who}</p>
            <p className="cw-asks__ask">{a.ask}</p>
            <p className="cw-asks__state"><span className="cw-asks__wait" aria-hidden="true">{hero.waiting}</span><span className="cw-asks__answer">{a.answer}</span></p>
          </li>
        ))}
      </ol>
    </div>
  );
}
