import type { Metadata, Viewport } from 'next';
import './site.css';
import './pages.css';
import { fontVars } from './fonts';
import { site } from '@/data/site';
import { masterConfig } from '@/config/master';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { Header } from '@/components/site/Header';
import { Shutter } from '@/components/site/Shutter';
import { Logo } from '@/components/site/Logo';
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

// Runs before first paint: JS and motion flags (so hidden-before-reveal never flashes), and
// skips the shutter on repeat visits in the same session.
const flags = `(function(){var d=document.documentElement,c=d.classList;c.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)c.add('motion');try{if(sessionStorage.getItem('bb-shutter-opened')==='1')c.add('seen')}catch(e){}})();`;

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={fontVars} data-tone="front" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: flags }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>

        <div id="loader" className="rolling" aria-hidden="true">
          <div className="loader__paint">
            <Logo className="loader__mark" title={null} />
            <p className="loader__clock label">
              <span>Shutter up at 10:00</span>
              <b data-loader-count>09:58:00</b>
            </p>
          </div>
          <div className="loader__handle" />
          <div className="loader__lip" />
        </div>

        <div id="curtain" aria-hidden="true">
          <div className="curtain__panel rolling">
            <div className="loader__lip" />
          </div>
        </div>

        <Header />
        <main id="main">{children}</main>
        <Shutter />

        <JsonLd />
        <ConsentAwareAnalytics
          googleAnalyticsId={masterConfig.analytics?.googleAnalyticsId}
          microsoftClarityId={masterConfig.analytics?.microsoftClarityId}
        />
        <Frame />
        <Motion />
      </body>
    </html>
  );
}
