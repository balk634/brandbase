import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { workPage } from '@/data/pages';
import { site, work } from '@/data/site';
import { subjects } from '@/data/subjects';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { PageSchema } from '@/components/seo/PageSchema';
import { Arrow, Button } from '@/components/site/Button';
import { NextPage } from '@/components/site/Page';
import { StudioDriver } from '@/components/site/studio/StudioDriver';
import { WorkList } from '@/components/site/studio/WorkList';
import '../studio.css';

export const metadata: Metadata = buildSiteMetadata({
  title: workPage.meta.title,
  description: workPage.meta.description,
  path: '/our-work',
  image: {
    url: '/images/og/our-work.png',
    width: 1200,
    height: 630,
    alt: 'Some of the websites and systems BrandBase has designed',
  },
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
  name: 'Websites and systems designed by BrandBase',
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
  screenshot: `${baseUrl}${workPage.backOffices.screens.find((s) => s.href === '/custom-systems')!.src}`,
  provider: { '@id': `${baseUrl}/#organization` },
};

export default function WorkPage() {
  const { hero, backOffices, custom } = workPage;
  return (
    <>
      <section className="top" id="top" data-tone="white" aria-labelledby="page-title">
        <div className="top__in wrap grid head">
          <h1 className="h-hero" id="page-title" data-split="lines" data-intro>{hero.title}</h1>
          <p className="lead" data-reveal="up" data-intro data-delay="0.2">{hero.intro}</p>
        </div>
      </section>
      <section aria-label={hero.where}><WorkList /></section>

      <section className="behind" id="systems" data-tone="white" aria-labelledby="behind-title">
        <div className="behind__head wrap grid head">
          <h2 className="h-xl" id="behind-title" data-split="lines">{backOffices.title}</h2>
          <p className="lead" data-reveal="up">{backOffices.intro}</p>
        </div>
        <ul className="behind__all">
          {backOffices.screens.map((s) => (
            <li key={s.src} data-subject={subjects[s.href].id}>
              <Link prefetch={false} href={s.href}>
                <span className="behind__name">{s.name}<Arrow /></span>
                <span className="behind__pic"><Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="(min-width: 900px) 49vw, (min-width: 600px) 96vw, 120vw" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="blank" data-subject="custom" data-tone="blue" aria-labelledby="blank-title">
        <div className="wrap">
          <div className="grid head">
            <h2 className="h-xl" id="blank-title" data-split="lines">{custom.title}</h2>
            <div data-reveal="up">
              <p>{custom.intro}</p>
              <Button href={custom.href} arrow="→">{custom.cta ?? 'See custom systems'}</Button>
            </div>
          </div>
        </div>
      </section>

      <NextPage label="What it costs" name="Pricing" href="/pricing" />
      <PageSchema
        path="/our-work"
        title={workPage.meta.title}
        description={workPage.meta.description}
        pageType="CollectionPage"
        crumbs={workPage.hero.crumb}
        imageUrl="/images/og/our-work.png"
        imageCaption="Some of the websites and systems BrandBase has designed"
        dateModified="2026-12-24"
        speakableSelectors={['.h-hero', '.lead']}
        extra={[portfolioListNode, customSystemNode]}
      />
      <StudioDriver />
    </>
  );
}
