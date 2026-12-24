import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import './foodbase.css';
import { restaurant } from '@/data/pages';
import { foodbase } from '@/data/foodbase';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { PageSchema } from '@/components/seo/PageSchema';
import { Button } from '@/components/site/Button';
import { Faq, NextPage } from '@/components/site/Page';
import { systemSchema } from '@/components/site/systemSchema';
import { FoodbaseDriver } from '@/components/site/foodbase/FoodbaseDriver';
import { Keep } from '@/components/site/foodbase/Keep';
import { Order } from '@/components/site/foodbase/Order';
import { Room } from '@/components/site/foodbase/Room';
import { SoldOut } from '@/components/site/foodbase/SoldOut';

export const metadata: Metadata = buildSiteMetadata({
  title: restaurant.meta.title,
  description: restaurant.meta.description,
  path: restaurant.path,
  image: { url: '/images/og/foodbase.png', width: 1200, height: 630, alt: 'Foodbase restaurant software: table bookings, online orders, kitchen display and POS billing' },
  keywords: [
    'foodbase restaurant system',
    'restaurant management software india',
    'commission free online food ordering',
    'kitchen display system kds india',
    'table reservation system restaurant',
    'cafe pos billing software',
  ],
});

const { hero, dishes, room, order, soldOut, delivery, owner, kinds, screens, start, next } = foodbase;
const demo = restaurant.demo!;
// How wide each plate on the hero table is shown, in the order of `dishes` (foodbase.css, .plate--…)
const PLATES = ['(min-width: 900px) 36vw, 62vw', '(min-width: 900px) 28vw, 58vw', '(min-width: 900px) 35vw, 62vw', '(min-width: 900px) 23vw, 46vw'];

/**
 * Foodbase, as one Saturday evening: the table laid, the room filling up, an order going to the kitchen, a dish
 * selling out, a bag leaving by the door, and the owner at home. DESIGN.md, "Foodbase".
 */
export default function RestaurantPage() {
  return (
    <div className="fb">
      <section className="fb-hero" data-tone="fb-red" aria-labelledby="page-title">
        <div className="fb-hero__table" aria-hidden="true">
          {dishes.map((d, i) => (
            <div className={`plate plate--${d.id}`} key={d.id} data-plate>
              <Image src={d.src} alt="" width={1100} height={1100} sizes={PLATES[i]} priority={i < 2} />
            </div>
          ))}
          <div className="plate plate--sticks" data-plate><Image src="/images/foodbase/chopsticks-rest.webp" alt="" width={1100} height={380} sizes="24vw" /></div>
        </div>
        <div className="fb-hero__copy wrap">
          <Image className="fb-hero__logo" src="/images/foodbase/logo-white.svg" alt="Foodbase" width={833} height={256} priority />
          <h1 className="fb-hero__title" id="page-title" data-split="lines" data-intro>{hero.title[0]}<br />{hero.title[1]}</h1>
          <p className="fb-hero__intro" data-reveal="up" data-intro data-delay="0.15">{hero.intro}</p>
          <div className="fb-hero__ctas" data-reveal="up" data-intro data-delay="0.25">
            <Button href="/contact" arrow="→">Book a call</Button>
            <Button href={demo.href} variant="ghost" arrow="↗" newTab>View demo</Button>
          </div>
        </div>
      </section>

      <section className="fb-room" id="tables" data-tone="fb-room" aria-labelledby="tables-title">
        <div className="wrap">
          <div className="fb-room__head">
            <h2 className="fb-title h-xl" id="tables-title" data-split="lines">{room.title}</h2>
            <p className="fb-intro" data-reveal="up">{room.intro}</p>
            <figure className="mail" data-mail>
              <div className="mail__card">
                <p className="mail__from">{room.email.from}</p>
                <p className="mail__subject">{room.email.subject}</p>
                <p>{room.email.text}</p>
                <p className="mail__link">{room.email.link}</p>
              </div>
              <figcaption>{room.email.note}</figcaption>
            </figure>
          </div>
          <Room />
        </div>
      </section>

      <section className="fb-order" id="kitchen" data-tone="fb-night" aria-labelledby="kitchen-title">
        <div className="wrap">
          <div className="fb-order__head">
            <h2 className="fb-title h-xl" id="kitchen-title" data-split="lines">{order.title}</h2>
            <p className="fb-intro" data-reveal="up">{order.intro}</p>
          </div>
          <Order />
        </div>
      </section>

      <section className="fb-sold" id="stock" data-tone="fb-rice" aria-labelledby="stock-title">
        <div className="fb-sold__head wrap">
          <h2 className="fb-title h-xl" id="stock-title" data-split="lines">{soldOut.title}</h2>
          <p className="fb-intro" data-reveal="up">{soldOut.intro}</p>
        </div>
        <SoldOut />
      </section>

      <section className="fb-out" id="delivery" data-tone="fb-orange" aria-labelledby="delivery-title">
        <div className="wrap">
          <div className="fb-out__top">
            <div className="fb-out__copy">
              <h2 className="fb-title h-xl" id="delivery-title" data-split="lines">{delivery.title}</h2>
              <p className="fb-intro" data-reveal="up">{delivery.intro}</p>
            </div>
            <div className="fb-out__bag" data-bag><Image src="/images/foodbase/paper-bag.webp" alt={delivery.bag} width={900} height={1000} sizes="(min-width: 900px) 32vw, (min-width: 600px) 50vw, 70vw" /></div>
            <Keep />
          </div>
          <dl className="fb-out__facts">
            {delivery.facts.map((f) => <div key={f.name} data-reveal="up"><dt>{f.name}</dt><dd>{f.line}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="fb-owner" id="owner" data-tone="fb-green" aria-labelledby="owner-title">
        <div className="wrap">
          <div className="fb-owner__top">
            <div>
              <h2 className="fb-title h-xl" id="owner-title" data-split="lines">{owner.title}</h2>
              <p className="fb-intro" data-reveal="up">{owner.intro}</p>
            </div>
            <ul className="pings" data-pings>
              {owner.pings.map((p) => (
                <li key={p.title} data-ping>
                  <span className="pings__app" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M21.3 3.6 2.9 10.7c-1.2.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.5c.2.6.1.9.8.9.5 0 .7-.2 1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.8c.3-1.3-.5-1.9-1.6-1.7Zm-12 9.8 9.3-5.9c.5-.3.9-.1.5.2l-7.9 7.2-.3 3.3-1.6-4.8Z" /></svg></span>
                  <p className="pings__title">{p.title}<span>{p.time}</span></p>
                  <p>{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <dl className="fb-owner__rest">
            {owner.rest.map((r) => <div key={r.name} data-reveal="up"><dt>{r.name}</dt><dd>{r.line}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="fb-who" id="restaurants" data-tone="fb-rice" aria-label={kinds.label}>
        <ul className="wrap">
          {kinds.lines.map((k) => (
            <li key={k.lead} data-reveal="up"><b>{k.lead}</b> <Image src={k.src} alt="" width={1100} height={1100} sizes="68px" /> {k.rest}</li>
          ))}
        </ul>
      </section>

      <section className="fb-real" id="demo" data-tone="paper" aria-labelledby="demo-title">
        <div className="wrap">
          <div className="fb-real__head">
            <h2 className="fb-title h-xl" id="demo-title" data-split="lines">{screens.title}</h2>
            <div className="fb-intro" data-reveal="up">
              <p>{screens.intro}</p>
              <Button href={demo.href} arrow="↗" newTab>{screens.cta}</Button>
            </div>
          </div>
          <ul className="caps">
            {demo.screens.map((s) => (
              <li key={s.name} data-reveal="up">
                <figure>
                  <span className="caps__frame"><Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="(min-width: 900px) 45vw, 92vw" /></span>
                  <figcaption>{s.name}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="fb-start" id="how" data-tone="fb-red" aria-labelledby="how-title">
        <div className="wrap">
          <div className="fb-start__side">
            <h2 className="fb-title h-xl" id="how-title" data-split="lines">{start.title}</h2>
            <p className="fb-start__price" data-reveal="up"><b>{start.price}</b> {start.priceNote}</p>
            <div className="fb-start__ctas" data-reveal="up">
              <Button href="/contact" arrow="→">Book a call</Button>
              <Link prefetch={false} href={start.priceLink.href}>{start.priceLink.label}</Link>
            </div>
          </div>
          <div className="fb-start__main">
            <ol className="fb-steps">
              {restaurant.steps.items.map((s) => <li key={s.name} data-reveal="up"><h3>{s.name}</h3><p>{s.line}</p></li>)}
            </ol>
            <div className="fb-fit" id="fit">
              <div><h3>{restaurant.fit.yesTitle}</h3><ul>{restaurant.fit.yes.map((x) => <li key={x}>{x}</li>)}</ul></div>
              <div><h3>{restaurant.fit.noTitle}</h3><ul>{restaurant.fit.no.map((x) => <li key={x}>{x}</li>)}</ul></div>
            </div>
          </div>
        </div>
      </section>

      <Faq title={restaurant.faq.title} note={restaurant.faq.note} items={restaurant.faq.items} />
      <NextPage {...next} />

      <PageSchema
        path={restaurant.path}
        title={restaurant.meta.title}
        description={restaurant.meta.description}
        crumbs={restaurant.hero.crumb}
        imageUrl="/images/og/foodbase.png"
        imageCaption="Foodbase restaurant software: table bookings, online orders, kitchen display and POS billing"
        dateModified="2026-12-24"
        speakableSelectors={['.fb-hero__title', '.fb-hero__intro', '.faq__a']}
        extra={systemSchema(restaurant)}
      />
      <FoodbaseDriver />
    </div>
  );
}
