import type { Metadata } from 'next';
import { SITE_OG_IMAGES, clinic } from '@/data/pages';
import { SystemPage } from '@/components/site/SystemPage';

export const metadata: Metadata = {
  title: { absolute: clinic.meta.title },
  description: clinic.meta.description,
  alternates: { canonical: clinic.path },
  openGraph: { title: clinic.meta.title, description: clinic.meta.description, url: clinic.path, images: SITE_OG_IMAGES },
};

export default function ClinicPage() {
  return <SystemPage data={clinic} />;
}
