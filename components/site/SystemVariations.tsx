'use client';

import { useId, useState } from 'react';

export type PlanOption = {
  id: string;
  label: string;
  billing: string;
  summary: string;
  details: string[];
};

/**
 * Interactive billing & ownership switcher for Premium Static Websites.
 * Uses semantic tab roles and zero layout-shifting state feedback.
 */
export function StaticPlanTabs({ options }: { options: PlanOption[] }) {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const current = options[active] ?? options[0];

  return (
    <div className="switcher">
      <div className="chips switcher__tabs" role="tablist" aria-label="Plan options">
        {options.map((opt, i) => (
          <button
            key={opt.id}
            id={`${baseId}-tab-${opt.id}`}
            type="button"
            role="tab"
            className="chip"
            aria-selected={active === i}
            aria-controls={`${baseId}-panel`}
            onClick={() => setActive(i)}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${current.id}`}
        className="switcher__panel slip"
      >
        <p className="switcher__tag label">{current.billing}</p>
        <p className="switcher__lead">{current.summary}</p>
        <ul className="switcher__points recorded">
          {current.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export type PlatformOption = {
  id: string;
  label: string;
  fit: string;
  note: string;
  highlights: string[];
};

/**
 * Platform comparison switcher for eCommerce Development.
 * Helps owners compare Shopify, WooCommerce and Headless Next.js fit without changing page flow.
 */
export function EcommercePlatforms({ platforms }: { platforms: PlatformOption[] }) {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const current = platforms[active] ?? platforms[0];

  return (
    <div className="switcher">
      <div className="chips switcher__tabs" role="tablist" aria-label="eCommerce platforms">
        {platforms.map((p, i) => (
          <button
            key={p.id}
            id={`${baseId}-plat-${p.id}`}
            type="button"
            role="tab"
            className="chip"
            aria-selected={active === i}
            aria-controls={`${baseId}-plat-panel`}
            onClick={() => setActive(i)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div
        id={`${baseId}-plat-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-plat-${current.id}`}
        className="switcher__panel slip"
      >
        <p className="switcher__tag label">{current.fit}</p>
        <p className="switcher__lead">{current.note}</p>
        <ul className="switcher__points recorded">
          {current.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
