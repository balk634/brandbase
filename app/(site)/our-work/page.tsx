import type { Metadata } from 'next';
import { DemoScreens } from '@/components/site/DemoScreens';
import Link from 'next/link';
import { SITE_OG_IMAGES, workPage } from '@/data/pages';
import { NextCounter, PageHero } from '@/components/site/Page';
import { Screen } from '@/components/site/Sections';
import { WorkIndex } from '@/components/site/WorkIndex';
import { SectionsDriver } from '@/components/site/SectionsDriver';
import { PagesDriver } from '@/components/site/PagesDriver';

export const metadata: Metadata = {
  title: { absolute: workPage.meta.title },
  description: workPage.meta.description,
  alternates: { canonical: '/our-work' },
  openGraph: { title: workPage.meta.title, description: workPage.meta.description, url: '/our-work', images: SITE_OG_IMAGES },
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
      <SectionsDriver />
      <PagesDriver />
    </>
  );
}
