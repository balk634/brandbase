import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import './medbase.css';
import { clinic } from '@/data/pages';
import { medbase } from '@/data/medbase';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { PageSchema } from '@/components/seo/PageSchema';
import { Button } from '@/components/site/Button';
import { Faq, NextPage } from '@/components/site/Page';
import { systemSchema } from '@/components/site/systemSchema';
import { MedbaseDriver } from '@/components/site/medbase/MedbaseDriver';
import { Phones } from '@/components/site/medbase/Phones';
import { Queue } from '@/components/site/medbase/Queue';
import { Status } from '@/components/site/medbase/Status';
import { Visit } from '@/components/site/medbase/Visit';

export const metadata: Metadata = buildSiteMetadata({
  title: clinic.meta.title,
  description: clinic.meta.description,
  path: clinic.path,
  image: { url: '/images/og/medbase.png', width: 1200, height: 630, alt: 'MedBase clinic management software: live queue, visit records, billing and WhatsApp recalls' },
  keywords: [
    'medbase clinic management system',
    'clinic management software india',
    'dental clinic software',
    'skin clinic software',
    'patient queue management system',
    'whatsapp clinic appointment reminders',
    'clinic billing and pharmacy stock software',
    'dental tooth chart software',
    'patient portal for clinics',
    'clinic invoice and prescription software',
  ],
});

const { hero, queue, booking, home, kinds, rest, screens, start, next } = medbase;
const demo = clinic.demo!;

/**
 * MedBase, in the order a patient meets it. The queue in the hero has three colours (waiting, with the doctor,
 * checkout) and the page keeps them: each part of the visit sits on its own colour. DESIGN.md, "MedBase".
 */
export default function MedbasePage() {
  return (
    <div className="mb">
      <section className="mb-hero" data-tone="mb-white" aria-labelledby="page-title">
        <div className="mb-hero__top wrap">
          <Image className="mb-hero__logo" src="/images/medbase/logo.svg" alt="MedBase Health OS" width={1746} height={256} priority />
          <h1 className="mb-hero__title" id="page-title" data-split="lines" data-intro>{hero.title[0]}<br />{hero.title[1]}</h1>
          <p className="mb-hero__intro" data-reveal="up" data-intro data-delay="0.15">{hero.intro}</p>
          <div className="mb-hero__ctas" data-reveal="up" data-intro data-delay="0.25">
            <Button href="/contact" arrow="→">Book a call</Button>
            <Button href={demo.href} variant="ghost" arrow="↗" newTab>View demo</Button>
          </div>
          <div className="mb-hero__register" data-register>
            <Image src="/images/medbase/opd-register.webp" alt={hero.register} width={1240} height={1440} sizes="(min-width: 1024px) 36vw, 67vw" priority />
          </div>
        </div>
        <p className="mb-hero__hint wrap">{queue.hint}</p>
        <Queue />
      </section>

      <section className="mb-wait" id="bookings" data-tone="mb-waiting" aria-labelledby="bookings-title">
        <div className="wrap grid">
          <div className="mb-wait__copy">
            <Status stage="waiting" />
            <h2 className="mb-title h-xl" id="bookings-title" data-split="lines">{booking.title}</h2>
            <p className="mb-intro" data-reveal="up">{booking.intro}</p>
            <figure className="wa" data-wa>
              <div className="wa__msg">
                <p className="wa__from">{booking.message.from}</p>
                <p>{booking.message.text}</p>
                <p className="wa__time">{booking.message.time}</p>
              </div>
              <figcaption>{booking.message.note}</figcaption>
            </figure>
          </div>
          <div className="sheet" data-sheet>
            <div className="sheet__head"><p>{booking.sheet.day}</p><p>{booking.sheet.doctor}</p></div>
            <ol className="sheet__rows">
              {booking.sheet.rows.map((r) => (
                <li key={r.time} className={r.here ? 'is-here' : r.free ? 'is-free' : undefined} data-slot>
                  <span className="sheet__time">{r.time}</span>
                  <span className="sheet__name">{r.name ?? r.free}</span>
                  {r.name ? <span className="sheet__why">{r.why}<br />{r.how}</span> : null}
                </li>
              ))}
              <li className="is-leave" data-slot>
                <span className="sheet__time">{booking.sheet.leave.time}</span>
                <span className="sheet__name">{booking.sheet.leave.name}</span>
                <span className="sheet__why">{booking.sheet.leave.why}</span>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <Visit />

      <section className="mb-home" id="patients" data-tone="ink" aria-labelledby="patients-title">
        <div className="wrap grid">
          <div className="mb-home__copy">
            <h2 className="mb-title h-xl" id="patients-title" data-split="lines">{home.title}</h2>
            <p className="mb-intro" data-reveal="up">{home.intro}</p>
          </div>
          <Phones />
        </div>
      </section>

      <section className="mb-kinds" id="clinics" data-tone="mb-white" aria-labelledby="clinics-title">
        <div className="wrap"><h2 className="mb-title h-xl" id="clinics-title" data-split="lines">{kinds.title}</h2></div>
        <ul className="kinds">
          {kinds.items.map((k) => (
            <li className="ctype" key={k.name} data-kind={k.name.toLowerCase()}>
              <h3>{k.name}</h3>
              <p>{k.line}</p>
              <div className="ctype__pic" data-object><Image src={k.src} alt={k.alt} width={1000} height={1000} sizes="(min-width: 1100px) 25vw, (min-width: 768px) 50vw, 100vw" /></div>
            </li>
          ))}
        </ul>
        <div className="mb-rest wrap grid">
          <h2 className="mb-rest__title h-l" data-split="lines">{rest.title}</h2>
          <dl className="mb-rest__list">
            {rest.items.map((r) => <div key={r.name} data-reveal="up"><dt>{r.name}</dt><dd>{r.line}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="mb-real" id="demo" data-tone="paper" aria-labelledby="demo-title">
        <div className="wrap">
          <div className="mb-head grid">
            <h2 className="mb-head__main mb-title h-xl" id="demo-title" data-split="lines">{screens.title}</h2>
            <div className="mb-intro" data-reveal="up">
              <p>{screens.intro}</p>
              <Button href={demo.href} arrow="↗" newTab>{screens.cta}</Button>
            </div>
          </div>
          <ul className="shots">
            {demo.screens.map((s, i) => (
              <li className="shots__item" key={s.name} data-reveal="up">
                <figure>
                  <span className="shots__frame">
                    <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes={i === 0 ? '92vw' : '(min-width: 768px) 30vw, 92vw'} />
                  </span>
                  <figcaption>{s.name}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mb-start" id="how" data-tone="mb-pink" aria-labelledby="how-title">
        <div className="wrap">
          <div className="mb-head grid">
            <h2 className="mb-head__main mb-title h-xl" id="how-title" data-split="lines">{start.title}</h2>
            <div className="mb-start__price" data-reveal="up">
              <p><b>{start.price}</b> {start.priceNote}</p>
              <Link prefetch={false} className="mb-start__link" href={start.priceLink.href}>{start.priceLink.label}</Link>
            </div>
          </div>
          <ol className="mb-steps">
            {clinic.steps.items.map((s) => (
              <li key={s.name} data-reveal="up"><h3>{s.name}</h3><p>{s.line}</p></li>
            ))}
          </ol>
          <div className="mb-fit grid" id="fit">
            <div><h3>{clinic.fit.yesTitle}</h3><ul>{clinic.fit.yes.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div><h3>{clinic.fit.noTitle}</h3><ul>{clinic.fit.no.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <Button href="/contact" arrow="→">Book a call</Button>
          </div>
        </div>
      </section>

      <Faq title={clinic.faq.title} note={clinic.faq.note} items={clinic.faq.items} />
      <NextPage {...next} />

      <PageSchema
        path={clinic.path}
        title={clinic.meta.title}
        description={clinic.meta.description}
        crumbs={clinic.hero.crumb}
        imageUrl="/images/og/medbase.png"
        imageCaption="MedBase clinic management software: the front desk, without the register"
        dateModified="2026-12-24"
        speakableSelectors={['.mb-hero__title', '.mb-hero__intro', '.faq__a']}
        extra={systemSchema(clinic)}
      />
      <MedbaseDriver />
    </div>
  );
}
