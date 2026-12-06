import type { ReactNode } from 'react';
import type { PageHero as PageHeroData } from '@/data/pages';
import { NextCounter, PageHero } from './Page';
import { SectionsDriver } from './SectionsDriver';
import { PagesDriver } from './PagesDriver';

/**
 * Shared layout for statutory & policy pages on light front ground.
 * Supports context-specific document variations (register card, sticky TOC, clause numbering).
 */
export function LegalPage({
  hero,
  where,
  variant = 'register',
  summary,
  aside,
  next,
  children,
}: {
  hero: PageHeroData;
  where: string;
  variant?: 'register' | 'toc' | 'clauses';
  summary?: ReactNode;
  aside?: ReactNode;
  next?: { label: string; name: string; href: string };
  children: ReactNode;
}) {
  return (
    <>
      <PageHero hero={hero} />
      <section className={`prose prose--${variant} wrap`} data-tone="front" data-where={where}>
        {summary ? <div className="prose__top grid">{summary}</div> : null}
        <div className="grid prose__grid">
          {variant === 'register' && aside ? <aside className="prose__aside">{aside}</aside> : null}
          <div className="prose__body">{children}</div>
          {variant !== 'register' && aside ? <aside className="prose__aside">{aside}</aside> : null}
        </div>
      </section>
      {next ? <NextCounter {...next} /> : null}
      <SectionsDriver />
      <PagesDriver />
    </>
  );
}
