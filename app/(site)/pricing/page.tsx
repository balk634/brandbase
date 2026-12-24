import type { Metadata } from 'next';
import { pricingPage } from '@/data/pages';
import { site } from '@/data/site';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { PageSchema } from '@/components/seo/PageSchema';
import { Faq, NextPage, faqSchema } from '@/components/site/Page';
import { Prices } from '@/components/site/studio/Prices';
import { StudioDriver } from '@/components/site/studio/StudioDriver';
import '../studio.css';

export const metadata: Metadata = buildSiteMetadata({
  title: pricingPage.meta.title,
  description: pricingPage.meta.description,
  path: '/pricing',
  image: { url: '/images/og/pricing.png', width: 1200, height: 630, alt: 'BrandBase pricing: Foodbase from ₹2,499 and MedBase from ₹3,999 a month' },
  keywords: ['medbase price', 'foodbase price', 'clinic management software price india', 'restaurant pos price india', 'brandbase pricing'],
});

export default function PricingPage() {
  const { hero, faq } = pricingPage;
  const faqNode = {
    ...faqSchema(faq.items),
    '@id': `${site.url}/pricing#faq`,
  };
  delete (faqNode as { '@context'?: string })['@context'];

  return (
    <>
      <section className="top" id="top" data-tone="white" aria-labelledby="page-title">
        <div className="top__in wrap grid head">
          <h1 className="h-hero" id="page-title" data-split="lines" data-intro>{hero.title}</h1>
          <p className="lead" data-reveal="up" data-intro data-delay="0.2">{hero.intro}</p>
        </div>
      </section>
      <Prices />
      <Faq title={faq.title} note={faq.note} items={faq.items} />
      <NextPage label="See the systems live" name="Our work" href="/our-work" />
      <PageSchema
        path="/pricing"
        title={pricingPage.meta.title}
        description={pricingPage.meta.description}
        crumbs={pricingPage.hero.crumb}
        imageUrl="/images/og/pricing.png"
        imageCaption="BrandBase pricing"
        dateModified="2026-12-24"
        extra={[faqNode]}
      />
      <StudioDriver />
    </>
  );
}
