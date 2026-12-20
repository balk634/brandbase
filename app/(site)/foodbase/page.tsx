import type { Metadata } from 'next';
import { restaurant } from '@/data/pages';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { SystemPage } from '@/components/site/SystemPage';

export const metadata: Metadata = buildSiteMetadata({
  title: restaurant.meta.title,
  description: restaurant.meta.description,
  path: restaurant.path,
  image: { url: '/images/og/foodbase.png', width: 1200, height: 630, alt: 'Foodbase restaurant software: table bookings, online orders, kitchen display and POS billing' },
  keywords: [
    'foodbase restaurant system',
    'restaurant management software india',
    'commission free online food ordering',
    'kitchen display system kds india',
    'table reservation system restaurant',
    'cafe pos billing software',
  ],
});

export default function RestaurantPage() {
  return <SystemPage data={restaurant} />;
}
