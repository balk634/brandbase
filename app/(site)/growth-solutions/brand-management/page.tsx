import type { Metadata } from 'next';
import { brand } from '@/data/pages';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { SystemPage } from '@/components/site/SystemPage';

export const metadata: Metadata = buildSiteMetadata({
  title: brand.meta.title,
  description: brand.meta.description,
  path: brand.path,
  keywords: [
    'brand management agency mumbai',
    'social media growth agency india',
    'short form video reels editing',
    'figma brand identity kit',
    'founder linkedin personal branding',
  ],
});

export default function BrandManagementPage() {
  return <SystemPage data={brand} />;
}
