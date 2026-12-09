'use client';

import Image from 'next/image';
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import type { SystemPage } from '@/data/pages';
import { Button } from './Button';

type Demo = NonNullable<SystemPage['demo']>;

const two = (n: number) => String(n).padStart(2, '0');

/**
 * "Open it and look around": the product's own screens behind a row of tabs, and the way into the live demo.
 * Every screen is stacked in one frame; the active one wipes in, so switching never shifts the layout.
 * A placeholder screen keeps its slot as an empty frame until its file is added.
 */
export function DemoScreens({ demo }: { demo: Demo }) {
  const [on, setOn] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const ratio = { '--ratio': `${demo.screens[0].width} / ${demo.screens[0].height}` } as React.CSSProperties;

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = demo.screens.length - 1;
    const next =
      e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (on === last ? 0 : on + 1)
      : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (on === 0 ? last : on - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setOn(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="demo wrap" id="demo" data-tone="back" data-where="The demo" aria-labelledby={`${id}-title`}>
      <div className="demo__head grid">
        <h2 className="demo__title h-xl" id={`${id}-title`} data-split="lines">{demo.title}</h2>
        <div className="demo__go" data-reveal="up">
          <p className="demo__intro">{demo.intro}</p>
          {/^https?:/.test(demo.href)
            ? <Button href={demo.href} variant="copy" arrow="↗" newTab>{demo.cta ?? 'View demo'}</Button>
            : <Button href={demo.href} variant="copy" arrow="→">{demo.cta ?? 'View demo'}</Button>}
          <p className="demo__host recorded">{demo.host}</p>
        </div>
      </div>

      <div className="demo__body grid">
        <div className="demo__tabs" role="tablist" aria-label="Screens" aria-orientation="vertical" onKeyDown={onKey} data-reveal="up">
          {demo.screens.map((s, i) => (
            <button
              key={s.name}
              ref={(el) => { tabs.current[i] = el; }}
              id={`${id}-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={on === i}
              aria-controls={`${id}-panel`}
              tabIndex={on === i ? 0 : -1}
              className="demo__tab"
              onClick={() => setOn(i)}
            >
              <span className="demo__tab-no recorded" aria-hidden="true">{two(i + 1)}</span>
              <span className="demo__tab-name">{s.name}</span>
            </button>
          ))}
        </div>

        <figure className="demo__screen" id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${on}`} style={ratio} data-reveal="clip">
          <div className="demo__frame">
            {demo.screens.map((s, i) => (
              <div className="demo__shot" key={s.name} data-state={i === on ? 'on' : i < on ? 'past' : 'next'} aria-hidden={i !== on}>
                {s.placeholder ? (
                  <div className="demo__empty">
                    <span className="recorded">{s.name}</span>
                    <span className="demo__empty-note">Screen coming soon</span>
                  </div>
                ) : (
                  <Image src={s.src} alt={i === on ? s.alt : ''} width={s.width} height={s.height} sizes="(min-width: 1024px) 70vw, 100vw" loading={i === 0 ? 'lazy' : 'eager'} fetchPriority="low" />
                )}
              </div>
            ))}
          </div>
          <figcaption className="screen__ledge recorded"><span>{demo.screens[on].caption}</span></figcaption>
        </figure>
      </div>
    </section>
  );
}
