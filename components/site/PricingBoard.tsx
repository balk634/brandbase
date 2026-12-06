'use client';

import { useState } from 'react';
import { Button } from './Button';

export type PricingRow = {
  name: string;
  price: string;
  note: string;
  inside: string[];
  href: string;
  cta: string;
};

/**
 * Interactive Duplicate Quote Book for /pricing.
 * All four ranges stay in the DOM for reading and search; selecting a row updates
 * the sticky pink carbon copy summary on the right without layout shift.
 */
export function PricingBoard({
  title,
  intro,
  rows,
  alwaysTitle,
  always,
}: {
  title: string;
  intro: string;
  rows: PricingRow[];
  alwaysTitle: string;
  always: string[];
}) {
  const [selected, setSelected] = useState(0);
  const current = rows[selected] ?? rows[0];

  return (
    <section className="rates wrap" id="rates" data-tone="counter" data-where="Rate card" aria-labelledby="rates-title">
      <div className="rates__head grid">
        <h2 className="rates__title h-xl" id="rates-title" data-split="lines">{title}</h2>
        <p className="rates__intro" data-reveal="up">{intro}</p>
      </div>

      <div className="rates__layout grid">
        <ol className="rates__ledger" aria-label="Typical system ranges">
          {rows.map((r, i) => {
            const isSelected = selected === i;
            return (
              <li key={r.name} className={`rate-row${isSelected ? ' is-picked' : ''}`}>
                <button
                  type="button"
                  className="rate-row__btn"
                  aria-pressed={isSelected}
                  onClick={() => setSelected(i)}
                >
                  <span className="rate-row__top">
                    <span className="rate-row__no recorded" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <span className="rate__name">{r.name}</span>
                    <span className="rate__price">{r.price}</span>
                  </span>
                  <span className="rate__note">{r.note}</span>
                  <span className="rate-row__tags recorded">
                    {r.inside.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <aside className="rates__copy" aria-label="Selected scope summary" aria-live="polite">
          <div className="record quote-copy">
            <p className="record__kind label">
              <span>Scope summary</span>
              <i>Copy</i>
            </p>
            <p className="quote-copy__name">{current.name}</p>
            <p className="quote-copy__price">{current.price}</p>
            <p className="quote-copy__note">{current.note}</p>
            <ul className="quote-copy__list recorded">
              {current.inside.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <p className="record__row recorded quote-copy__meta">
              <span>Fixed quote</span>
              <span>0 seat fee</span>
              <span>15m call</span>
            </p>
          </div>
          <div className="rates__action">
            <Button href={current.href} variant="copy" arrow="→">{current.cta}</Button>
          </div>
        </aside>
      </div>

      <div className="rates__always" data-reveal="up">
        <p className="rates__always-title label">{alwaysTitle}</p>
        <ul className="chapter__modules rates__always-list">
          {always.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
