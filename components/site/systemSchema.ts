import type { SystemPage as Data } from '@/data/pages';
import { custom } from '@/data/custom';
import { foodbase } from '@/data/foodbase';
import { medbase } from '@/data/medbase';
import { site } from '@/data/site';

/** Structured data for a system or service page: the Service, the SoftwareApplication (for products), and matching FAQPage. */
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
    serviceType: data.hero.where,
    description: data.meta.description,
    url: pageUrl,
    provider: { '@id': `${baseUrl}/#organization` },
    termsOfService: `${baseUrl}/terms`,
    areaServed: [{ '@type': 'Country', name: 'India' }, 'Worldwide'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${data.hero.where} Modules & Plans`,
      itemListElement: offerItems,
    },
  };

  // Products with their own name, demo and starting price (a month). Prices match data/medbase.ts, data/foodbase.ts & /pricing;
  // custom systems publish no price.
  const products: Record<
    string,
    {
      name: string;
      sub: string;
      os: string;
      demo?: string;
      audience: string;
      monthlyFrom?: number;
      priceNote?: string;
      languages?: string[];
      extraFeatures?: string[];
    }
  > = {
    '/medbase': {
      name: 'MedBase',
      sub: 'Clinic Management Software',
      os: 'Web, Android, iOS',
      demo: 'https://medbase.brandbase.in',
      audience: medbase.kinds.items.map((k) => `${k.name} clinics`).join(', '),
      monthlyFrom: 3999,
      priceNote: 'Pricing starts at ₹3,999 a month. No per-doctor fees.',
      languages: ['en-IN', 'hi-IN', 'mr-IN'],
      extraFeatures: medbase.kinds.items.map((k) => `${k.name}: ${k.line}`),
    },
    '/foodbase': {
      name: 'Foodbase',
      sub: 'Restaurant Management & POS Software',
      os: 'Web',
      demo: 'https://foodbase.brandbase.in',
      audience: 'Independent restaurants, cafés, cloud kitchens, bakeries and multi-outlet groups',
      monthlyFrom: 2499,
      priceNote: 'Pricing starts at ₹2,499 a month. No commission on online orders.',
      languages: ['en-IN'],
      extraFeatures: foodbase.delivery.facts.map((f) => `${f.name}: ${f.line}`),
    },
    '/custom-systems': {
      name: 'BrandBase custom systems',
      sub: 'Custom Business Software, CRM and B2B Portals',
      os: 'Web',
      audience: 'Businesses replacing spreadsheets and WhatsApp groups with tailored software',
      languages: ['en-IN'],
      extraFeatures: [
        ...custom.build.kinds.map((k) => `${k.name}: ${k.line}`),
        ...custom.examples.items.map((x) => `Example build (${x.name}): ${x.line}`),
      ],
    },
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
        inLanguage: product.languages ?? 'en-IN',
        featureList: [
          ...data.modules.items.map((m) => `${m.name}: ${m.line}`),
          ...(product.extraFeatures ?? []),
        ],
        screenshot: screenshots,
        image: screenshots[0]?.url,
        audience: { '@type': 'BusinessAudience', audienceType: product.audience },
        countriesSupported: 'IN',
        provider: { '@id': `${baseUrl}/#organization` },
        publisher: { '@id': `${baseUrl}/#organization` },
        ...(product.monthlyFrom
          ? {
              offers: {
                '@type': 'Offer',
                url: `${baseUrl}/pricing`,
                priceCurrency: 'INR',
                description: product.priceNote,
                availability: 'https://schema.org/InStock',
                seller: { '@id': `${baseUrl}/#organization` },
                priceSpecification: {
                  '@type': 'UnitPriceSpecification',
                  minPrice: product.monthlyFrom,
                  priceCurrency: 'INR',
                  unitCode: 'MON',
                },
              },
            }
          : {}),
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
