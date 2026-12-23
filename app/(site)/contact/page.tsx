import type { Metadata } from 'next';
import { contactPage } from '@/data/pages';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { PageSchema } from '@/components/seo/PageSchema';
import { ContactForm } from '@/components/site/studio/ContactForm';
import { StudioDriver } from '@/components/site/studio/StudioDriver';
import '../studio.css';

export const metadata: Metadata = buildSiteMetadata({
  title: contactPage.meta.title,
  description: contactPage.meta.description,
  path: '/contact',
  keywords: [
    'contact brandbase',
    'book a scoping call brandbase',
    'mumbai software studio contact',
    'whatsapp brandbase',
  ],
});

export default function ContactPage() {
  return (
    <>
      <ContactForm />
      <PageSchema
        path="/contact"
        title={contactPage.meta.title}
        description={contactPage.meta.description}
        pageType="ContactPage"
        crumbs={contactPage.hero.crumb}
      />
      <StudioDriver />
    </>
  );
}
