import type { Metadata } from 'next';
import { faq, site, systems, work } from '@/data/site';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { PageSchema } from '@/components/seo/PageSchema';
import { Faq } from '@/components/site/Page';
import { Hero } from '@/components/site/home/Hero';
import { HomeDriver } from '@/components/site/home/HomeDriver';
import { Clinics, Fees, Growth, How, Office, Restaurants, Websites } from '@/components/site/home/Sections';
import './growth/posts.css';
import './home.css';

export const metadata: Metadata = buildSiteMetadata({
  title: site.title,
  description: site.description,
  path: '/',
  keywords: [
    'clinic management software india',
    'medbase clinic software',
    'restaurant management system india',
    'foodbase restaurant pos',
    'custom business management systems',
    'custom crm development india',
    'b2b portal development',
    'dental clinic software india',
    'next.js web development mumbai',
    'ecommerce website development india',
    'brand management agency mumbai',
  ],
});

const baseUrl = site.url.replace(/\/+$/, '');

const faqNode = {
  '@type': 'FAQPage',
  '@id': `${baseUrl}/#faq`,
  mainEntity: faq.items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

const systemsListNode = {
  '@type': 'ItemList',
  '@id': `${baseUrl}/#systems-list`,
  name: 'BrandBase Business Management Systems',
  itemListElement: systems.items.map((s, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'SoftwareApplication',
      name: s.name,
      description: `${s.what} ${s.solves}`,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: `${baseUrl}${s.href}`,
      screenshot: `${baseUrl}${s.screen.src}`,
      featureList: s.modules,
    },
  })),
};

const portfolioListNode = {
  '@type': 'ItemList',
  '@id': `${baseUrl}/#portfolio-list`,
  name: 'Featured Websites & Systems by BrandBase',
  itemListElement: work.slice(0, 7).map((w, index) => ({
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

export default function Home() {
  return (
    <>
      <Hero />
      <Clinics />
      <Restaurants />
      <Office />
      <Fees />
      <Websites />
      <Growth />
      <How />
      <Faq title={faq.title} note={faq.note} items={faq.items} />
      <PageSchema
        path="/"
        title={site.title}
        description={site.description}
        imageUrl="/images/og/home.png"
        imageCaption="BrandBase: software for clinics, restaurants and growing businesses, built in Mumbai"
        dateModified="2026-12-24"
        speakableSelectors={['.h-say__line', '.h-say__foot p', '.faq__a']}
        extra={[systemsListNode, portfolioListNode, faqNode]}
      />
      <HomeDriver />
    </>
  );
}
