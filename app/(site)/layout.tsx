import type { Metadata, Viewport } from 'next';
import './site.css';
import { fontVars } from './fonts';
import { site } from '@/data/site';
import { masterConfig } from '@/config/master';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { Header } from '@/components/site/Header';
import { Footer } from '@/components/site/Footer';
import { Frame } from '@/components/site/Frame';
import { Motion } from '@/components/site/Motion';
import { JsonLd } from '@/components/seo/JsonLd';
import { ConsentAwareAnalytics } from '@/components/analytics/ConsentAwareAnalytics';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...buildSiteMetadata({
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
  }),
  applicationName: site.name,
  manifest: '/favicon/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon/favicon.ico', sizes: 'any' },
      { url: '/favicon/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon/favicon-96x96.png', type: 'image/png', sizes: '96x96' },
    ],
    apple: [{ url: '/favicon/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export const viewport: Viewport = {
  themeColor: '#f3f4f8',
  colorScheme: 'light',
};

// Runs before first paint: JS and motion flags, so hidden-before-reveal never flashes.
const flags = `(function(){var c=document.documentElement.classList;c.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)c.add('motion');})();`;

// Runs as soon as the page's sections are there: the header takes the first one's colour without waiting for the scripts.
const firstTone = `(function(){var s=document.querySelector('main [data-tone]');if(s)document.documentElement.dataset.tone=s.dataset.tone;})();`;

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={fontVars} data-tone="white" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: flags }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>

        <div id="fade" aria-hidden="true" />

        <Header />
        <main id="main">{children}</main>
        <script dangerouslySetInnerHTML={{ __html: firstTone }} />
        <Footer />

        <JsonLd />
        {masterConfig.analytics.microsoftClarityId ? (
          <ConsentAwareAnalytics microsoftClarityId={masterConfig.analytics.microsoftClarityId} />
        ) : null}
        <Frame />
        <Motion />
      </body>
    </html>
  );
}
