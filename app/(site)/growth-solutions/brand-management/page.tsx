import type { Metadata } from 'next';
import { SITE_OG_IMAGES, brand } from '@/data/pages';
import { SystemPage } from '@/components/site/SystemPage';

export const metadata: Metadata = {
  title: { absolute: brand.meta.title },
  description: brand.meta.description,
  alternates: { canonical: brand.path },
  openGraph: { title: brand.meta.title, description: brand.meta.description, url: brand.path, images: SITE_OG_IMAGES },
};

export default function BrandManagementPage() {
  return <SystemPage data={brand} />;
}
