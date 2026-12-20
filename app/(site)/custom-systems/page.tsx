import type { Metadata } from 'next';
import { customSystems } from '@/data/pages';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { SystemPage } from '@/components/site/SystemPage';

export const metadata: Metadata = buildSiteMetadata({
  title: customSystems.meta.title,
  description: customSystems.meta.description,
  path: customSystems.path,
  keywords: [
    'custom business management software',
    'custom software development mumbai',
    'approval workflow software',
    'custom crm and erp india',
    'dispatch and inventory management system',
    'whatsapp business automation software',
    'replace spreadsheets with software',
  ],
});

export default function CustomSystemsPage() {
  return <SystemPage data={customSystems} />;
}
