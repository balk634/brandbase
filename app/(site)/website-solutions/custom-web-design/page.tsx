import type { Metadata } from 'next';
import Image from 'next/image';
import '../shared.css';
import './bespoke.css';
import { customWeb } from '@/data/pages';
import { work } from '@/data/site';
import { customPage } from '@/data/websites';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { PageSchema } from '@/components/seo/PageSchema';
import { Button, Go } from '@/components/site/Button';
import { Faq, NextPage } from '@/components/site/Page';
import { systemSchema } from '@/components/site/systemSchema';
import { BespokeDriver } from '@/components/site/websites/BespokeDriver';
import { Desk } from '@/components/site/websites/Desk';
import { Keys } from '@/components/site/websites/Keys';
import { People } from '@/components/site/websites/People';
import { Fit, Included } from '@/components/site/websites/Shared';

export const metadata: Metadata = buildSiteMetadata({
  title: customWeb.meta.title,
  description: customWeb.meta.description,
  path: customWeb.path,
  image: { url: '/images/og/custom-web-design.png', width: 1200, height: 630, alt: 'BrandBase custom web design' },
  keywords: [
    'custom web design mumbai',
    'next.js web development agency india',
    'custom booking website development',
    'client portal web application',
    'headless cms website india',
  ],
});

const { hero, people, keys, real, time, inside, next } = customPage;

/** The front desk: a bell, three people at one site, and a rack of keys. DESIGN.md, "Website pages". */
export default function CustomWebDesignPage() {
  return (
    <div className="cw">
      <section className="cw-hero" data-subject="websites" data-tone="mint" aria-labelledby="page-title">
        <div className="wrap cw-hero__copy">
          <h1 className="h-hero" id="page-title" data-split="lines" data-intro>{hero.title}</h1>
          <p className="cw-hero__intro" data-reveal="up" data-intro data-delay="0.15">{hero.intro}</p>
          <div className="btns" data-reveal="up" data-intro data-delay="0.25">
            <Button href="/contact" arrow="→">Book a call</Button>
            <Button href={hero.more.href} variant="ghost" arrow="↓">{hero.more.label}</Button>
          </div>
        </div>
        <Desk />
      </section>

      <section className="cw-people" id="people" data-tone="cw-sand" aria-labelledby="people-title">
        <div className="wrap">
          <h2 className="h-xl" id="people-title" data-split="lines">{people.title}</h2>
          <People />
          <p className="wb-note">{people.note}</p>
        </div>
      </section>

      <section className="cw-rooms" id="bookings" data-tone="cw-teal" aria-labelledby="rooms-title">
        <div className="wrap">
          <div className="grid head">
            <h2 className="h-xl" id="rooms-title" data-split="lines">{keys.title}</h2>
            <p data-reveal="up">{keys.intro}</p>
          </div>
        </div>
        <Keys />
        <p className="wrap cw-rooms__others">{keys.others}</p>
      </section>

      <section className="cw-time" id="how" data-tone="cw-brass" aria-labelledby="how-title">
        <div className="wrap">
          <div className="grid head">
            <h2 className="h-xl" id="how-title" data-split="lines">{time.title}</h2>
            <p data-reveal="up">{time.intro}</p>
          </div>
          <div className="cw-weeks">
            <div className="cw-weeks__names" aria-hidden="true">{time.weeks.map((w) => <span key={w}>{w}</span>)}</div>
            <ol>
              {customWeb.steps.items.map((s, i) => (
                <li key={s.name} style={{ '--from': time.bars[i][0], '--len': time.bars[i][1] } as React.CSSProperties}>
                  <span className="cw-weeks__bar" aria-hidden="true" />
                  <div><h3>{s.name}</h3><p>{s.line}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="cw-real" id="work" data-tone="ink" aria-labelledby="work-title">
        <div className="wrap">
          <div className="grid head">
            <h2 className="h-xl" id="work-title" data-split="lines">{real.title}</h2>
            <p data-reveal="up">{real.intro}</p>
          </div>
          <ul className="cw-sites">
            {real.items.map((r) => {
              const w = work.find((x) => x.name === r.work)!;
              return (
                <li key={w.name} className="cw-site">
                  <span className="cw-site__pic" data-reveal="clip"><Image src={w.image} alt={`The home page of ${w.name}`} width={1920} height={912} sizes="(min-width: 1200px) 55vw, (min-width: 768px) 46vw, 93vw" /></span>
                  <h3>{w.name}</h3>
                  <p>{r.line}</p>
                  <Go href={w.url} newTab>{real.link}</Go>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Included title={inside.title} items={customWeb.modules.items} />
      <Fit fit={customWeb.fit} />
      <Faq title={customWeb.faq.title} note={customWeb.faq.note} items={customWeb.faq.items} />
      <NextPage {...next} />

      <PageSchema
        path={customWeb.path}
        title={customWeb.meta.title}
        description={customWeb.meta.description}
        crumbs={customWeb.hero.crumb}
        imageUrl="/images/og/custom-web-design.png"
        imageCaption="BrandBase custom web design: websites with bookings, CMS and client portals"
        dateModified="2026-12-24"
        speakableSelectors={['.h-hero', '.cw-hero__intro', '.faq__a']}
        extra={systemSchema(customWeb)}
      />
      <BespokeDriver />
    </div>
  );
}
