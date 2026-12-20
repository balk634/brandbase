import Link from 'next/link';
import { hero } from '@/data/site';
import { HeroDay } from './HeroDay';

/**
 * The homepage hero: a day at the counter. The countertop is a timeline of a business day in
 * Mumbai; the headline's last word, the product screen and the customer's words follow the time.
 * Below the counter, the blue back office, where the products sit as white slips.
 */
export function Hero() {
  return (
    <section className="hero" id="top" data-tone="front" aria-labelledby="hero-title">
      <div className="hero__front wrap">
        <HeroDay leadLines={hero.leadLines} title={hero.title} day={hero.day} />
      </div>

      <div className="hero__back wrap" data-tone="back">
        <h2 className="hero__label label">{hero.productsLabel}</h2>
        <ul className="hero__products">
          {hero.products.map((p) => (
            <li className="product" key={p.name}>
              <p className="product__for label">{p.forWho}</p>
              <h3 className="product__name">
                <Link prefetch={false} href={p.href}>{p.name}</Link>
              </h3>
              <p className="product__line">{p.line}</p>
              <p className="product__links">
                <Link prefetch={false} href={p.href} className="link">{p.linkLabel} →</Link>
                {'demo' in p && p.demo ? (
                  <a href={p.demo} className="link" target="_blank" rel="noopener">
                    Live demo ↗<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : null}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
