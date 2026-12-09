import type { Metadata } from 'next';
import { ecommerce } from '@/data/pages';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { SystemPage } from '@/components/site/SystemPage';

export const metadata: Metadata = buildSiteMetadata({
  title: ecommerce.meta.title,
  description: ecommerce.meta.description,
  path: ecommerce.path,
  keywords: [
    'ecommerce development india',
    'shopify store development mumbai',
    'headless next.js ecommerce',
    'woocommerce development india',
    'upi checkout ecommerce store',
  ],
});

export default function EcommercePage() {
  return <SystemPage data={ecommerce} />;
}
