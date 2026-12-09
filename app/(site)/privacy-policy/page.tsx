import type { Metadata } from 'next';
import { masterConfig } from '@/config/master';
import { legalMeta } from '@/data/pages';
import { site } from '@/data/site';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { PageSchema } from '@/components/seo/PageSchema';
import { LegalPage } from '@/components/site/LegalPage';

const m = legalMeta.privacyPolicy;

export const metadata: Metadata = buildSiteMetadata({
  title: m.title,
  description: m.description,
  path: '/privacy-policy',
});

const POLICY_TOC = [
  { id: 'sec-1', label: '1. Information we collect' },
  { id: 'sec-2', label: '2. How we use data' },
  { id: 'sec-3', label: '3. Sharing data' },
  { id: 'sec-4', label: '4. Data security' },
  { id: 'sec-5', label: '5. Your rights' },
  { id: 'sec-6', label: '6. Cookie policy' },
  { id: 'sec-7', label: '7. Policy updates' },
  { id: 'sec-8', label: '8. Contact' },
];

export default function PrivacyPolicyPage() {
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
    <dl className="doc-strip" aria-label="Privacy policy summary">
      <div>
        <dt className="label">Last updated</dt>
        <dd>6 December 2026</dd>
      </div>
      <div>
        <dt className="label">Standards</dt>
        <dd>GDPR, CCPA and DPDP Act</dd>
      </div>
      <div>
        <dt className="label">Data sales</dt>
        <dd>Personal data is never sold</dd>
      </div>
    </dl>
  );

  const tocAside = (
    <nav className="doc-toc slip" aria-label="Policy sections">
      <p className="label doc-toc__title">Contents</p>
      <ol>
        {POLICY_TOC.map((item) => (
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
      where="Privacy policy"
      variant="toc"
      summary={summaryStrip}
      aside={tocAside}
      next={{ label: 'Read next', name: 'Terms of service', href: '/terms' }}
    >
      <p>
        BrandBase (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and share your personal information when you visit our website or use our services. We comply with the General Data Protection Regulation (GDPR) for our European clients, the CCPA for our US clients, and the DPDP Act for our Indian clients.
      </p>

      <h2 id="sec-1">1. Information we collect</h2>
      <p>We may collect the following types of information:</p>
      <ul>
        <li><strong>Personal Information:</strong> Name, email address, phone number, and any other information you provide when you contact us or fill out a form.</li>
        <li><strong>Usage Data:</strong> Information about how you use our website, such as your IP address, browser type, pages visited, and time spent on the site.</li>
        <li><strong>Cookies:</strong> Small data files stored on your device that help us improve our website and your experience.</li>
      </ul>

      <h2 id="sec-2">2. How we use your information</h2>
      <p>We use the information we collect for the following purposes:</p>
      <ul>
        <li>To provide and maintain our services.</li>
        <li>To communicate with you, including responding to your inquiries.</li>
        <li>To improve our website and analyze usage patterns.</li>
        <li>To comply with legal obligations.</li>
      </ul>

      <h2 id="sec-3">3. Sharing your information</h2>
      <p>
        We do not sell your personal information. We may share your information with trusted third-party service providers who assist us in operating our website and conducting our business, provided they agree to keep this information confidential. We may also disclose your information if required by law.
      </p>

      <h2 id="sec-4">4. Data security</h2>
      <p>
        We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, please be aware that no method of transmission over the internet or method of electronic storage is 100% secure.
      </p>

      <h2 id="sec-5">5. Your rights</h2>
      <p>Depending on your location, you may have the following rights regarding your personal information:</p>
      <ul>
        <li><strong>Access:</strong> You have the right to request copies of your personal data.</li>
        <li><strong>Rectification:</strong> You have the right to request that we correct any information you believe is inaccurate.</li>
        <li><strong>Erasure:</strong> You have the right to request that we erase your personal data, under certain conditions.</li>
        <li><strong>Object to Processing:</strong> You have the right to object to our processing of your personal data.</li>
      </ul>
      <p>To exercise these rights, please contact us using the information below.</p>

      <h2 id="sec-6">6. Cookie policy</h2>
      <p>
        Cookies are simple text files that are stored on your computer or mobile device by a website&apos;s server. Each cookie is unique to your web browser. It will contain some anonymous information such as a unique identifier, the website&apos;s site name, and some digits and numbers.
      </p>
      <p>
        We use cookies to improve your browsing experience by enabling certain functions of the website, providing analytics to help us understand how you use the site, and storing your preferences.
      </p>
      <p><strong>Types of Cookies We Use:</strong></p>
      <ul>
        <li><strong>Essential Cookies:</strong> Necessary for the website to function properly and remember your preferences.</li>
        <li><strong>Analytics Cookies:</strong> Used to track information about website usage for improvements.</li>
      </ul>
      <p>
        <strong>How to Control Cookies:</strong> You can control and/or delete cookies as you wish via your browser settings. For details, see{' '}
        <a href="https://www.aboutcookies.org/" target="_blank" rel="noopener" className="link">
          aboutcookies.org<span className="sr-only"> (opens in a new tab)</span>
        </a>.
      </p>

      <h2 id="sec-7">7. Changes to this policy</h2>
      <p>
        We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes.
      </p>

      <h2 id="sec-8">8. Contact</h2>
      <p>If you have any questions about this Privacy Policy, please contact us at:</p>
      <p>
        <strong>Email:</strong>{' '}
        <a href={`mailto:${masterConfig.contact.email}`} className="link">{masterConfig.contact.email}</a><br />
        <strong>Phone:</strong> {site.phone}<br />
        <strong>Address:</strong> {formattedAddress}
      </p>
      <PageSchema
        path="/privacy-policy"
        title={m.title}
        description={m.description}
        crumbs={m.hero.crumb}
      />
    </LegalPage>
  );
}
