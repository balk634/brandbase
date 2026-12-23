import '@/app/(site)/website-solutions/websites.css';
import type { SystemPage as Data } from '@/data/pages';
import { PageSchema } from '@/components/seo/PageSchema';
import { SwitchboardFigure } from '@/components/figures/switchboard/figure';
import { mono } from '@/app/(site)/website-solutions/mono';
import { Faq, NextPage } from '../Page';
import { systemSchema } from '../systemSchema';
import { PageHero, Screen, Steps } from './Parts';
import { PagesDriver } from './PagesDriver';
import { SectionsDriver } from './SectionsDriver';
import { EcommercePlatforms, StaticPlanTabs } from './SystemVariations';

const two = (n: number) => String(n).padStart(2, '0');

/** A website page, rendered from a SystemPage object in data/pages.ts. */
export function SystemPage({ data }: { data: Data }) {
  return (
    <div className={`old ${mono.variable}`}>
      <PageHero hero={data.hero} />
      <Day day={data.day} />
      <Inside modules={data.modules} />
      <Fit fit={data.fit} />
      <section className="process wrap" id="how" data-tone="blue" data-where="How it goes" aria-labelledby="how-title">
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
      <NextPage {...data.next} />
      <PageSchema
        path={data.path}
        title={data.meta.title}
        description={data.meta.description}
        crumbs={data.hero.crumb}
        imageUrl={data.modules.screen.src}
        extra={systemSchema(data)}
      />
      <SectionsDriver />
      <PagesDriver />
    </div>
  );
}

/** One job, step by step: a sprint clock (static), pairs (custom) or a sideways line (store). */
function Day({ day }: { day: Data['day'] }) {
  const variant = day.variant ?? 'sprint';

  if (variant === 'pipeline') {
    return (
      <section className="day day--pipeline" id="day" data-tone="blue" data-where={day.where ?? 'One order'} aria-labelledby="day-title" data-pipe>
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
      data-tone="blue"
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
          className="day__body grid"
          data-day=""
        >
          <div className="day__clock" aria-hidden="true">
            <span className="label">{day.clockLabel}</span>
            <b className="day__time" data-day-clock>{day.moments[0].clock}</b>
            <span className="sprint__track"><span className="sprint__fill" data-sprint-fill /></span>
          </div>

          <ol className="day__list">
            {day.moments.map((m, i) => (
              <li className="moment" key={i} data-moment={i} data-clock={m.clock}>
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

/** What's inside: plan tabs (static), an isometric figure (custom) or a platform switcher (store). */
function Inside({ modules }: { modules: Data['modules'] }) {
  const variant = modules.variant ?? 'grid';

  return (
    <section className={`inside wrap inside--${variant}`} id="inside" data-tone="paper" data-where="What’s inside" aria-labelledby="inside-title">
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
      ) : (
        <div className="inside__screen" data-reveal="clip">
          <Screen s={{ screen: modules.screen }} sizes="(min-width: 1024px) 80vw, 100vw" />
        </div>
      )}

      <ol className={`mods${variant === 'anatomy' || variant === 'plans' ? ' mods--two' : ''}`}>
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
    </section>
  );
}

/** Who it's for, on the countertop: a ticked list, and a list struck out in carbon pink. */
function Fit({ fit }: { fit: Data['fit'] }) {
  return (
    <section className="fit wrap" id="fit" data-tone="ink" data-where="Who it’s for" aria-labelledby="fit-title">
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
