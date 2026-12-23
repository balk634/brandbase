// Parts of the website pages' old template: page head, screen frame and steps.
// Only the three pages under /website-solutions use this folder. They get their own design later and
// the folder goes with it. Nothing outside it may import from it.
import Image from 'next/image';
import Link from 'next/link';
import type { PageHero as PageHeroData, Screen as ScreenData } from '@/data/pages';
import { site } from '@/data/site';
import { Button } from '../Button';

const two = (n: number) => String(n).padStart(2, '0');

/** The page head of the three website pages: title and a message on white, the intro and its record on blue. */
export function PageHero({ hero: h, id }: { hero: PageHeroData; id?: string }) {
  const hero = h as Required<PageHeroData>; // all three pages fill in every part
  const ctas = h.ctas ?? [{ label: site.cta.label, href: site.cta.href, arrow: '→' as const }];
  const variant = h.variant ?? 'default';
  return (
    <section className={`ph ph--${variant}`} id={id} aria-labelledby="page-title">
      <div className="ph__front wrap" data-tone="paper" data-where={hero.where}>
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
        <p className="counter__token label">
          <span><span className="t-full">{hero.token.label} </span><b>{hero.token.value}</b></span>
        </p>
      </div>

      <div className="ph__back wrap" data-tone="blue" data-where={hero.where}>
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
                <Button key={c.href} href={c.href} variant={i === 0 ? 'pink' : 'ghost'} onDark={i > 0} arrow={c.arrow} newTab={/^https?:/.test(c.href)}>{c.label}</Button>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function Screen({ s, sizes }: { s: { screen: ScreenData }; sizes: string }) {
  const ratio = { '--ratio': `${s.screen.width} / ${s.screen.height}` } as React.CSSProperties;
  return (
    <figure className="screen" style={ratio}>
      <div className="screen__frame">
        <Image
          src={s.screen.src}
          alt={s.screen.alt}
          width={s.screen.width}
          height={s.screen.height}
          sizes={sizes}
          loading="lazy"
        />
      </div>
      <figcaption className="screen__ledge recorded"><span>{s.screen.caption}</span></figcaption>
    </figure>
  );
}

/** Tokens on a line, called in order as you scroll (SectionsDriver drives [data-steps]). */
export function Steps({
  items,
  variant = 'default',
  brackets,
}: {
  items: { name: string; line: string }[];
  variant?: 'default' | 'weeks';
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
