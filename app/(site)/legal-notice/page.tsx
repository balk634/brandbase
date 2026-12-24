import type { Metadata } from 'next';
import { masterConfig } from '@/config/master';
import { legalMeta } from '@/data/pages';
import { site } from '@/data/site';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { PageSchema } from '@/components/seo/PageSchema';
import { LegalPage } from '@/components/site/LegalPage';

const m = legalMeta.legalNotice;

export const metadata: Metadata = buildSiteMetadata({
  title: m.title,
  description: m.description,
  path: '/legal-notice',
});

export default function LegalNoticePage() {
  const addr = masterConfig.contact.address;
  const formattedAddress = addr.street
    ? `${addr.street}, ${addr.locality}, ${addr.city}, ${addr.state} ${addr.postalCode}, ${addr.country}`
    : `${addr.city}, ${addr.country}`;

  const registerCard = (
    <div className="lg__card">
      <h2>Company details</h2>
      <dl>
        <div>
          <dt>Trade name</dt>
          <dd>BrandBase</dd>
        </div>
        <div>
          <dt>Entity type</dt>
          <dd>Sole Proprietorship, India</dd>
        </div>
        <div>
          <dt>Signatory</dt>
          <dd>The Proprietor</dd>
        </div>
        <div>
          <dt>GSTIN</dt>
          <dd>10DHEPB0541R1ZN</dd>
        </div>
        <div>
          <dt>Registered office</dt>
          <dd>{formattedAddress}</dd>
        </div>
        <div>
          <dt>Phone</dt>
          <dd>
            <a className="link" href={`tel:${masterConfig.contact.phone.replace(/\s+/g, '')}`}>
              {site.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd>
            <a className="link" href={`mailto:${masterConfig.contact.email}`}>
              {masterConfig.contact.email}
            </a>
          </dd>
        </div>
      </dl>
    </div>
  );

  return (
    <LegalPage
      hero={m.hero}
      aside={registerCard}
      next={{ label: 'Next', name: 'Privacy policy', href: '/privacy-policy' }}
    >
      <p className="lg__lead">Legal Disclosure according to international requirements.</p>

      <h2>Dispute resolution</h2>
      <p>
        We are not willing or obliged to participate in dispute resolution proceedings before a consumer arbitration board. Any disputes will be handled within the jurisdiction of Mumbai, Maharashtra, India.
      </p>

      <h2>Liability for content</h2>
      <p>
        As a service provider, we are responsible for our own content on these pages in accordance with general laws. However, we are not obligated to monitor transmitted or stored external information or to investigate circumstances that suggest illegal activity.
      </p>

      <h2>Liability for links</h2>
      <p>
        Our website contains links to external, third-party websites beyond our control. Therefore, we cannot accept any responsibility for this external content. The respective provider or operator of the pages is always responsible for the content of the linked pages.
      </p>

      <h2>Copyright</h2>
      <p>
        The content and works published on this website are subject to copyright law. Any duplication, processing, distribution, or any form of commercialization of such material beyond the scope of the copyright law requires the prior written consent of its respective author or creator.
      </p>
      <PageSchema
        path="/legal-notice"
        title={m.title}
        description={m.description}
        crumbs={m.hero.crumb}
        dateModified="2026-12-23"
        speakableSelectors={['.h-hero', '.lead']}
      />
    </LegalPage>
  );
}
