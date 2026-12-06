import type { Metadata } from 'next';
import { SITE_OG_IMAGES, staticSites } from '@/data/pages';
import { SystemPage } from '@/components/site/SystemPage';

export const metadata: Metadata = {
  title: { absolute: staticSites.meta.title },
  description: staticSites.meta.description,
  alternates: { canonical: staticSites.path },
  openGraph: { title: staticSites.meta.title, description: staticSites.meta.description, url: staticSites.path, images: SITE_OG_IMAGES },
};

export default function StaticWebsitesPage() {
  return <SystemPage data={staticSites} />;
}
