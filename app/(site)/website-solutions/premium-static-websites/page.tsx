import type { Metadata } from 'next';
import Image from 'next/image';
import '../shared.css';
import './static.css';
import { staticSites } from '@/data/pages';
import { staticPage } from '@/data/websites';
import { work } from '@/data/site';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { PageSchema } from '@/components/seo/PageSchema';
import { Button, Go } from '@/components/site/Button';
import { Faq, NextPage } from '@/components/site/Page';
import { systemSchema } from '@/components/site/systemSchema';
import { Changes } from '@/components/site/websites/Changes';
import { Pay } from '@/components/site/websites/Pay';
import { Fit, Included } from '@/components/site/websites/Shared';
import { Sign } from '@/components/site/websites/Sign';
import { StaticDriver } from '@/components/site/websites/StaticDriver';
import { Visit } from '@/components/site/websites/Visit';

export const metadata: Metadata = buildSiteMetadata({
  title: staticSites.meta.title,
  description: staticSites.meta.description,
  path: staticSites.path,
  image: { url: '/images/og/static-websites.png', width: 1200, height: 630, alt: 'BrandBase premium static websites' },
  keywords: [
    'premium static websites india',
    'pay monthly website plan india',
    'fast static website design mumbai',
    'zero upfront website service',
    'local seo website mumbai',
  ],
});

const { hero, changes, pay, real, weeks, inside, next } = staticPage;
const cafe = work.find((w) => w.name === real.name)!;

/** The small shop and its site: a sign on the door, and a site that stays as right as the sign. DESIGN.md, "Website pages". */
export default function StaticWebsitesPage() {
  return (
    <div className="ps">
      <section className="ps-hero" data-subject="websites" data-tone="mint" aria-labelledby="page-title">
        <div className="wrap ps-hero__in">
          <Sign />
          <div className="ps-hero__copy">
            <h1 className="h-hero" id="page-title" data-split="lines" data-intro>{hero.title}</h1>
            <p className="ps-hero__intro" data-reveal="up" data-intro data-delay="0.15">{hero.intro}</p>
            <div className="btns" data-reveal="up" data-intro data-delay="0.25">
              <Button href="/contact" arrow="→">Book a call</Button>
              <Button href={hero.more.href} variant="ghost" arrow="↓">{hero.more.label}</Button>
            </div>
          </div>
          <ul className="ps-facts">
            {hero.facts.map((f) => <li key={f.big}><b>{f.big}</b><span>{f.line}</span></li>)}
          </ul>
        </div>
      </section>

      <section className="ps-changes" id="changes" data-tone="ps-chalk" aria-labelledby="changes-title">
        <div className="wrap">
          <div className="grid head">
            <h2 className="h-xl" id="changes-title" data-split="lines">{changes.title}</h2>
            <p data-reveal="up">{changes.intro}</p>
          </div>
          <Changes />
          <p className="wb-note">{changes.note}</p>
        </div>
      </section>

      <Visit />

      <section className="ps-paying" id="plans" data-subject="websites" data-tone="mint" aria-labelledby="plans-title">
        <div className="wrap">
          <h2 className="h-xl" id="plans-title" data-split="lines">{pay.title}</h2>
          <Pay plans={staticSites.modules.planOptions!} />
        </div>
      </section>

      <section className="ps-real" id="work" data-tone="white" aria-labelledby="work-title">
        <div className="wrap ps-real__in">
          <div className="ps-real__copy">
            <h2 className="h-xl" id="work-title" data-split="lines">{real.title}</h2>
            <h3>{real.name}</h3>
            <p>{real.line}</p>
            <Go href={cafe.url} newTab>{real.link}</Go>
          </div>
          <div className="ps-real__shots">
            <span className="ps-real__desk" data-reveal="clip"><Image src={cafe.image} alt="The home page of Make My Day Café on a laptop" width={1920} height={912} sizes="(min-width: 900px) 62vw, 100vw" /></span>
            <span className="phone" data-pan><span className="phone__screen"><Image src={cafe.phone!} alt="The same site on a phone" width={520} height={3333} sizes="(min-width: 900px) 18vw, 40vw" /></span></span>
          </div>
        </div>
      </section>

      <section className="ps-weeks" id="how" data-tone="ps-thread" aria-labelledby="how-title">
        <div className="wrap">
          <div className="grid head">
            <h2 className="h-xl" id="how-title" data-split="lines">{weeks.title}</h2>
            <p data-reveal="up">{weeks.intro}</p>
          </div>
          <div className="ps-cal">
            <div className="ps-cal__days" aria-hidden="true">{weeks.days.map((d) => <span key={d}>{d}</span>)}</div>
            <ol>
              {staticSites.steps.items.map((s, i) => {
                const [w, from, n] = weeks.spans[i];
                const days = n === 1 ? weeks.days[from] : `${weeks.days[from]} to ${weeks.days[from + n - 1]}`;
                return (
                  <li key={s.name} className="ps-cal__step" style={{ '--w': w + 1, '--from': from + 1, '--n': n } as React.CSSProperties}>
                    <p className="ps-cal__when">{weeks.names[w]}, {days}</p>
                    <h3>{s.name}</h3>
                    <p>{s.line}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      <Included title={inside.title} items={staticSites.modules.items} />
      <Fit fit={staticSites.fit} />
      <Faq title={staticSites.faq.title} note={staticSites.faq.note} items={staticSites.faq.items} />
      <NextPage {...next} />

      <PageSchema
        path={staticSites.path}
        title={staticSites.meta.title}
        description={staticSites.meta.description}
        crumbs={staticSites.hero.crumb}
        imageUrl="/images/og/static-websites.png"
        imageCaption="BrandBase premium static websites: fast websites on monthly or annual plans"
        dateModified="2026-12-23"
        speakableSelectors={['.h-hero', '.ps-hero__intro', '.faq__a']}
        extra={systemSchema(staticSites)}
      />
      <StaticDriver />
    </div>
  );
}
