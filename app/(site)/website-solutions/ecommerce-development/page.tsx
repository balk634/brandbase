import type { Metadata } from 'next';
import { SITE_OG_IMAGES, ecommerce } from '@/data/pages';
import { SystemPage } from '@/components/site/SystemPage';

export const metadata: Metadata = {
  title: { absolute: ecommerce.meta.title },
  description: ecommerce.meta.description,
  alternates: { canonical: ecommerce.path },
  openGraph: { title: ecommerce.meta.title, description: ecommerce.meta.description, url: ecommerce.path, images: SITE_OG_IMAGES },
};

export default function EcommercePage() {
  return <SystemPage data={ecommerce} />;
}
