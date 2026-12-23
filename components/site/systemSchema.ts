import type { SystemPage as Data } from '@/data/pages';
import { site } from '@/data/site';

/** Structured data for a system page: the service, the product with its price range (MedBase, Foodbase, custom) and the FAQ. */
export function systemSchema(data: Data): Record<string, unknown>[] {
  const baseUrl = site.url.replace(/\/+$/, '');
  const pageUrl = `${baseUrl}${data.path}`;

  const offerItems =
    data.modules.planOptions?.map((p) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: p.label,
        description: p.summary,
      },
    })) ??
    data.modules.platforms?.map((p) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: p.label,
        description: p.note,
      },
    })) ??
    data.modules.items.map((m) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: m.name,
        description: m.line,
      },
    }));

  const serviceNode: Record<string, unknown> = {
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: data.hero.where,
    description: data.meta.description,
    url: pageUrl,
    provider: { '@id': `${baseUrl}/#organization` },
    areaServed: [{ '@type': 'Country', name: 'India' }, 'Worldwide'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${data.hero.where} Modules & Plans`,
      itemListElement: offerItems,
    },
  };

  // Products with their own name, demo and price range. Prices match the pricing page.
  const products: Record<string, { name: string; sub: string; os: string; demo?: string; audience: string; min: number; max?: number }> = {
    '/medbase': { name: 'MedBase', sub: 'Clinic Management Software', os: 'Web, Android, iOS', demo: 'https://medbase.brandbase.in', audience: 'General, skin, hair and dental clinics', min: 18000, max: 32000 },
    '/foodbase': { name: 'Foodbase', sub: 'Restaurant Management & POS Software', os: 'Web', demo: 'https://foodbase.brandbase.in', audience: 'Restaurants, cafés, cloud kitchens and bakeries', min: 18000, max: 30000 },
    '/custom-systems': { name: 'BrandBase custom systems', sub: 'Custom Business Software, CRM and B2B Portals', os: 'Web', audience: 'Businesses that need software built around their own workflow', min: 15000 },
  };
  const product = products[data.path];
  const screenshots = (data.demo?.screens.filter((x) => !x.placeholder) ?? [data.modules.screen]).map((x) => ({
    '@type': 'ImageObject',
    url: `${baseUrl}${x.src}`,
    caption: x.caption,
    description: x.alt,
    width: x.width,
    height: x.height,
  }));

  const softwareNode: Record<string, unknown> | null = product
    ? {
        '@type': 'SoftwareApplication',
        '@id': `${pageUrl}#software`,
        name: product.name,
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: product.sub,
        operatingSystem: product.os,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        ...(product.demo ? { sameAs: product.demo } : {}),
        description: data.meta.description,
        inLanguage: 'en-IN',
        featureList: data.modules.items.map((m) => `${m.name}: ${m.line}`),
        screenshot: screenshots,
        image: screenshots[0]?.url,
        audience: { '@type': 'BusinessAudience', audienceType: product.audience },
        countriesSupported: 'IN',
        provider: { '@id': `${baseUrl}/#organization` },
        publisher: { '@id': `${baseUrl}/#organization` },
        offers: {
          '@type': 'Offer',
          url: `${baseUrl}/contact`,
          priceCurrency: 'INR',
          price: String(product.min),
          availability: 'https://schema.org/InStock',
          seller: { '@id': `${baseUrl}/#organization` },
          priceSpecification: {
            '@type': 'PriceSpecification',
            minPrice: product.min,
            ...(product.max ? { maxPrice: product.max } : {}),
            priceCurrency: 'INR',
          },
        },
      }
    : null;

  const faqNode: Record<string, unknown> = {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: data.faq.items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return [serviceNode, ...(softwareNode ? [softwareNode] : []), faqNode];
}
