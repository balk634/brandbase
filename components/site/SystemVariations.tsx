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
 * Renders all panels in SSR HTML (inactive ones marked hidden) so crawlers and AI parsers read every plan.
 */
export function StaticPlanTabs({ options }: { options: PlanOption[] }) {
  const [active, setActive] = useState(0);
  const baseId = useId();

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
            aria-controls={`${baseId}-panel-${opt.id}`}
            onClick={() => setActive(i)}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {options.map((opt, i) => (
        <div
          key={opt.id}
          id={`${baseId}-panel-${opt.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${opt.id}`}
          hidden={active !== i}
          className="switcher__panel slip"
        >
          <p className="switcher__tag label">{opt.billing}</p>
          <p className="switcher__lead">{opt.summary}</p>
          <ul className="switcher__points recorded">
            {opt.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      ))}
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
 * Renders all platforms in SSR HTML (inactive ones marked hidden) so crawlers and AI parsers read every option.
 */
export function EcommercePlatforms({ platforms }: { platforms: PlatformOption[] }) {
  const [active, setActive] = useState(0);
  const baseId = useId();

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
            aria-controls={`${baseId}-plat-panel-${p.id}`}
            onClick={() => setActive(i)}
          >
            {p.label}
          </button>
        ))}
      </div>

      {platforms.map((p, i) => (
        <div
          key={p.id}
          id={`${baseId}-plat-panel-${p.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-plat-${p.id}`}
          hidden={active !== i}
          className="switcher__panel slip"
        >
          <p className="switcher__tag label">{p.fit}</p>
          <p className="switcher__lead">{p.note}</p>
          <ul className="switcher__points recorded">
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
