import type { Metadata } from 'next';
import Image from 'next/image';
import '../shared.css';
import './store.css';
import { ecommerce } from '@/data/pages';
import { work } from '@/data/site';
import { storePage } from '@/data/websites';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { PageSchema } from '@/components/seo/PageSchema';
import { Button, Go } from '@/components/site/Button';
import { Faq, NextPage } from '@/components/site/Page';
import { systemSchema } from '@/components/site/systemSchema';
import { Checkout } from '@/components/site/websites/Checkout';
import { Month } from '@/components/site/websites/Month';
import { Fit, Included } from '@/components/site/websites/Shared';
import { Shop } from '@/components/site/websites/Shop';
import { Stock } from '@/components/site/websites/Stock';
import { StoreDriver } from '@/components/site/websites/StoreDriver';

export const metadata: Metadata = buildSiteMetadata({
  title: ecommerce.meta.title,
  description: ecommerce.meta.description,
  path: ecommerce.path,
  image: { url: '/images/og/ecommerce.png', width: 1200, height: 630, alt: 'BrandBase eCommerce development' },
  keywords: [
    'ecommerce development india',
    'shopify store development mumbai',
    'headless next.js ecommerce',
    'woocommerce development india',
    'upi checkout ecommerce store',
  ],
});

const { hero, checkout, packing, stock, platforms, month, how, inside, real, next } = storePage;
const caelum = work.find((w) => w.name === real.work)!;

/** One order, from the shelf to the next one: a small soap shop you can buy from. DESIGN.md, "Website pages". */
export default function EcommercePage() {
  return (
    <div className="st">
      <section className="st-hero" data-subject="websites" data-tone="mint" aria-labelledby="page-title">
        <div className="st-hero__copy">
          <h1 className="h-hero" id="page-title" data-split="lines" data-intro>{hero.title}</h1>
          <p className="st-hero__intro" data-reveal="up" data-intro data-delay="0.15">{hero.intro}</p>
          <div className="btns" data-reveal="up" data-intro data-delay="0.25">
            <Button href="/contact" arrow="→">Book a call</Button>
            <Button href={hero.more.href} variant="ghost" arrow="↓">{hero.more.label}</Button>
          </div>
          <p className="wb-note">{hero.note}</p>
        </div>
        <Shop />
      </section>

      <section className="st-check" id="checkout" data-tone="st-lather" aria-labelledby="check-title">
        <div className="wrap st-check__in">
          <div>
            <h2 className="h-xl" id="check-title" data-split="lines">{checkout.title}</h2>
            <ul className="st-pairs">
              {checkout.pairs.map((p) => <li key={p.bad}><p className="st-pairs__bad"><s>{p.bad}</s></p><p className="st-pairs__good">{p.good}</p></li>)}
            </ul>
          </div>
          <Checkout />
        </div>
      </section>

      <section className="st-pack" data-packing data-tone="mint" aria-labelledby="pack-title">
        <div className="st-pack__stage">
          <div className="wrap st-pack__in">
            <h2 className="h-xl" id="pack-title" data-split="lines">{packing.title}</h2>
            <div className="st-pack__pic">
              <Image src={packing.still.src} alt={packing.alt} width={packing.still.width} height={packing.still.height} sizes="(min-width: 900px) 46vw, 88vw" />
              <canvas width={720} height={720} aria-hidden="true" />
            </div>
            <ol className="st-pack__steps">
              {packing.steps.map((s) => <li key={s.name} data-step data-on=""><h3>{s.name}</h3><p>{s.line}</p></li>)}
            </ol>
          </div>
        </div>
      </section>

      <section className="st-shelves" id="stock" data-tone="st-leaf" aria-labelledby="stock-title">
        <div className="wrap">
          <div className="grid head">
            <h2 className="h-xl" id="stock-title" data-split="lines">{stock.title}</h2>
            <p data-reveal="up">{stock.intro}</p>
          </div>
        </div>
        <Stock />
      </section>

      <section className="st-plat" id="platforms" data-tone="white" aria-labelledby="plat-title">
        <div className="wrap">
          <h2 className="h-xl" id="plat-title" data-split="lines">{platforms.title}</h2>
          <ul>
            {platforms.items.map((p) => (
              <li key={p.id} data-reveal="up"><p className="st-plat__when">{p.when}</p><div><h3>{p.answer}</h3><p>{p.line}</p></div></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="st-later" id="after" data-tone="st-plum" aria-labelledby="month-title">
        <div className="wrap">
          <div className="grid head">
            <h2 className="h-xl" id="month-title" data-split="lines">{month.title}</h2>
            <p data-reveal="up">{month.intro}</p>
          </div>
          <Month />
        </div>
      </section>

      <section className="st-how" id="how" data-tone="st-coral" aria-labelledby="how-title">
        <div className="wrap">
          <div className="grid head">
            <h2 className="h-xl" id="how-title" data-split="lines">{how.title}</h2>
            <p data-reveal="up">{how.intro}</p>
          </div>
          <ol className="st-weeks" aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <li key={i} data-maybe={i > 3 || undefined}>{i + 1}</li>)}</ol>
          <ol className="st-steps">
            {ecommerce.steps.items.map((s) => <li key={s.name} data-reveal="up"><h3>{s.name}</h3><p>{s.line}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="st-real" id="work" data-tone="ink" aria-labelledby="work-title">
        <div className="wrap st-real__in">
          <div>
            <h2 className="h-xl" id="work-title" data-split="lines">{real.title}</h2>
            <p>{real.line}</p>
            <Go href={caelum.url} newTab>{real.link}</Go>
          </div>
          <span className="phone"><span className="phone__screen"><Image src={caelum.phone!} alt="Caelum’s site on a phone, with a button to order" width={520} height={3333} sizes="(min-width: 900px) 24vw, 60vw" /></span></span>
        </div>
      </section>

      <Included title={inside.title} items={ecommerce.modules.items} />
      <Fit fit={ecommerce.fit} />
      <Faq title={ecommerce.faq.title} note={ecommerce.faq.note} items={ecommerce.faq.items} />
      <NextPage {...next} />

      <PageSchema
        path={ecommerce.path}
        title={ecommerce.meta.title}
        description={ecommerce.meta.description}
        crumbs={ecommerce.hero.crumb}
        imageUrl="/images/og/ecommerce.png"
        imageCaption="BrandBase eCommerce development: Shopify, WooCommerce and headless Next.js stores"
        dateModified="2026-12-24"
        speakableSelectors={['.h-hero', '.st-hero__intro', '.faq__a']}
        extra={systemSchema(ecommerce)}
      />
      <StoreDriver />
    </div>
  );
}
