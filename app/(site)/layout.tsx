import type { Metadata, Viewport } from 'next';
import './site.css';
import { fontVars } from './fonts';
import { site } from '@/data/site';
import { masterConfig } from '@/config/master';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { Header } from '@/components/site/Header';
import { Shutter } from '@/components/site/Shutter';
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

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={fontVars} data-tone="front" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: flags }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>

        <div id="curtain" aria-hidden="true">
          <div className="curtain__panel" />
        </div>

        <Header />
        <main id="main">{children}</main>
        <Shutter />

        <JsonLd />
        <ConsentAwareAnalytics
          microsoftClarityId={masterConfig.analytics?.microsoftClarityId}
        />
        <Frame />
        <Motion />
      </body>
    </html>
  );
}
