import type { ReactNode } from 'react';
import type { PageHero } from '@/data/pages';
import { Go } from './Button';
import '@/app/(site)/studio.css';

/** Company and policy pages: the name of the document, what is in it, and the text at a readable width. */
export function LegalPage({ hero, summary, aside, next, children }: {
  hero: PageHero;
  summary?: ReactNode;
  aside?: ReactNode;
  next?: { label: string; name: string; href: string };
  children: ReactNode;
}) {
  return (
    <article className="lg" id="top" data-tone="white" aria-labelledby="page-title">
      <header className="lg__top wrap grid head">
        <h1 className="h-hero" id="page-title">{hero.title}</h1>
        <p className="lead">{hero.intro}</p>
      </header>
      {summary ? <div className="lg__sum wrap">{summary}</div> : null}
      <div className="lg__in wrap grid">
        {aside ? <aside>{aside}</aside> : null}
        <div className="lg__text">
          {children}
          {next ? <p className="lg__next">{next.label}: <Go href={next.href}>{next.name}</Go></p> : null}
        </div>
      </div>
    </article>
  );
}
