import type { Metadata } from 'next';
import { SITE_OG_IMAGES, customWeb } from '@/data/pages';
import { SystemPage } from '@/components/site/SystemPage';

export const metadata: Metadata = {
  title: { absolute: customWeb.meta.title },
  description: customWeb.meta.description,
  alternates: { canonical: customWeb.path },
  openGraph: { title: customWeb.meta.title, description: customWeb.meta.description, url: customWeb.path, images: SITE_OG_IMAGES },
};

export default function CustomWebDesignPage() {
  return <SystemPage data={customWeb} />;
}
