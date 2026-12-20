import type { SystemPage as Data } from '@/data/pages';
import { Faq, NextCounter, PageHero, Steps } from './Page';
import { Screen } from './Sections';
import { DemoScreens } from './DemoScreens';
import { SectionsDriver } from './SectionsDriver';
import { PagesDriver } from './PagesDriver';
import { EcommercePlatforms, StaticPlanTabs } from './SystemVariations';
import { SwitchboardFigure } from '@/components/figures/switchboard/figure';
import { PageSchema } from '@/components/seo/PageSchema';
import { site } from '@/data/site';

const two = (n: number) => String(n).padStart(2, '0');

/**
 * A service page rendered from a SystemPage object in data/pages.ts. Grounds alternate reliably:
 *   hero (front over back) → day (back) → inside (front) → fit (counter) → how (back) → faq (front) → next (counter)
 * Inside that shared grammar, each section switches layout variant based on page context.
 */
export function SystemPage({ data }: { data: Data }) {
  const baseUrl = site.url.replace(/\/+$/, '');
  const pageUrl = `${baseUrl}${data.path}`;

  const offerItems =
    data.modules.planOptions?.map((p) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: p.label,
        description: p.summary,
      },
    })) ??
    data.modules.platforms?.map((p) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: p.label,
        description: p.note,
      },
    })) ??
    data.modules.items.map((m) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: m.name,
        description: m.line,
      },
    }));

  const serviceNode: Record<string, unknown> = {
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: data.hero.where,
    description: data.meta.description,
    url: pageUrl,
    provider: { '@id': `${baseUrl}/#organization` },
    areaServed: [{ '@type': 'Country', name: 'India' }, 'Worldwide'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${data.hero.where} Modules & Plans`,
      itemListElement: offerItems,
    },
  };

  // Products with their own name, demo and price range. Prices match the pricing page.
  const products: Record<string, { name: string; sub: string; os: string; demo?: string; audience: string; min: number; max?: number }> = {
    '/medbase': { name: 'MedBase', sub: 'Clinic Management Software', os: 'Web, Android, iOS', demo: 'https://medbase.brandbase.in', audience: 'General, dental and skin clinics', min: 18000, max: 32000 },
    '/foodbase': { name: 'Foodbase', sub: 'Restaurant Management & POS Software', os: 'Web', demo: 'https://foodbase.brandbase.in', audience: 'Restaurants, cafés, cloud kitchens and bakeries', min: 18000, max: 30000 },
    '/custom-systems': { name: 'BrandBase custom systems', sub: 'Custom Business Software, CRM and B2B Portals', os: 'Web', audience: 'Businesses that need software built around their own workflow', min: 15000 },
  };
  const product = products[data.path];
  const screenshots = (data.demo?.screens.filter((x) => !x.placeholder) ?? [data.modules.screen]).map((x) => ({
    '@type': 'ImageObject',
    url: `${baseUrl}${x.src}`,
    caption: x.caption,
    description: x.alt,
    width: x.width,
    height: x.height,
  }));

  const softwareNode: Record<string, unknown> | null = product
    ? {
        '@type': 'SoftwareApplication',
        '@id': `${pageUrl}#software`,
        name: product.name,
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: product.sub,
        operatingSystem: product.os,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        ...(product.demo ? { sameAs: product.demo } : {}),
        description: data.meta.description,
        inLanguage: 'en-IN',
        featureList: data.modules.items.map((m) => `${m.name}: ${m.line}`),
        screenshot: screenshots,
        image: screenshots[0]?.url,
        audience: { '@type': 'BusinessAudience', audienceType: product.audience },
        countriesSupported: 'IN',
        provider: { '@id': `${baseUrl}/#organization` },
        publisher: { '@id': `${baseUrl}/#organization` },
        offers: {
          '@type': 'Offer',
          url: `${baseUrl}/contact`,
          priceCurrency: 'INR',
          price: String(product.min),
          availability: 'https://schema.org/InStock',
          seller: { '@id': `${baseUrl}/#organization` },
          priceSpecification: {
            '@type': 'PriceSpecification',
            minPrice: product.min,
            ...(product.max ? { maxPrice: product.max } : {}),
            priceCurrency: 'INR',
          },
        },
      }
    : null;

  const faqNode: Record<string, unknown> = {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: data.faq.items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <PageHero hero={data.hero} />
      <Day day={data.day} />
      <Inside modules={data.modules} />
      {data.demo ? <DemoScreens demo={data.demo} /> : null}
      <Fit fit={data.fit} />
      <section className="process wrap" id="how" data-tone="back" data-where="How it goes" aria-labelledby="how-title">
        <div className="grid how__head">
          <h2 className="process__title h-xl how__title" id="how-title" data-split="lines">{data.steps.title}</h2>
          <dl className="facts recorded" data-reveal="up">
            {data.steps.facts.map((f) => (
              <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>
            ))}
          </dl>
        </div>
        <Steps items={data.steps.items} variant={data.steps.variant} brackets={data.steps.brackets} />
      </section>
      <Faq title={data.faq.title} note={data.faq.note} items={data.faq.items} />
      <NextCounter {...data.next} />
      <PageSchema
        path={data.path}
        title={data.meta.title}
        description={data.meta.description}
        crumbs={data.hero.crumb}
        imageUrl={data.modules.screen.src}
        extra={[serviceNode, ...(softwareNode ? [softwareNode] : []), faqNode]}
      />
      <SectionsDriver />
      <PagesDriver />
    </>
  );
}

/**
 * The signature #day section on the blue back-office field, rendered according to page context:
 * - clock (Clinic): sticky clinic clock + patient visit stream
 * - pass (Restaurant): sticky live pass status matrix + side-by-side guest/KOT chits
 * - sprint (Static sites): stopwatch timer + scrubbed vertical progress thread
 * - wiring (Custom web): two-column front-action <-> back-office record pairs
 * - pipeline (eCommerce): horizontal pinned order conveyor on desktop, snap scroller on phones
 * - calendar (Brand mgmt): 30-day calendar board linked to staggered monthly moments
 */
function Day({ day }: { day: Data['day'] }) {
  const variant = day.variant ?? 'clock';

  if (variant === 'pipeline') {
    return (
      <section className="day day--pipeline" id="day" data-tone="back" data-where={day.where ?? 'One order'} aria-labelledby="day-title" data-pipe>
        <div className="wrap pipe__top">
          <div className="day__head grid">
            <h2 className="day__title h-xl" id="day-title" data-split="lines">{day.title}</h2>
            <div className="pipe__meta">
              <p className="day__intro" data-reveal="up">{day.intro}</p>
              <p className="pipe__counter recorded" aria-hidden="true">
                <span className="label">{day.clockLabel}</span>
                <b data-pipe-stage>01 / {two(day.moments.length)}</b>
              </p>
            </div>
          </div>
        </div>

        <div className="pipe__viewport" data-pipe-viewport tabIndex={0} role="region" aria-label={day.title}>
          <ol className="pipe__track" data-pipe-track>
            {day.moments.map((m, i) => (
              <li className="pipe__item" key={m.title} data-pipe-item={i}>
                <p className="moment__time recorded">
                  <span>{two(i + 1)}</span>
                  <span>{m.time}</span>
                </p>
                <h3 className="pipe__title">{m.title}</h3>
                <figure className="moment__heard">
                  <blockquote><p>{m.heard.text}</p></blockquote>
                  <figcaption className="recorded">{m.heard.by}</figcaption>
                </figure>
                <span className="moment__edge" aria-hidden="true" />
                <div className="moment__record record">
                  <p className="record__kind label"><span>{m.record.kind}</span><i>Copy</i></p>
                  <p className="record__row recorded">{m.record.row.map((c, j) => <span key={j}>{c}</span>)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="wrap pipe__foot" aria-hidden="true">
          <span className="pipe__bar"><span data-pipe-bar /></span>
        </div>
      </section>
    );
  }

  return (
    <section
      className={`day wrap day--${variant}`}
      id="day"
      data-tone="back"
      data-where={day.where ?? 'One visit'}
      aria-labelledby="day-title"
    >
      <div className="day__head grid">
        <h2 className="day__title h-xl" id="day-title" data-split="lines">{day.title}</h2>
        <p className="day__intro" data-reveal="up">{day.intro}</p>
      </div>

      {variant === 'wiring' ? (
        <ol className="wiring__list">
          {day.moments.map((m, i) => (
            <li className="wiring__row grid" key={m.title} data-moment={i}>
              <div className="wiring__head">
                <p className="moment__time recorded"><span>{two(i + 1)}</span>{m.time}</p>
                <h3 className="moment__title">{m.title}</h3>
              </div>
              <div className="wiring__front">
                <figure className="moment__heard">
                  <blockquote><p>{m.heard.text}</p></blockquote>
                  <figcaption className="recorded">{m.heard.by}</figcaption>
                </figure>
              </div>
              <div className="wiring__bridge" aria-hidden="true">
                <span className="wiring__dot" />
                <span className="wiring__line" />
                <span className="wiring__dot wiring__dot--end" />
              </div>
              <div className="wiring__back">
                <div className="moment__record record">
                  <p className="record__kind label"><span>{m.record.kind}</span><i>Copy</i></p>
                  <p className="record__row recorded">{m.record.row.map((c, j) => <span key={j}>{c}</span>)}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <div
          className={`day__body grid${variant === 'calendar' ? ' day__body--calendar' : ''}`}
          data-day={variant === 'clock' || variant === 'sprint' ? '' : undefined}
          data-pass={variant === 'pass' ? '' : undefined}
          data-cal={variant === 'calendar' ? '' : undefined}
        >
          {variant === 'pass' ? (
            <aside className="pass__board" aria-hidden="true">
              <p className="label pass__heading">{day.clockLabel}</p>
              <ol className="pass__rows">
                {day.moments.map((m, i) => (
                  <li key={m.time} data-pass-item={i} data-on={i === 0 ? '' : undefined}>
                    <span className="recorded">{m.clock}</span>
                    <span className="pass__stage">{m.record.kind}</span>
                    <span className="recorded pass__state">{m.record.row[2]}</span>
                  </li>
                ))}
              </ol>
            </aside>
          ) : variant === 'calendar' ? (
            <aside className="cal__board" aria-hidden="true">
              <p className="label cal__heading">{day.clockLabel}</p>
              <ol className="cal__grid recorded">
                {Array.from({ length: 30 }, (_, idx) => {
                  const dayNum = idx + 1;
                  const marks = day.moments.reduce<number[]>((acc, m, mi) => (m.dayNumber === dayNum ? [...acc, mi] : acc), []);
                  return (
                    <li
                      key={dayNum}
                      className={`cal__cell${marks.length ? ' cal__cell--mark' : ''}`}
                      data-cal-day={marks.length ? marks.join(',') : undefined}
                      data-on={marks.includes(0) ? '' : undefined}
                    >
                      {two(dayNum)}
                    </li>
                  );
                })}
              </ol>
              <p className="cal__legend recorded" data-cal-note>{day.moments[0].time}</p>
            </aside>
          ) : (
            <div className="day__clock" aria-hidden="true">
              <span className="label">{day.clockLabel}</span>
              <b className="day__time" data-day-clock>{day.moments[0].clock}</b>
              {variant === 'sprint' ? (
                <span className="sprint__track"><span className="sprint__fill" data-sprint-fill /></span>
              ) : (
                <span className="day__ticks">
                  {day.moments.map((_, i) => <i key={i} data-day-tick={i} data-on={i === 0 ? '' : undefined} />)}
                </span>
              )}
            </div>
          )}

          <ol className={`day__list${variant === 'calendar' ? ' cal__moments' : ''}`}>
            {day.moments.map((m, i) => (
              <li className="moment" key={i} data-moment={i} data-clock={m.clock} data-cal-label={m.time}>
                <p className="moment__time recorded"><span>{two(i + 1)}</span>{m.time}</p>
                <h3 className="moment__title">{m.title}</h3>
                <div className="moment__pair">
                  <figure className="moment__heard">
                    <blockquote><p>{m.heard.text}</p></blockquote>
                    <figcaption className="recorded">{m.heard.by}</figcaption>
                  </figure>
                  <span className="moment__edge" aria-hidden="true" />
                  <div className="moment__record record">
                    <p className="record__kind label"><span>{m.record.kind}</span><i>Copy</i></p>
                    <p className="record__row recorded">{m.record.row.map((c, j) => <span key={j}>{c}</span>)}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}

/**
 * What's inside (#inside, front light ground):
 * - grid (Clinic): full-width screen + 3x2 grid + 4 trade columns
 * - split (Restaurant): sticky screen + kitchen types left, numbered 6-row ledger right
 * - plans (Static sites): asymmetric screen + interactive billing tabs, then 2x3 deliverables + trade cards
 * - anatomy (Custom web): interactive Anatomy isometric Switchboard + Lumen screen side-by-side, then 2-col specs
 * - catalog (eCommerce): Caelum screen + interactive platform switcher, then 3x2 grid + catalog fits
 * - editorial (Brand mgmt): framed Baaroq showcase beside 3 monthly beats, then 2-col checklist + business fits
 */
function Inside({ modules }: { modules: Data['modules'] }) {
  const variant = modules.variant ?? 'grid';

  return (
    <section className={`inside wrap inside--${variant}`} id="inside" data-tone="front" data-where="What’s inside" aria-labelledby="inside-title">
      <div className="inside__head grid">
        <h2 className="inside__title h-xl" id="inside-title" data-split="lines">{modules.title}</h2>
        <p className="inside__intro" data-reveal="up">{modules.intro}</p>
      </div>

      {variant === 'anatomy' ? (
        <div className="inside__showcase grid">
          <div className="inside__figure" data-reveal="clip">
            <SwitchboardFigure />
          </div>
          <div className="inside__aside" data-reveal="clip" data-delay="0.1">
            <Screen s={{ screen: modules.screen }} sizes="(min-width: 1024px) 38vw, 100vw" />
          </div>
        </div>
      ) : variant === 'plans' && modules.planOptions ? (
        <div className="inside__pair grid">
          <div className="inside__screen-col" data-reveal="clip">
            <Screen s={{ screen: modules.screen }} sizes="(min-width: 1024px) 52vw, 100vw" />
          </div>
          <div className="inside__tool-col" data-reveal="up">
            <StaticPlanTabs options={modules.planOptions} />
          </div>
        </div>
      ) : variant === 'catalog' && modules.platforms ? (
        <div className="inside__pair grid">
          <div className="inside__screen-col" data-reveal="clip">
            <Screen s={{ screen: modules.screen }} sizes="(min-width: 1024px) 52vw, 100vw" />
          </div>
          <div className="inside__tool-col" data-reveal="up">
            <EcommercePlatforms platforms={modules.platforms} />
          </div>
        </div>
      ) : variant === 'split' ? (
        <div className="inside__split grid">
          <div className="inside__sticky">
            <div data-reveal="clip">
              <Screen s={{ screen: modules.screen }} sizes="(min-width: 1024px) 44vw, 100vw" />
            </div>
            <div className="fitted fitted--compact">
              <p className="fitted__title label">{modules.fitted.title}</p>
              <ul className="fitted__list fitted__list--two">
                {modules.fitted.items.map((f) => (
                  <li key={f.name}><span className="fitted__name">{f.name}</span><span className="fitted__line recorded">{f.line}</span></li>
                ))}
              </ul>
            </div>
          </div>
          <ol className="mods mods--ledger">
            {modules.items.map((m, i) => (
              <li className="mod" key={m.name} data-reveal="up" data-delay={String((i % 3) * 0.05)}>
                <span className="mod__no recorded" aria-hidden="true">{two(i + 1)}</span>
                <h3 className="mod__name">{m.name}</h3>
                <p className="mod__line">{m.line}</p>
                <ul className="mod__inside recorded">{m.inside.map((x) => <li key={x}>{x}</li>)}</ul>
              </li>
            ))}
          </ol>
        </div>
      ) : variant === 'editorial' ? (
        <div className="inside__pair inside__pair--ed grid">
          <div className="inside__screen-col" data-reveal="clip">
            <Screen s={{ screen: modules.screen }} sizes="(min-width: 1024px) 54vw, 100vw" />
          </div>
          {modules.cadence ? (
            <div className="cadence slip" data-reveal="up">
              <p className="label cadence__title">{modules.cadence.title}</p>
              <ol className="cadence__rows">
                {modules.cadence.rows.map((r, i) => (
                  <li key={r.k}>
                    <span className="recorded cadence__k">{two(i + 1)} · {r.k}</span>
                    <span className="cadence__v">{r.v}</span>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
        </div>
      ) : (
        <div className="inside__screen" data-reveal="clip">
          <Screen s={{ screen: modules.screen }} sizes="(min-width: 1024px) 80vw, 100vw" />
        </div>
      )}

      {variant !== 'split' ? (
        <>
          <ol className={`mods${variant === 'anatomy' || variant === 'plans' ? ' mods--two' : ''}${variant === 'editorial' ? ' mods--editorial' : ''}`}>
            {modules.items.map((m, i) => (
              <li className="mod" key={m.name} data-reveal="up" data-delay={String((i % 3) * 0.06)}>
                <span className="mod__no recorded" aria-hidden="true">{two(i + 1)}</span>
                <h3 className="mod__name">{m.name}</h3>
                <p className="mod__line">{m.line}</p>
                <ul className="mod__inside recorded">{m.inside.map((x) => <li key={x}>{x}</li>)}</ul>
              </li>
            ))}
          </ol>
          <div className="fitted">
            <p className="fitted__title label">{modules.fitted.title}</p>
            <ul className="fitted__list">
              {modules.fitted.items.map((f) => (
                <li key={f.name}><span className="fitted__name">{f.name}</span><span className="fitted__line recorded">{f.line}</span></li>
              ))}
            </ul>
          </div>
        </>
      ) : null}
    </section>
  );
}

/** Who it's for, on the countertop: a ticked list, and a list struck out in carbon pink. */
function Fit({ fit }: { fit: Data['fit'] }) {
  return (
    <section className="fit wrap" id="fit" data-tone="counter" data-where="Who it’s for" aria-labelledby="fit-title">
      <div className="grid">
        <h2 className="fit__title h-xl" id="fit-title" data-split="lines">{fit.title}</h2>
      </div>
      <div className="fit__cols grid">
        <div className="fit__col">
          <p className="fit__head label"><i className="tri tri--up" aria-hidden="true" />{fit.yesTitle}</p>
          <ul className="fit__yes">{fit.yes.map((y) => <li key={y} data-reveal="up">{y}</li>)}</ul>
        </div>
        <div className="fit__col">
          <p className="fit__head label"><i className="tri tri--down" aria-hidden="true" />{fit.noTitle}</p>
          <ul className="fit__no">
            {fit.no.map((n) => (
              <li key={n} data-strike-row><span className="strike" data-strike>{n}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
