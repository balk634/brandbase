import type { Metadata } from 'next';
import { clinic } from '@/data/pages';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { SystemPage } from '@/components/site/SystemPage';

export const metadata: Metadata = buildSiteMetadata({
  title: clinic.meta.title,
  description: clinic.meta.description,
  path: clinic.path,
  image: { url: '/images/og/medbase.png', width: 1200, height: 630, alt: 'MedBase clinic management software: live queue, visit records, billing and WhatsApp recalls' },
  keywords: [
    'medbase clinic management system',
    'clinic management software india',
    'dental clinic software',
    'skin clinic software',
    'patient queue management system',
    'whatsapp clinic appointment reminders',
    'clinic billing and pharmacy stock software',
    'dental tooth chart software',
    'patient portal for clinics',
    'clinic invoice and prescription software',
  ],
});

export default function ClinicPage() {
  return <SystemPage data={clinic} />;
}
