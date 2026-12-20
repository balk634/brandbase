'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import type { hero } from '@/data/site';

type Day = (typeof hero)['day'];

/** Hours of the business day per second of the time-lapse (15 h in about 18 s). */
const RATE = 1 / 1.2;
/** How long the day waits after the visitor lets go before it plays on. */
const RESUME = 1.6;

const fmt = (h: number) => {
  const m = Math.round(h * 60);
  return `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};

/** The current time in Mumbai as fractional hours (0 to 24). */
function mumbaiNow() {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  return get('hour') + get('minute') / 60;
}

/**
 * A day at the counter. One variable, the time of day, drives everything that carries the
 * concept: the headline's last word, the product screen, the messages on the order rail and the
 * marker on the countertop. The day plays as a time-lapse from the real hour in Mumbai, so every
 * visitor sees all four scenes; pointing at or dragging along the counter stops on any hour.
 */
export function HeroDay({ leadLines, title, day }: { leadLines: readonly string[]; title: string; day: Day }) {
  const { open, close, scenes } = day;
  const span = close - open;
  const sceneAt = (t: number) => {
    const k = scenes.findIndex((s) => t >= s.from && t < s.to);
    return k >= 0 ? k : t < open ? 0 : scenes.length - 1;
  };
  const clamp = (t: number) => Math.min(close - 0.001, Math.max(open, t));

  const [scene, setScene] = useState(0);
  const [prev, setPrev] = useState(-1);
  const [now, setNow] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [canPlay, setCanPlay] = useState(false);
  const [value, setValue] = useState(open);
  const [arrived, setArrived] = useState(1); // how many of this scene's messages are on the rail
  const announce = (t: number) => setValue(Math.round(t * 4) / 4);

  const rail = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const timeEl = useRef<HTMLElement>(null);
  const st = useRef({ pos: open, target: open, held: false, paused: false, wait: 0, scene: 0, arrived: 1, reduce: false });
  /** Messages whose hour has passed, never fewer than one, so the rail is never empty. */
  const arrivedAt = (k: number, t: number) => Math.max(1, scenes[k].inbox.filter((m) => t >= m.at).length);

  /** Paint the marker and, when the hour crosses into another scene, switch the scene. */
  const render = () => {
    const s = st.current;
    rail.current?.style.setProperty('--p', String((s.pos - open) / span));
    if (timeEl.current) timeEl.current.textContent = fmt(s.pos);
    const k = sceneAt(s.pos);
    if (k !== s.scene) {
      setPrev(s.scene);
      s.scene = k;
      setScene(k);
      if (!s.held) announce(s.pos);
    }
    const a = arrivedAt(k, s.pos);
    if (a !== s.arrived) { s.arrived = a; setArrived(a); }
  };

  useEffect(() => {
    const s = st.current;
    s.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCanPlay(!s.reduce);

    // The day opens at the real hour in Mumbai: the marker travels there from opening time.
    const n = mumbaiNow();
    setNow(n);
    s.target = clamp(n);
    announce(s.target);
    if (s.reduce) { s.pos = s.target; render(); }

    // One clock on GSAP's ticker: it advances the day and eases the marker toward its target.
    const tick = (_t: number, dt: number) => {
      const sec = Math.min(dt, 250) / 1000;
      if (!s.held && !s.paused) {
        if (s.wait > 0) s.wait -= sec;
        else {
          s.target += sec * RATE;
          if (s.target >= close) { s.target = open; s.pos = open; } // the next morning
        }
      }
      s.pos += (s.target - s.pos) * (1 - Math.pow(0.0008, sec)); // settles in about half a second
      render();
    };

    let running = false;
    let onScreen = true;
    const sync = () => {
      const want = !s.reduce && onScreen && document.visibilityState === 'visible';
      if (want && !running) { gsap.ticker.add(tick); running = true; }
      if (!want && running) { gsap.ticker.remove(tick); running = false; }
    };
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync(); });
    if (rail.current) io.observe(rail.current);
    document.addEventListener('visibilitychange', sync);
    s.wait = 1.4; // rest on the real hour for a moment before the day starts to run
    sync();

    const clock = gsap.delayedCall(60, function loop() { setNow(mumbaiNow()); clock.restart(true); });
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', sync);
      gsap.ticker.remove(tick);
      clock.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const moveTo = (t: number) => {
    const s = st.current;
    s.target = clamp(t);
    if (s.reduce) { s.pos = s.target; render(); } // no ticker under reduced motion
    announce(s.target);
  };
  const hold = (t: number) => { st.current.held = true; moveTo(t); };
  const letGo = () => { st.current.held = false; st.current.wait = RESUME; };

  const tFromX = (clientX: number) => {
    const r = track.current!.getBoundingClientRect();
    return open + Math.min(1, Math.max(0, (clientX - r.left) / r.width)) * span;
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    const cur = st.current.target;
    const map: Record<string, number> = {
      ArrowRight: cur + 0.25, ArrowUp: cur + 0.25, ArrowLeft: cur - 0.25, ArrowDown: cur - 0.25,
      PageUp: cur + 1, PageDown: cur - 1, Home: open, End: close,
    };
    if (!(e.key in map)) return;
    e.preventDefault();
    hold(map[e.key]);
  };
  const togglePause = () => {
    const p = !st.current.paused;
    st.current.paused = p;
    st.current.wait = 0;
    setPaused(p);
  };

  const s = scenes[scene];
  const nowOpen = now !== null && now >= open && now < close;

  return (
    <>
      <div className="day__copy">
        <h1 className="hero__title" id="hero-title">
          <span className="sr-only">{title}</span>
          <span aria-hidden="true">
            {leadLines.map((l) => <span className="ln" key={l}>{l} </span>)}
            <span className="ln swap">
              {scenes.map((x, k) => (
                <span key={x.word} className="swap__w" data-state={k === scene ? 'on' : k === prev ? 'past' : 'next'}>
                  {x.word}.
                </span>
              ))}
            </span>
          </span>
        </h1>
        <p className="day__hint">{day.hint}</p>
      </div>

      <div className="day__stage">
        {/* The order rail: what customers asked for this hour, hung up as it comes in */}
        <div className="day__inbox" aria-hidden="true">
          {scenes.map((x, k) =>
            x.inbox.map((m, i) => {
              const on = k === scene && i < arrived;
              return (
                <div
                  className="day__chit slip"
                  key={`${x.word}-${i}`}
                  data-slot={i}
                  data-state={on ? 'on' : 'off'}
                  data-latest={(on && i === arrived - 1) || undefined}
                >
                  <q>{m.said}</q>
                  <p className="slip__via label"><span>{m.via}, {fmt(m.at)}</span></p>
                </div>
              );
            }),
          )}
        </div>
        <div className="day__screens">
          {scenes.map((x, k) => (
            <figure className="day__screen" key={x.word} data-state={k === scene ? 'on' : 'off'} aria-hidden={k !== scene}>
              <Image
                src={x.screen.src}
                alt={x.screen.alt}
                width={x.screen.width}
                height={x.screen.height}
                sizes="(min-width: 1024px) 60vw, 100vw"
                priority={k === 0}
                {...(k > 0 && { loading: 'eager' as const, fetchPriority: 'low' as const })} // ready before its hour comes
              />
            </figure>
          ))}
          <p className="day__caption label">{s.caption}</p>
        </div>
      </div>

      <div className="day__rail counter" ref={rail} style={{ '--p': 0 } as React.CSSProperties}>
        <div
          className="day__track"
          ref={track}
          role="slider"
          tabIndex={0}
          aria-label="Time of day"
          aria-valuemin={open}
          aria-valuemax={close}
          aria-valuenow={value}
          aria-valuetext={`${fmt(value)}, ${scenes[sceneAt(value)].zone}`}
          onPointerEnter={(e) => { if (e.pointerType === 'mouse') hold(tFromX(e.clientX)); }}
          onPointerMove={(e) => { if (e.pointerType === 'mouse' || e.buttons) hold(tFromX(e.clientX)); }}
          onPointerDown={(e) => { track.current?.setPointerCapture(e.pointerId); hold(tFromX(e.clientX)); }}
          onPointerLeave={(e) => { if (e.pointerType === 'mouse') letGo(); }}
          onPointerUp={(e) => { if (e.pointerType !== 'mouse') letGo(); }}
          onPointerCancel={letGo}
          onKeyDown={onKeyDown}
          onBlur={letGo}
        >
          <ol className="day__zones" aria-hidden="true">
            {scenes.map((x, k) => (
              <li
                key={x.word}
                data-on={k === scene || undefined}
                style={{ '--a': (x.from - open) / span, '--b': (x.to - open) / span } as React.CSSProperties}
              >
                {x.zone}
              </li>
            ))}
          </ol>
          <ol className="day__hours" aria-hidden="true">
            {Array.from({ length: span + 1 }, (_, i) => open + i).map((h) => (
              <li key={h} style={{ '--a': (h - open) / span } as React.CSSProperties} data-major={(h % 3 === 0) || undefined}>
                <span>{String(h).padStart(2, '0')}</span>
              </li>
            ))}
          </ol>
          {nowOpen && (
            <span className="day__nowtick" aria-hidden="true" style={{ '--n': (now! - open) / span } as React.CSSProperties}>
              <span>{day.now} {fmt(now!)}</span>
            </span>
          )}
          <span className="day__marker" aria-hidden="true">
            <span className="day__token">
              <span className="day__token-label">{s.zone}</span>
              <b ref={timeEl}>{fmt(open)}</b>
            </span>
          </span>
        </div>
        {canPlay && (
          <button type="button" className="day__play" onClick={togglePause} aria-pressed={paused}>
            <span className="day__play-icon" aria-hidden="true" data-paused={paused || undefined} />
            {paused ? day.play : day.pause}
          </button>
        )}
      </div>
    </>
  );
}
