import type { Metadata } from 'next';
import { contactPage } from '@/data/pages';
import { site } from '@/data/site';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { PageSchema } from '@/components/seo/PageSchema';
import { PageHero } from '@/components/site/Page';
import { Button } from '@/components/site/Button';
import { ContactSlip } from '@/components/site/ContactSlip';
import { SectionsDriver } from '@/components/site/SectionsDriver';
import { PagesDriver } from '@/components/site/PagesDriver';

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
  const { form, direct } = contactPage;
  return (
    <>
      <PageHero hero={contactPage.hero} />

      <section className="reach wrap" id="slip" data-tone="front" data-where="Write to us" aria-labelledby="slip-title">
        <div className="grid">
          <div className="reach__form">
            <h2 className="reach__title h-xl" id="slip-title" data-split="lines">{form.title}</h2>
            <ContactSlip />
          </div>
          <aside className="reach__direct" aria-labelledby="direct-title">
            <h2 className="reach__sub label" id="direct-title">{direct.title}</h2>
            <dl className="lines">
              {direct.items.map((d) => (
                <div key={d.k} className="lines__row">
                  <dt className="recorded">{d.k}</dt>
                  <dd>{d.href ? <a className="lines__big link" href={d.href}>{d.v}</a> : <span className="lines__big">{d.v}</span>}</dd>
                </div>
              ))}
            </dl>
            <Button href={site.whatsapp} variant="ink" arrow="↗" newTab>{direct.whatsapp}</Button>
          </aside>
        </div>
      </section>

      <PageSchema
        path="/contact"
        title={contactPage.meta.title}
        description={contactPage.meta.description}
        pageType="ContactPage"
        crumbs={contactPage.hero.crumb}
      />
      <SectionsDriver />
      <PagesDriver />
    </>
  );
}
