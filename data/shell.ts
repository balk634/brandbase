// The few words that travel to the browser on every page: the studio's details, the navigation and the error page.
// Keep it small. Everything else the site shares is in data/site.ts, which re-exports these for server components.

export const site = {
  name: 'BrandBase',
  url: 'https://brandbase.in',
  title: 'BrandBase | Clinic, restaurant and custom business software',
  description:
    'Mumbai studio building MedBase for clinics, Foodbase for restaurants, and custom systems, CRMs and B2B software, plus the websites that bring customers in.',
  email: 'info@brandbase.in',
  phone: '+91 99391 46979',
  phoneHref: 'tel:+919939146979',
  whatsapp: 'https://wa.me/919939146979',
  city: 'Mumbai',
  cta: { label: 'Book a call', href: '/contact' },
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/brandbase-in/' },
    { label: 'Instagram', href: 'https://www.instagram.com/brandbase.in/' },
  ],
};

export type NavItem = { label: string; note: string; href: string };
export type NavEntry = { label: string; href: string; items?: undefined } | { label: string; items: NavItem[]; href?: undefined };

export const nav = {
  /** The header: three panels of bands, then plain links. Colours and pictures come from data/subjects.ts. */
  primary: [
    {
      label: 'Systems',
      items: [
        { label: 'MedBase', note: 'For clinics', href: '/medbase' },
        { label: 'Foodbase', note: 'For restaurants and cafés', href: '/foodbase' },
        { label: 'Custom systems', note: 'For any other business', href: '/custom-systems' },
      ],
    },
    {
      label: 'Websites',
      items: [
        { label: 'Premium static websites', note: 'Fast, hosted and kept up to date', href: '/website-solutions/premium-static-websites' },
        { label: 'Custom web design', note: 'Bookings, logins and dashboards', href: '/website-solutions/custom-web-design' },
        { label: 'eCommerce', note: 'Shopify or custom stores', href: '/website-solutions/ecommerce-development' },
      ],
    },
    {
      label: 'Growth',
      items: [
        { label: 'Social media', note: 'Planned, designed and posted for you', href: '/growth' },
        { label: 'Brand management', note: 'One look, everywhere you appear', href: '/growth-solutions/brand-management' },
      ],
    },
    { label: 'Work', href: '/our-work' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'About', href: '/about' },
  ] as NavEntry[],
  /** The structured data. The footer takes the studio links, the last group, from here. */
  groups: [
    {
      title: 'Systems',
      note: 'Software your staff run on',
      links: [
        { label: 'MedBase, for clinics', href: '/medbase' },
        { label: 'Foodbase, for restaurants', href: '/foodbase' },
        { label: 'Custom systems', href: '/custom-systems' },
      ],
    },
    {
      title: 'Websites and brand',
      note: 'What your customers see',
      links: [
        { label: 'Premium static websites', href: '/website-solutions/premium-static-websites' },
        { label: 'Custom web design', href: '/website-solutions/custom-web-design' },
        { label: 'eCommerce', href: '/website-solutions/ecommerce-development' },
        { label: 'Growth, for social media', href: '/growth' },
        { label: 'Brand management', href: '/growth-solutions/brand-management' },
      ],
    },
    {
      title: 'The studio',
      note: 'Who we are',
      links: [
        { label: 'Our work', href: '/our-work' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'About', href: '/about' },
        { label: 'Contact', href: '/contact' },
      ],
    },
  ],
  legal: [
    { label: 'Legal notice', href: '/legal-notice' },
    { label: 'Privacy', href: '/privacy-policy' },
    { label: 'Terms', href: '/terms' },
  ],
};

export const broken = {
  title: 'Something broke on our side.',
  body: 'Try again. If it still doesn’t open, message us and we’ll sort it out.',
  retry: 'Try again',
  whatsapp: 'WhatsApp us',
};
