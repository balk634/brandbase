import Image from 'next/image';
import Link from 'next/link';
import { behind, compare, faq, front, process, site, systems, turn, voices } from '@/data/site';
import { Button } from './Button';
import { SectionsDriver } from './SectionsDriver';

const two = (n: number) => String(n).padStart(2, '0');

/** 2 · Behind the counter: the notebook, struck through in carbon pink and rewritten. */
export function Behind() {
  return (
    <section className="behind wrap" id="behind" data-tone="back" data-where="Behind the counter" aria-labelledby="behind-title">
      <div className="grid">
        <h2 className="behind__title h-xl" id="behind-title" data-split="lines">{behind.title}</h2>
      </div>
      <ol className="behind__list">
        {behind.rows.map((row, i) => (
          <li className="behind__row" key={row.was} data-strike-row>
            <span className="behind__no recorded" aria-hidden="true">{two(i + 1)}</span>
            <p className="behind__was"><span className="strike" data-strike>{row.was}</span><span className="sr-only">, replaced by:</span></p>
            <p className="behind__now" data-now>{row.now}</p>
          </li>
        ))}
      </ol>
      <div className="grid">
        <p className="behind__close" data-reveal="up">{behind.close}</p>
      </div>
    </section>
  );
}

/** 3 · Systems: three counters. Chapters on the left, a sticky stage with a rail and the live screen. */
export function Systems() {
  return (
    <section className="systems wrap" id="systems" data-tone="back" data-where="Systems" aria-labelledby="systems-title">
      <div className="systems__head grid">
        <h2 className="systems__title h-xl" id="systems-title" data-split="lines">{systems.title}</h2>
        <p className="systems__intro" data-reveal="up">{systems.intro}</p>
      </div>
      <div className="systems__body grid" data-systems>
        <div className="systems__chapters">
          {systems.items.map((s, i) => (
            <article className="chapter" key={s.id} id={`system-${s.id}`} data-chapter={i} aria-labelledby={`system-${s.id}-name`}>
              <p className="chapter__index recorded" data-ch-part><b>{two(i + 1)}</b> of {two(systems.items.length)}</p>
              <h3 className="chapter__name" id={`system-${s.id}-name`} data-ch-part>{s.name}</h3>
              <p className="chapter__for" data-ch-part>{s.forWho}</p>
              <dl className="chapter__brief" data-ch-part>
                <div>
                  <dt className="recorded">What it is</dt>
                  <dd>{s.what}</dd>
                </div>
                <div>
                  <dt className="recorded">What it fixes</dt>
                  <dd>{s.solves}</dd>
                </div>
              </dl>
              <figure className="chapter__message" data-ch-part>
                <blockquote><p>{s.message}</p></blockquote>
                <figcaption className="recorded">{s.heardBy}</figcaption>
              </figure>
              <ul className="chapter__modules recorded" data-ch-part aria-label={`Inside the ${s.name.toLowerCase()} system`}>
                {s.modules.map((m) => <li key={m}>{m}</li>)}
              </ul>
              <div className="chapter__link" data-ch-part>
                <Button href={s.href} variant="ghost" onBack small>{s.linkLabel}</Button>
                {s.demo ? <Button href={s.demo} variant="ghost" onBack small arrow="↗" newTab>View demo</Button> : null}
              </div>
              <Screen s={s} sizes="(min-width: 768px) 80vw, 100vw" />
            </article>
          ))}
        </div>
        <div className="systems__stage" aria-hidden="true">
          <div className="rail">
            <span className="rail__track"><span className="rail__fill" data-rail-fill /></span>
            <ol className="rail__steps">
              {systems.items.map((s, i) => (
                <li key={s.id} className="rail__step" data-rail-step={i} data-state={i === 0 ? 'on' : undefined}>
                  <span className="rail__dot" />
                  <span className="rail__name" data-text={s.name} />
                </li>
              ))}
            </ol>
          </div>
          <div className="stage__screens">
            {systems.items.map((s, i) => (
              <Screen key={s.id} s={s} sizes="(min-width: 1280px) 52vw, 58vw" state={i === 0 ? 'active' : 'next'} stage />
            ))}
          </div>
        </div>
      </div>
      <SectionsDriver />
    </section>
  );
}

export function Screen({ s, sizes, state, stage }: { s: { screen: (typeof systems.items)[number]['screen'] }; sizes: string; state?: string; stage?: boolean }) {
  const ratio = { '--ratio': `${s.screen.width} / ${s.screen.height}` } as React.CSSProperties;
  return (
    <figure className="screen" data-state={state} data-screen style={ratio}>
      <div className="screen__frame">
        <Image
          src={s.screen.src}
          alt={stage ? '' : s.screen.alt}
          width={s.screen.width}
          height={s.screen.height}
          sizes={sizes}
          loading="lazy"
          fetchPriority={stage ? 'low' : undefined}
        />
      </div>
      {stage ? (
        // The stage is a decorative copy (aria-hidden): its caption lives in an attribute.
        <div className="screen__ledge recorded"><span data-text={s.screen.caption} /></div>
      ) : (
        <figcaption className="screen__ledge recorded"><span>{s.screen.caption}</span></figcaption>
      )}
    </figure>
  );
}

/** 4 · The turn: a statement band on the countertop. Back office above, front of house below. */
export function Turn() {
  return (
    <section className="turn" data-tone="counter" data-where="The counter" aria-label="From the back office to the front of house">
      <div className="turn__signs counter" aria-hidden="true">
        <p className="label"><i className="tri tri--up" />{turn.up}</p>
        <p className="label"><i className="tri tri--down" />{turn.down}</p>
      </div>
      <div className="wrap">
        <p className="turn__line" data-scrub-words>{turn.line}</p>
      </div>
    </section>
  );
}

/** 5 · Front of house: what customers see. Four panels that flood like a shop sign lighting up. */
export function Front() {
  return (
    <section className="front wrap" id="front" data-tone="front" data-where="Websites" aria-labelledby="front-title">
      <div className="front__head grid">
        <h2 className="front__title h-xl" id="front-title" data-split="lines">{front.title}</h2>
        <p className="front__intro" data-reveal="up">{front.intro}</p>
      </div>
      <ul className="offers" data-offers>
        {front.offers.map((o) => (
          <li className="offer" key={o.href}>
            <Link prefetch={false} href={o.href}>
              <h3 className="offer__name">{o.name}</h3>
              <p className="offer__line">{o.line}</p>
              <span className="offer__go" aria-hidden="true"><i>→</i></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** 6 · On the countertop: generic software, struck out row by row. */
export function Compare() {
  return (
    <section className="compare wrap" id="compare" data-tone="counter" data-where="Compare" aria-labelledby="compare-title">
      <div className="grid">
        <h2 className="compare__title h-xl" id="compare-title" data-split="lines">{compare.title}</h2>
      </div>
      <table className="compare__table">
        <caption className="sr-only">{compare.caption}</caption>
        <thead>
          <tr>
            <th scope="col"><span className="sr-only">Topic</span></th>
            <th scope="col" className="recorded">{compare.them}</th>
            <th scope="col" className="recorded">{compare.us}</th>
          </tr>
        </thead>
        <tbody>
          {compare.rows.map((r) => (
            <tr key={r.topic} data-compare-row>
              <th scope="row">{r.topic}</th>
              <td className="them" data-who={compare.them}><span className="strike" data-strike>{r.them}</span></td>
              <td className="us" data-who={compare.us} data-now>{r.us}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

/** 7 · How it goes: five tokens on one line, called in order. */
export function Process() {
  return (
    <section className="process wrap" id="process" data-tone="back" data-where="How it goes" aria-labelledby="process-title">
      <div className="grid">
        <h2 className="process__title h-xl" id="process-title" data-split="lines">{process.title}</h2>
      </div>
      <div className="steps" data-steps>
        <span className="steps__track" aria-hidden="true"><span className="steps__fill" data-steps-fill /></span>
        <ol className="steps__list">
          {process.steps.map((s, i) => (
            <li className="step" key={s.name} data-step={i}>
              <span className="step__token recorded" aria-hidden="true">{two(i + 1)}</span>
              <h3 className="step__name">{s.name}</h3>
              <p className="step__line">{s.line}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** 8 · Questions. Voices join this section only once a verified quote exists. */
export function Questions() {
  const verified = voices.items.filter((v) => !v.placeholder);
  return (
    <section className="questions wrap" id="questions" data-tone="front" data-where="Questions" aria-labelledby="faq-title">
      {verified.length ? (
        <div className="voices">
          <h2 className="h-l" data-split="lines">{voices.title}</h2>
          <ul className="voices__list">
            {verified.map((v) => (
              <li key={v.role}>
                <figure className="voice">
                  <blockquote><p>{v.quote}</p></blockquote>
                  <figcaption className="recorded">{v.role}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <div className="questions__body grid">
        <div className="questions__head">
          <h2 className="questions__title h-xl" id="faq-title" data-split="lines">{faq.title}</h2>
          <p className="questions__note" data-reveal="up">{faq.note}</p>
          <a className="questions__phone link" href={site.phoneHref}>{site.phone}</a>
        </div>
        <div className="faq">
          {faq.items.map((f) => (
            <details key={f.q} name="faq">
              <summary><span className="faq__q">{f.q}</span><span className="faq__x" aria-hidden="true" /></summary>
              <p className="faq__a">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
