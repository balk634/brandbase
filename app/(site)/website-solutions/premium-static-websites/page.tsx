import type { Metadata } from 'next';
import { staticSites } from '@/data/pages';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { SystemPage } from '@/components/site/SystemPage';

export const metadata: Metadata = buildSiteMetadata({
  title: staticSites.meta.title,
  description: staticSites.meta.description,
  path: staticSites.path,
  keywords: [
    'premium static websites india',
    'pay monthly website plan india',
    'fast static website design mumbai',
    'zero upfront website service',
    'local seo website mumbai',
  ],
});

export default function StaticWebsitesPage() {
  return <SystemPage data={staticSites} />;
}
