import type { Metadata } from 'next';
import { pricingPage } from '@/data/pages';
import { site } from '@/data/site';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { PageSchema } from '@/components/seo/PageSchema';
import { Faq, NextCounter, PageHero, faqSchema } from '@/components/site/Page';
import { PricingBoard } from '@/components/site/PricingBoard';
import { SectionsDriver } from '@/components/site/SectionsDriver';
import { PagesDriver } from '@/components/site/PagesDriver';

export const metadata: Metadata = buildSiteMetadata({
  title: pricingPage.meta.title,
  description: pricingPage.meta.description,
  path: '/pricing',
  noIndex: true,
});

export default function PricingPage() {
  const { board, faq } = pricingPage;
  const faqNode = {
    ...faqSchema(faq.items),
    '@id': `${site.url}/pricing#faq`,
  };
  delete (faqNode as { '@context'?: string })['@context'];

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
      <PageSchema
        path="/pricing"
        title={pricingPage.meta.title}
        description={pricingPage.meta.description}
        crumbs={pricingPage.hero.crumb}
        extra={[faqNode]}
      />
      <SectionsDriver />
      <PagesDriver />
    </>
  );
}
