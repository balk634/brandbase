import type { Metadata } from 'next';
import { faq, site } from '@/data/site';
import { Hero } from '@/components/site/Hero';
import { Behind, Compare, Front, Process, Questions, Systems, Turn } from '@/components/site/Sections';
import { Work } from '@/components/site/Work';

export const metadata: Metadata = {
  title: { absolute: site.title },
  description: site.description,
  alternates: { canonical: '/' },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function Home() {
  return (
    <>
      <Hero />
      <Behind />
      <Systems />
      <Turn />
      <Front />
      <Work />
      <Compare />
      <Process />
      <Questions />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
      />
    </>
  );
}
