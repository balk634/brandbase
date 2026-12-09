import type { Metadata } from 'next';
import { customWeb } from '@/data/pages';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { SystemPage } from '@/components/site/SystemPage';

export const metadata: Metadata = buildSiteMetadata({
  title: customWeb.meta.title,
  description: customWeb.meta.description,
  path: customWeb.path,
  keywords: [
    'custom web design mumbai',
    'next.js web development agency india',
    'custom booking website development',
    'client portal web application',
    'headless cms website india',
  ],
});

export default function CustomWebDesignPage() {
  return <SystemPage data={customWeb} />;
}
