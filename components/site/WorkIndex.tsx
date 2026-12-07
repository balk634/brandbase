'use client';
import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { work } from '@/data/site';
import { workPage } from '@/data/pages';

const two = (n: number) => String(n).padStart(2, '0');
const kinds = [...new Set(work.map((w) => w.kind))];

/**
 * The shopfront register. Filter by trade with GSAP Flip transitions; every row opens the live site.
 * Desktop with a pointer: a window display on the right shows the row under the pointer or in
 * focus, wiping up like a shutter. Touch and narrow screens: each row carries its own picture.
 */
export function WorkIndex() {
  const [kind, setKind] = useState<string>('all');
  const [on, setOn] = useState(0);
  const listRef = useRef<HTMLOListElement | null>(null);
  const flipStateRef = useRef<ReturnType<typeof Flip.getState> | null>(null);
  const list = useMemo(() => (kind === 'all' ? work : work.filter((w) => w.kind === kind)), [kind]);
  const active = list[Math.min(on, list.length - 1)];
  const { index } = workPage;

  useEffect(() => {
    gsap.registerPlugin(Flip);
  }, []);

  // Desktop: the window follows the row passing the middle of the screen, so a reader who only
  // scrolls still sees every shop. The pointer and keyboard focus still take over when used.
  useEffect(() => {
    const root = listRef.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const rows = [...root.querySelectorAll<HTMLElement>('.shop')];
      const triggers = rows.map((row, i) =>
        ScrollTrigger.create({
          trigger: row, start: 'top 55%', end: 'bottom 55%',
          onToggle: (self) => { if (self.isActive) setOn(i); },
        }),
      );
      return () => triggers.forEach((t) => t.kill());
    });
    return () => mm.revert();
  }, [list]);

  useEffect(() => {
    const state = flipStateRef.current;
    const root = listRef.current;
    flipStateRef.current = null;
    if (!state || !root) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      Flip.from(state, {
        targets: root.querySelectorAll('.shop'),
        duration: 0.48,
        ease: 'power3.out',
        stagger: 0.03,
        simple: true,
        onEnter: (elements) => gsap.fromTo(elements, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power3.out' }),
      });
    });
    return () => mm.revert();
  }, [kind]);

  const pickKind = (value: string) => {
    if (value === kind) return;
    if (listRef.current && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      gsap.registerPlugin(Flip);
      flipStateRef.current = Flip.getState(listRef.current.querySelectorAll('.shop'));
    }
    setKind(value);
    setOn(0);
  };

  return (
    <section className="shops wrap" id="shopfronts" data-tone="front" data-where={index.title} aria-labelledby="shops-title">
      <div className="shops__bar">
        <h2 className="shops__title label" id="shops-title">{index.title}</h2>
        <div className="chips" role="group" aria-label="Filter by trade">
          {[['all', index.all] as const, ...kinds.map((k) => [k, k] as const)].map(([value, label]) => (
            <button
              key={value}
              type="button"
              className="chip"
              aria-pressed={kind === value}
              onClick={() => pickKind(value)}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="shops__count recorded" aria-live="polite">{index.showing(list.length)}</p>
      </div>

      <div className="shops__body">
        <ol className="shops__list" ref={listRef}>
          {list.map((w, i) => (
            <li key={w.name} data-flip-id={w.name} className="shop" data-on={active?.name === w.name ? '' : undefined}>
              <a
                className="shop__link"
                href={w.url}
                target="_blank"
                rel="noopener"
                onPointerEnter={() => setOn(i)}
                onFocus={() => setOn(i)}
              >
                <span className="shop__pic" aria-hidden="true">
                  <Image src={w.image} alt="" width={1920} height={912} sizes="(min-width: 1024px) 1px, 92vw" loading="lazy" />
                </span>
                <span className="shop__no recorded" aria-hidden="true">{two(work.indexOf(w) + 1)}</span>
                <span className="shop__name">{w.name}</span>
                <span className="shop__where">{w.sector}{w.city ? `, ${w.city}` : ''}</span>
                <span className="shop__built recorded">{w.built.join(', ')}</span>
                <span className="shop__go recorded">
                  <span className="shop__visit">{index.visit}</span> <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </a>
            </li>
          ))}
        </ol>

        <div className="window" aria-hidden="true">
          <div className="window__frame">
            {work.map((w) => (
              <span key={w.name} className="window__pane" data-on={active?.name === w.name ? '' : undefined}>
                <Image src={w.image} alt="" width={1920} height={912} sizes="(min-width: 1024px) 46vw, 1px" loading="lazy" />
              </span>
            ))}
          </div>
          <p className="window__ledge screen__ledge recorded">
            <span>{active ? `${active.name} / ${active.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}` : ''}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
