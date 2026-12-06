import type { Metadata } from 'next';
import { SITE_OG_IMAGES, restaurant } from '@/data/pages';
import { SystemPage } from '@/components/site/SystemPage';

export const metadata: Metadata = {
  title: { absolute: restaurant.meta.title },
  description: restaurant.meta.description,
  alternates: { canonical: restaurant.path },
  openGraph: { title: restaurant.meta.title, description: restaurant.meta.description, url: restaurant.path, images: SITE_OG_IMAGES },
};

export default function RestaurantPage() {
  return <SystemPage data={restaurant} />;
}
