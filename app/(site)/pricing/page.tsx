import type { Metadata } from 'next';
import { SITE_OG_IMAGES, pricingPage } from '@/data/pages';
import { Faq, JsonLdScript, NextCounter, PageHero, faqSchema } from '@/components/site/Page';
import { PricingBoard } from '@/components/site/PricingBoard';
import { SectionsDriver } from '@/components/site/SectionsDriver';
import { PagesDriver } from '@/components/site/PagesDriver';

export const metadata: Metadata = {
  title: { absolute: pricingPage.meta.title },
  description: pricingPage.meta.description,
  alternates: { canonical: '/pricing' },
  openGraph: { title: pricingPage.meta.title, description: pricingPage.meta.description, url: '/pricing', images: SITE_OG_IMAGES },
  robots: { index: false, follow: true },
};

export default function PricingPage() {
  const { board, faq } = pricingPage;
  return (
    <>
      <PageHero hero={pricingPage.hero} />
      <PricingBoard
        title={board.title}
        intro={board.intro}
        rows={board.rows}
        alwaysTitle={board.alwaysTitle}
        always={board.always}
      />
      <Faq title={faq.title} note={faq.note} items={faq.items} />
      <NextCounter label="See the systems live" name="Our work" href="/our-work" />
      <JsonLdScript data={faqSchema(faq.items)} />
      <SectionsDriver />
      <PagesDriver />
    </>
  );
}
