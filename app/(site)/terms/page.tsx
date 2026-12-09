import type { Metadata } from 'next';
import Link from 'next/link';
import { masterConfig } from '@/config/master';
import { legalMeta } from '@/data/pages';
import { site } from '@/data/site';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { PageSchema } from '@/components/seo/PageSchema';
import { LegalPage } from '@/components/site/LegalPage';

const m = legalMeta.terms;

const TERMS_TOC = [
  { id: 'term-1', label: '1. Agreement to terms' },
  { id: 'term-2', label: '2. Intellectual property' },
  { id: 'term-3', label: '3. User representations' },
  { id: 'term-4', label: '4. Data privacy' },
  { id: 'term-5', label: '5. Payment terms' },
  { id: 'term-6', label: '6. Ownership transfer' },
  { id: 'term-7', label: '7. Third-party services' },
  { id: 'term-8', label: '8. Prohibited uses' },
  { id: 'term-9', label: '9. Liability limits' },
  { id: 'term-10', label: '10. Governing law' },
  { id: 'term-11', label: '11. Contact' },
];

export const metadata: Metadata = buildSiteMetadata({
  title: m.title,
  description: m.description,
  path: '/terms',
});

export default function TermsPage() {
  const addr = masterConfig.contact.address;
  const formattedAddress = [
    [addr.street, addr.locality].filter(Boolean).join(' '),
    addr.city,
    [addr.state, addr.postalCode].filter(Boolean).join(' '),
    addr.country,
  ]
    .filter(Boolean)
    .join(', ');

  const summaryStrip = (
    <dl className="doc-strip" aria-label="Engagement summary">
      <div>
        <dt className="label">Custom builds</dt>
        <dd>Code, assets and domain transfer on final payment</dd>
      </div>
      <div>
        <dt className="label">Pay monthly</dt>
        <dd>Client owns brand assets; BrandBase runs code and hosting</dd>
      </div>
      <div>
        <dt className="label">Jurisdiction</dt>
        <dd>Mumbai, Maharashtra, India</dd>
      </div>
    </dl>
  );

  const clausesAside = (
    <nav className="doc-toc slip" aria-label="Terms clauses">
      <p className="label doc-toc__title">Clauses</p>
      <ol>
        {TERMS_TOC.map((item) => (
          <li key={item.id}>
            <a className="doc-toc__link recorded" href={`#${item.id}`} data-toc-link={item.id}>
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );

  return (
    <LegalPage
      hero={m.hero}
      where="Terms"
      variant="clauses"
      summary={summaryStrip}
      aside={clausesAside}
      next={{ label: 'Ready to talk?', name: 'Book a call', href: '/contact' }}
    >
      <p className="prose__lead">Last updated: 6 December 2026</p>

      <h2 id="term-1">1. Agreement to terms</h2>
      <p>
        These Terms of Service (&quot;Terms&quot;) constitute a legally binding agreement made between you, whether personally or on behalf of an entity (&quot;you&quot;) and BrandBase (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), concerning your access to and use of our website and services. By accessing our website, you agree that you have read, understood, and agreed to be bound by all of these Terms.
      </p>

      <h2 id="term-2">2. Intellectual property rights</h2>
      <p>
        Unless otherwise indicated, the website and its entire contents (including but not limited to source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics) are owned or controlled by us and are protected by copyright and trademark laws.
      </p>

      <h2 id="term-3">3. User representations</h2>
      <p>
        By using the website, you represent and warrant that: (1) all registration information you submit will be true, accurate, current, and complete; (2) you will maintain the accuracy of such information; (3) you have the legal capacity and you agree to comply with these Terms; and (4) you are not a minor in the jurisdiction in which you reside.
      </p>

      <h2 id="term-4">4. Data privacy</h2>
      <p>
        Your privacy is critically important to us. We process your information in accordance with global data protection standards, including the GDPR, CCPA, and India&apos;s Digital Personal Data Protection (DPDP) Act. For full details on how we handle your data, please refer to our{' '}
        <Link prefetch={false} href="/privacy-policy" className="link">Privacy policy</Link>.
      </p>

      <h2 id="term-5">5. Payment terms and subscriptions</h2>
      <p>
        For &quot;Pay Monthly&quot; (WaaS) website plans, services are billed on a recurring monthly or annual basis. Failure to pay will result in the suspension of website hosting and services. For Custom Enterprise builds, a minimum 12-month contract is required, or standard milestone payments (e.g., 25% upfront, 75% on delivery) must be cleared before the website is deployed to the client&apos;s live server.
      </p>

      <h2 id="term-6">6. Intellectual property and ownership</h2>
      <p>
        <strong>For Custom Builds:</strong> Full ownership of the website&apos;s frontend code, design assets, and domain transfers to the client <em>only after</em> the final invoice is paid in full.
      </p>
      <p>
        <strong>For Pay Monthly Plans:</strong> BrandBase retains ownership of the codebase and infrastructure. The client retains ownership of their brand assets, logos, and provided text.
      </p>

      <h2 id="term-7">7. Third-party infrastructure liability</h2>
      <p>
        BrandBase utilizes enterprise-grade third-party infrastructure (e.g., Vercel, AWS, Shopify, Stripe, and other cloud organisations). We are not liable for downtime, loss of revenue, or data breaches caused by the failure of these third-party systems.
      </p>

      <h2 id="term-8">8. Prohibited activities</h2>
      <p>
        You may not access or use the website for any purpose other than that for which we make the website available. The website may not be used in connection with any commercial endeavors except those that are specifically endorsed or approved by us.
      </p>

      <h2 id="term-9">9. Limitation of liability</h2>
      <p>
        In no event will we or our directors, employees, or agents be liable to you or any third party for any direct, indirect, consequential, exemplary, incidental, special, or punitive damages, including lost profit, lost revenue, loss of data, or other damages arising from your use of the website, even if we have been advised of the possibility of such damages.
      </p>

      <h2 id="term-10">10. Governing law</h2>
      <p>
        These Terms shall be governed by and defined following the laws of India. BrandBase and yourself irrevocably consent that the courts of Mumbai, Maharashtra, India shall have exclusive jurisdiction to resolve any dispute which may arise in connection with these terms.
      </p>

      <h2 id="term-11">11. Contact</h2>
      <p>
        In order to resolve a complaint regarding the website or to receive further information regarding use of the website, please contact us at:
      </p>
      <p>
        <strong>Email:</strong>{' '}
        <a href={`mailto:${masterConfig.contact.email}`} className="link">{masterConfig.contact.email}</a><br />
        <strong>Phone:</strong> {site.phone}<br />
        <strong>Address:</strong> {formattedAddress}
      </p>
      <PageSchema
        path="/terms"
        title={m.title}
        description={m.description}
        crumbs={m.hero.crumb}
      />
    </LegalPage>
  );
}
