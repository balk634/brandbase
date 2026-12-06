import { hero, lane, site } from '@/data/site';
import { Button } from './Button';
import { HeroDriver } from './HeroDriver';

// Lane start: three exchanges have already crossed (records below), two wait above.
const FRONT_START = 3;
const frontRank = (i: number) => {
  const r = (i - FRONT_START + lane.length) % lane.length;
  return r < 3 ? r : undefined;
};
const backSlot = (i: number) => {
  const s = (FRONT_START - 1 - i + lane.length) % lane.length;
  return s < 3 ? s : undefined;
};

function Title({ as: Tag, id }: { as: 'h1' | 'p'; id?: string }) {
  return (
    <Tag className="hero__title" id={id}>
      {hero.titleLines.map((line, i) => (
        <span className="ln" key={line}>
          <span>{line}</span>
          {i < hero.titleLines.length - 1 ? ' ' : null}
        </span>
      ))}
    </Tag>
  );
}

/**
 * The live counter. Above the line: front of house, where customers speak (Switzer, ink on light).
 * Below it: the back office, where the same things are recorded (JetBrains Mono, white on blue).
 * The headline is drawn twice at the same position: solid in front, outlined behind, so whatever
 * the counter passes over is redrawn. Scrolling raises the counter through the headline.
 */
export function Hero() {
  return (
    <section className="hero" id="counter" data-tone="front" data-where="The counter" aria-labelledby="hero-title">
      <div className="hero__stage" data-stage>
        <span className="hero__probe" data-probe aria-hidden="true" />

        <div className="hero__layer hero__layer--front" data-layer="front">
          <div className="hero__inner" data-inner>
            <div className="hero__titlebox">
              <p className="hero__kicker">{hero.kicker}</p>
              <Title as="h1" id="hero-title" />
            </div>
            <div className="lane lane--front" data-lane="front" aria-hidden="true">
              {lane.map((x, i) => (
                <div className="lane__item slip" key={i} data-i={i} data-r={frontRank(i)}>
                  <q>{x.said}</q>
                  <p className="slip__via label"><span>{x.kind}</span><span>{x.via}</span></p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="hero__layer hero__layer--back" data-layer="back">
          <div className="hero__inner" data-inner>
            <div className="hero__titlebox hero__echo" aria-hidden="true">
              <p className="hero__kicker" data-text={hero.kicker} />
              <Title as="p" />
            </div>
            <div className="hero__intro">
              <p>{hero.intro}</p>
              <div className="hero__ctas">
                <Button href={site.cta.href} variant="copy" arrow="→">{site.cta.label}</Button>
                <Button href={`/${hero.secondary.href}`} variant="ghost" onBack arrow="↓">{hero.secondary.label}</Button>
              </div>
            </div>
            <div className="lane lane--back" data-lane="back" aria-hidden="true">
              {lane.map((x, i) => (
                <div className="lane__item record" key={i} data-i={i} data-s={backSlot(i)}>
                  <p className="record__kind label"><span>{x.kind}</span><i>Copy</i></p>
                  <p className="record__row recorded">
                    {x.record.map((cell, j) => <span key={j}>{cell}</span>)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="hero__counter counter" data-counter>
          <p className="counter__sides label">
            <span><i className="tri tri--up" aria-hidden="true" />{hero.signage.front}</span>
            <span><i className="tri tri--down" aria-hidden="true" />{hero.signage.back}</span>
          </p>
          <p className="counter__cue label" data-cue aria-hidden="true">
            <span className="cue__arrow">↓</span>{hero.cue}
          </p>
          <div className="counter__token label">
            <span><span className="t-full">{hero.signage.serving} </span><b data-token>042</b></span>
            <button type="button" className="counter__pause" data-lane-toggle>
              <svg viewBox="0 0 10 10" aria-hidden="true" data-icon="pause"><rect x="1.5" y="1" width="2.4" height="8" /><rect x="6.1" y="1" width="2.4" height="8" /></svg>
              <svg viewBox="0 0 10 10" aria-hidden="true" data-icon="play" {...{ hidden: true }}><path d="M2 1l7 4-7 4z" /></svg>
              <span data-toggle-label>Pause</span>
              <span className="sr-only"> the counter animation</span>
            </button>
          </div>
        </div>

        <p className="sr-only">
          Illustration: customer requests arrive above the counter and pass below it as records. A WhatsApp
          message asking whether the doctor is in becomes token 042, waiting. A table request becomes a held
          reservation. A question about an order becomes a shipped entry.
        </p>
      </div>
      <HeroDriver />
    </section>
  );
}
