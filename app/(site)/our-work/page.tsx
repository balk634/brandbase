import type { Metadata } from 'next';
import Link from 'next/link';
import { workPage } from '@/data/pages';
import { site, work } from '@/data/site';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { PageSchema } from '@/components/seo/PageSchema';
import { DemoScreens } from '@/components/site/DemoScreens';
import { NextCounter, PageHero } from '@/components/site/Page';
import { Screen } from '@/components/site/Sections';
import { WorkIndex } from '@/components/site/WorkIndex';
import { SectionsDriver } from '@/components/site/SectionsDriver';
import { PagesDriver } from '@/components/site/PagesDriver';

export const metadata: Metadata = buildSiteMetadata({
  title: workPage.meta.title,
  description: workPage.meta.description,
  path: '/our-work',
  keywords: [
    'brandbase portfolio',
    'clinic website examples india',
    'restaurant website examples mumbai',
    'custom deal tracker software',
    'medbase live queue',
    'foodbase pos',
  ],
});

const baseUrl = site.url.replace(/\/+$/, '');

const portfolioListNode = {
  '@type': 'ItemList',
  '@id': `${baseUrl}/our-work#portfolio`,
  name: 'Live websites and systems built by BrandBase',
  itemListElement: work.map((w, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'CreativeWork',
      name: w.name,
      description: `${w.sector}${w.city ? `, ${w.city}` : ''}: ${w.built.join(', ')}`,
      url: w.url,
      image: `${baseUrl}${w.image}`,
      creator: { '@id': `${baseUrl}/#organization` },
    },
  })),
};

const customSystemNode = {
  '@type': 'SoftwareApplication',
  '@id': `${baseUrl}/our-work#custom-system`,
  name: 'Custom M&A deal tracker',
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'M&A Deal Tracker',
  operatingSystem: 'Web',
  description: workPage.custom.intro,
  screenshot: `${baseUrl}${workPage.custom.screens[0].src}`,
  provider: { '@id': `${baseUrl}/#organization` },
};

export default function WorkPage() {
  const b = workPage.backOffices;
  return (
    <>
      <PageHero hero={{ ...workPage.hero, ctas: [{ label: 'Book a call', href: '/contact', arrow: '→' }, { label: 'See the list', href: '#shopfronts', arrow: '↓' }] }} />
      <WorkIndex />
      <section className="offices wrap" id="back-offices" data-tone="back" data-where="Back offices" aria-labelledby="offices-title">
        <div className="grid offices__head">
          <h2 className="offices__title h-xl" id="offices-title" data-split="lines">{b.title}</h2>
          <p className="offices__intro" data-reveal="up">{b.intro}</p>
        </div>
        <ul className="offices__list">
          {b.screens.map((s, i) => (
            <li key={s.src} className="office" data-reveal="up" data-delay={String(i * 0.08)}>
              <Screen s={{ screen: s }} sizes="(min-width: 1024px) 33vw, 100vw" />
              <Link prefetch={false} className="office__link link" href={s.href}>{s.name}</Link>
            </li>
          ))}
        </ul>
      </section>
      <DemoScreens demo={workPage.custom} />
      <NextCounter label="See typical ranges" name="Pricing" href="/pricing" />
      <PageSchema
        path="/our-work"
        title={workPage.meta.title}
        description={workPage.meta.description}
        pageType="CollectionPage"
        crumbs={workPage.hero.crumb}
        extra={[portfolioListNode, customSystemNode]}
      />
      <SectionsDriver />
      <PagesDriver />
    </>
  );
}
