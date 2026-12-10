import Link from 'next/link';
import '@/app/(site)/pages.css';
import type { PageHero as PageHeroData } from '@/data/pages';
import { site } from '@/data/site';
import { Button } from './Button';

const two = (n: number) => String(n).padStart(2, '0');

/**
 * The inner-page header: the homepage counter, made small and still.
 * Above the countertop (front of house, light): crumbs, the h1 and a slip with what someone says.
 * Below it (back office, blue): the intro, the buttons and the pink carbon copy of that slip.
 * Motion (PagesDriver): the title rises with the page intro, the slip drops onto the counter,
 * then the carbon copy slides out from under it.
 */
export function PageHero({ hero, id }: { hero: PageHeroData; id?: string }) {
  const ctas = hero.ctas ?? [{ label: site.cta.label, href: site.cta.href, arrow: '→' as const }];
  const variant = hero.variant ?? 'default';
  return (
    <section className={`ph ph--${variant}`} id={id} aria-labelledby="page-title">
      <div className="ph__front wrap" data-tone="front" data-where={hero.where}>
        <nav className="ph__crumb recorded" aria-label="Breadcrumb">
          <ol>
            {hero.crumb.map((c, i) => (
              <li key={c.label}>
                {c.href ? <Link prefetch={false} className="link" href={c.href}>{c.label}</Link>
                  : <span aria-current={i === hero.crumb.length - 1 ? 'page' : undefined}>{c.label}</span>}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="ph__title" id="page-title" data-split="lines" data-intro>{hero.title}</h1>
        <div className="ph__slip slip" data-ph-slip aria-hidden="true">
          <q>{hero.slip.said}</q>
          <p className="slip__via label"><span>{hero.slip.kind}</span><span>{hero.slip.via}</span></p>
        </div>
      </div>

      <div className="ph__counter counter" aria-hidden="true">
        <p className="counter__sides label">
          <span><i className="tri tri--up" />Front of house</span>
          <span><i className="tri tri--down" />Back office</span>
        </p>
        <p className="counter__token label">
          <span><span className="t-full">{hero.token.label} </span><b>{hero.token.value}</b></span>
        </p>
      </div>

      <div className="ph__back wrap" data-tone="back" data-where={hero.where}>
        <div className="ph__record record" data-ph-record aria-hidden="true">
          <p className="record__kind label"><span>{hero.record.kind}</span><i>Copy</i></p>
          <p className="record__row recorded">{hero.record.row.map((c, i) => <span key={i}>{c}</span>)}</p>
        </div>
        <div className="ph__intro">
          <p data-reveal="up" data-intro data-delay="0.15">{hero.intro}</p>
          {hero.stages?.length ? (
            <ol className="ph__stages recorded" data-reveal="up" data-intro data-delay="0.2" aria-label="Flow stages">
              {hero.stages.map((s, i) => (
                <li key={s}><span>{two(i + 1)}</span>{s}</li>
              ))}
            </ol>
          ) : null}
          {hero.ledger?.length ? (
            <dl className="ph__ledger" data-reveal="up" data-intro data-delay="0.2">
              {hero.ledger.map((item) => (
                <div key={item.k}><dt className="label">{item.k}</dt><dd>{item.v}</dd></div>
              ))}
            </dl>
          ) : null}
          {ctas.length ? (
            <div className="ph__ctas" data-reveal="up" data-intro data-delay="0.25">
              {ctas.map((c, i) => (
                <Button key={c.href} href={c.href} variant={i === 0 ? 'copy' : 'ghost'} onBack={i > 0} arrow={c.arrow} newTab={/^https?:/.test(c.href)}>{c.label}</Button>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/** Tokens on a line, called in order as you scroll (SectionsDriver drives [data-steps]). */
export function Steps({
  items,
  variant = 'default',
  brackets,
}: {
  items: { name: string; line: string }[];
  variant?: 'default' | 'weeks' | 'cycle';
  brackets?: [string, string];
}) {
  return (
    <div className={`steps steps--${variant}`} data-steps style={{ '--n': items.length } as React.CSSProperties}>
      {brackets ? (
        <div className="steps__brackets label" aria-hidden="true">
          <span>{brackets[0]}</span>
          <span>{brackets[1]}</span>
        </div>
      ) : null}
      <span className="steps__track" aria-hidden="true"><span className="steps__fill" data-steps-fill /></span>
      <ol className="steps__list">
        {items.map((s, i) => (
          <li className="step" key={s.name} data-step={i}>
            <span className="step__token recorded" aria-hidden="true">{two(i + 1)}</span>
            <h3 className="step__name">{s.name}</h3>
            <p className="step__line">{s.line}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The FAQ block: sticky head on the left, native details on the right. Front ground. */
export function Faq({ title, note, items, id = 'questions' }: { title: string; note: string; items: { q: string; a: string }[]; id?: string }) {
  return (
    <section className="questions wrap" id={id} data-tone="front" data-where="Questions" aria-labelledby={`${id}-title`}>
      <div className="questions__body grid">
        <div className="questions__head">
          <h2 className="questions__title h-xl" id={`${id}-title`} data-split="lines">{title}</h2>
          <p className="questions__note" data-reveal="up">{note}</p>
          <a className="questions__phone link" href={site.phoneHref}>{site.phone}</a>
        </div>
        <div className="faq">
          {items.map((f) => (
            <details key={f.q} name={id}>
              <summary><span className="faq__q">{f.q}</span><span className="faq__x" aria-hidden="true" /></summary>
              <p className="faq__a">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function JsonLdScript({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

/** The hand-off to the next page: one huge link on the countertop. The label slides like a sign. */
export function NextCounter({ label, name, href }: { label: string; name: string; href: string }) {
  return (
    <section className="next" data-tone="counter" data-where={label} aria-label={label}>
      <Link prefetch={false} href={href} className="next__link wrap">
        <span className="next__label label"><i className="tri tri--up" aria-hidden="true" />{label}</span>
        <span className="next__name">{name}</span>
        <span className="next__go" aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
