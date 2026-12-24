import type { Metadata } from 'next';
import './posts.css';
import './growth.css';
import { growth } from '@/data/growth';
import { site } from '@/data/site';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { Button } from '@/components/site/Button';
import { Faq, NextPage, faqSchema } from '@/components/site/Page';
import { PageSchema } from '@/components/seo/PageSchema';
import { Feed } from '@/components/site/growth/Feed';
import { GrowthDriver } from '@/components/site/growth/GrowthDriver';
import { ChannelLogo } from '@/components/site/growth/Logos';
import { MonthSheet } from '@/components/site/growth/MonthSheet';
import { ChannelArt, KeptArt, Redo, TARA, TaraPost } from '@/components/site/growth/Posts';
import { DroppedArt } from '@/components/site/growth/Usual';

const { meta, hero, channels, design, tests, split, faq, next } = growth;
const OG_IMAGE = '/images/og/growth.png';

export const metadata: Metadata = buildSiteMetadata({
  title: meta.title,
  description: meta.description,
  path: growth.path,
  image: { url: OG_IMAGE, width: 1200, height: 630, alt: 'BrandBase Growth: we run your social media' },
  keywords: [
    'social media management mumbai',
    'social media agency for clinics',
    'restaurant social media marketing india',
    'instagram management for small business',
    'social media post design',
    'google business profile management',
  ],
});

const pageUrl = `${site.url}${growth.path}`;
const { mainEntity } = faqSchema(faq.items);
const schema = [
  {
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: 'Social media management',
    serviceType: 'Social media management',
    description: meta.description,
    url: pageUrl,
    provider: { '@id': `${site.url}/#organization` },
    areaServed: [{ '@type': 'Country', name: 'India' }, 'Worldwide'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Channels',
      itemListElement: channels.items.map((c) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: `${c.name} management`, description: `${c.job} ${c.make}` },
      })),
    },
  },
  { '@type': 'FAQPage', '@id': `${pageUrl}#faq`, mainEntity },
];

export default function GrowthPage() {
  return (
    <>
      <PageSchema
        path={growth.path}
        title={meta.title}
        description={meta.description}
        crumbs={[{ label: 'Home', href: '/' }, { label: growth.name }]}
        imageUrl={OG_IMAGE}
        imageCaption="BrandBase Growth: social media management for clinics, cafés and shops"
        dateModified="2026-12-24"
        speakableSelectors={['.g-hero__title', '.g-hero__intro', '.faq__a']}
        extra={schema}
      />

      <section className="g-hero" data-tone="pink" aria-labelledby="page-title">
        <div className="g-hero__body wrap grid">
          <div className="g-hero__copy">
            <h1 className="g-hero__title" id="page-title" data-split="lines" data-intro>{hero.title[0]}<br />{hero.title[1]}</h1>
            <p className="g-hero__intro" data-reveal="up" data-intro data-delay="0.15">{hero.intro}</p>
            <div className="g-hero__ctas" data-reveal="up" data-intro data-delay="0.25">
              {hero.ctas.map((c, i) => (
                <Button key={c.href} href={c.href} variant={i === 0 ? 'ink' : 'ghost'} arrow={c.arrow}>{c.label}</Button>
              ))}
            </div>
          </div>
          <Feed />
        </div>
      </section>

      <section className="g-chan wrap" id="channels" data-tone="paper" aria-labelledby="channels-title">
        <div className="g-head grid">
          <h2 className="g-head__title h-xl" id="channels-title" data-split="lines">{channels.title}</h2>
          <p className="g-head__intro" data-reveal="up">{channels.intro}</p>
        </div>
        <ul className="cuts" data-cuts>
          {channels.items.map((c) => (
            <li className={`cuts__item cuts__item--${c.id}`} key={c.id}>
              <div className="cuts__art" data-cut aria-hidden="true"><ChannelArt id={c.id} /></div>
              <div className="cuts__text" data-cut-text>
                <h3 className="cuts__name"><ChannelLogo name={c.name} />{c.name}</h3>
                <p className="cuts__job">{c.job}</p>
                <dl>
                  <div><dt>{channels.makeLabel}</dt><dd>{c.make}</dd></div>
                  <div><dt>{channels.watchLabel}</dt><dd>{c.watch}</dd></div>
                </dl>
              </div>
            </li>
          ))}
        </ul>
        <div className="g-start grid">
          <div className="g-start__head">
            <h3 className="g-start__title h-l">{channels.startTitle}</h3>
            <p>{channels.startIntro}</p>
          </div>
          <ul className="g-start__list">
            {channels.start.map((s) => (
              <li key={s.who}>
                <p className="g-start__who">{s.who}</p>
                <p className="g-start__where">
                  <b><ChannelLogo name={s.where[0]} />{s.where[0]}</b> <span>then</span> <b><ChannelLogo name={s.where[1]} />{s.where[1]}</b>
                </p>
                <p className="g-start__why">{s.why}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="g-redo" id="design" data-tone="ink" aria-labelledby="design-title">
        <div className="g-head wrap grid">
          <h2 className="g-head__title h-xl" id="design-title" data-split="lines">{design.title}</h2>
          <p className="g-head__intro" data-reveal="up">{design.intro}</p>
        </div>
        <div className="g-redo__body wrap grid">
          <div className="g-redo__stage" role="img" aria-label={design.stageLabel}>
            <Redo step={design.steps.length - 1} live />
            <div className="versions" aria-hidden="true">
              {design.steps.map((d, i) => <span className="versions__v" key={d.name} data-version><Redo step={i} /></span>)}
            </div>
          </div>
          <ol className="g-redo__steps">
            {design.steps.map((s) => (
              <li key={s.name} data-redo-step>
                <h3>{s.name}</h3>
                <p>{s.line}</p>
              </li>
            ))}
          </ol>
        </div>
        <p className="g-redo__close wrap" data-split="lines">{design.close}</p>
        <div className="series" data-series role="img" aria-label={design.seriesLabel}>
          <div className="series__row" data-series-row aria-hidden="true">
            {Array.from({ length: TARA }, (_, i) => <TaraPost key={i} i={i} />)}
          </div>
        </div>
      </section>

      <section className="g-test wrap" id="tests" data-tone="blue" aria-labelledby="tests-title">
        <div className="g-head grid">
          <h2 className="g-head__title h-xl" id="tests-title" data-split="lines">{tests.title}</h2>
          <p className="g-head__intro" data-reveal="up">{tests.intro}</p>
        </div>
        <ul className="g-test__rows">
          {tests.rows.map((r, i) => (
            <li className="trial" key={r.what} data-strike-row>
              <div className="trial__cards" aria-hidden="true" data-trial>
                <div className="trial__keep"><KeptArt i={i} /></div>
                <div className="trial__drop" data-flick><DroppedArt i={i} /></div>
              </div>
              <h3 className="g-test__what">{r.what}</h3>
              <p className="g-test__drop"><span className="sr-only">{tests.dropLabel}: </span><span className="strike" data-strike>{r.drop}</span></p>
              <p className="g-test__keep"><span className="sr-only">{tests.keepLabel}: </span>{r.keep}</p>
            </li>
          ))}
        </ul>
        <p className="g-test__note">{tests.note}</p>
        <ul className="g-test__rules">
          {tests.rules.map((r) => (
            <li key={r.name}><h3>{r.name}</h3><p>{r.line}</p></li>
          ))}
        </ul>
      </section>

      <section className="g-split wrap" id="work" data-tone="paper" aria-labelledby="split-title">
        <h2 className="g-split__title h-xl" id="split-title" data-split="lines">{split.title}</h2>
        <div className="g-split__cols grid">
          <div className="g-split__us">
            <h3 className="g-split__h">{split.usTitle}</h3>
            <ul>
              {split.us.map((u) => (
                <li key={u}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path data-tick d="M4 13 L10 19 L21 6" /></svg>
                  {u}
                </li>
              ))}
            </ul>
          </div>
          <div className="g-split__you">
            <h3 className="g-split__h">{split.youTitle}</h3>
            <ol>
              {split.you.map((y) => (
                <li key={y.name}><h4>{y.name}</h4><p>{y.line}</p></li>
              ))}
            </ol>
            <MonthSheet />
          </div>
        </div>
      </section>

      <Faq title={faq.title} note={faq.note} items={faq.items} />
      <NextPage label={next.label} name={next.name} href={next.href} />
      <GrowthDriver />
    </>
  );
}
