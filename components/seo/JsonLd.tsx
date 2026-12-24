import { masterConfig } from "@/config/master";
import { nav, site, systems } from "@/data/site";
import {
  brand,
  customWeb,
  ecommerce,
  staticSites,
} from "@/data/pages";
import { growth } from "@/data/growth";

export function JsonLd() {
  const { metadata, contact } = masterConfig;
  const baseUrl = site.url.replace(/\/+$/, "");
  const sameAs = [contact.social.linkedin, contact.social.instagram].filter(Boolean);
  const toAbsoluteUrl = (path: string) =>
    `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;

  const catalogGroups = [
    {
      "@type": "OfferCatalog",
      name: "Business Management Systems",
      description: "Software your staff run on, with flat hosting and no per-seat fees.",
      itemListElement: systems.items.map((sys) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "SoftwareApplication",
          name:
            sys.id === "clinic"
              ? "MedBase"
              : sys.id === "restaurant"
                ? "Foodbase"
                : "BrandBase Custom Systems",
          description: `${sys.what} ${sys.solves}`,
          applicationCategory: "BusinessApplication",
          operatingSystem: sys.id === "clinic" ? "Web, Android, iOS" : "Web",
          url: toAbsoluteUrl(sys.href),
        },
      })),
    },
    {
      "@type": "OfferCatalog",
      name: "Websites",
      description: "Fast websites, bookings, portals and online stores customers find.",
      itemListElement: [staticSites, customWeb, ecommerce].map((page) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: page.hero.where,
          description: page.meta.description,
          url: toAbsoluteUrl(page.path),
        },
      })),
    },
    {
      "@type": "OfferCatalog",
      name: "Growth and Brand",
      description: "Monthly social media management and visual identity stewardship.",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Social media management",
            description: growth.meta.description,
            url: toAbsoluteUrl(growth.path),
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: brand.hero.where,
            description: brand.meta.description,
            url: toAbsoluteUrl(brand.path),
          },
        },
      ],
    },
  ];

  const navigationLinks = nav.groups.flatMap((group) =>
    group.links
      .filter((link) => link.href.startsWith("/"))
      .map((link) => ({ name: link.label, href: link.href }))
  );

  const uniqueNavLinks = Array.from(
    new Map(navigationLinks.map((item) => [item.href, item])).values()
  );

  const teamMembers = masterConfig.about.showTeam
    ? masterConfig.about.team.map((member) => ({
        "@type": "Person",
        name: member.name,
        jobTitle: member.role,
        description: member.description,
        image: `${baseUrl}${member.image}`,
        worksFor: {
          "@id": `${baseUrl}/#organization`,
        },
      }))
    : [];

  const organizationNode: Record<string, unknown> = {
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${baseUrl}/#organization`,
    name: site.name,
    alternateName: "BrandBase Studio",
    legalName: "BrandBase",
    taxID: "10DHEPB0541R1ZN",
    url: baseUrl,
    logo: {
      "@type": "ImageObject",
      "@id": `${baseUrl}/#logo`,
      url: `${baseUrl}/favicon/web-app-manifest-512x512.png`,
      contentUrl: `${baseUrl}/favicon/web-app-manifest-512x512.png`,
      width: 512,
      height: 512,
      caption: "BrandBase Logo",
    },
    image: {
      "@type": "ImageObject",
      url: `${baseUrl}/images/og/home.png`,
      width: 1200,
      height: 630,
      caption: "BrandBase: software for clinics, restaurants and growing businesses, built in Mumbai",
    },
    description: site.description,
    foundingLocation: {
      "@type": "Place",
      name: `${site.city}, Maharashtra, India`,
    },
    areaServed: [
      {
        "@type": "Country",
        name: "India",
      },
      "Worldwide",
    ],
    knowsAbout: [
      "Clinic management software",
      "MedBase clinic system",
      "Dental, skin, hair and general clinic software",
      "Restaurant management software",
      "Foodbase restaurant POS and kitchen display system",
      "Commission-free online food ordering",
      "Custom business management systems",
      "Custom CRM development",
      "Customer and staff apps",
      "B2B portals and dealer software",
      "Premium static websites",
      "Next.js web development",
      "eCommerce development (Shopify, WooCommerce, Medusa, Saleor)",
      "Social media management",
      "Instagram, Facebook, YouTube, LinkedIn and Google Business Profile management",
      "Brand management and Figma identity kits",
      "WhatsApp Business API automation",
      "Local SEO and AI search readiness",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "BrandBase Systems & Services",
      itemListElement: catalogGroups,
    },
    address: {
      "@type": "PostalAddress",
      ...(contact.address.street || contact.address.locality
        ? {
            streetAddress: `${contact.address.street}${contact.address.locality ? ` ${contact.address.locality}` : ""}`,
          }
        : {}),
      addressLocality: contact.address.city,
      addressRegion: contact.address.state || "Maharashtra",
      ...(contact.address.postalCode ? { postalCode: contact.address.postalCode } : {}),
      addressCountry: "IN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: site.email,
        telephone: contact.phone,
        contactType: "sales",
        areaServed: ["IN", "Worldwide"],
        availableLanguage: ["English", "Hindi", "Marathi"],
      },
      {
        "@type": "ContactPoint",
        url: site.whatsapp,
        contactType: "customer support",
        areaServed: ["IN", "Worldwide"],
        availableLanguage: ["English", "Hindi", "Marathi"],
      },
    ],
    potentialAction: {
      "@type": "CommunicateAction",
      name: "Book a 15-minute call or send a scoping message",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${baseUrl}/contact`,
        actionPlatform: [
          "https://schema.org/DesktopWebPlatform",
          "https://schema.org/MobileWebPlatform",
        ],
      },
    },
    telephone: contact.phone,
    email: site.email,
    currenciesAccepted: "INR",
    paymentAccepted: "UPI, Bank Transfer, Card, Razorpay, Paytm",
    priceRange: "₹₹",
    sameAs,
  };

  if (teamMembers.length > 0) {
    organizationNode.founder = [teamMembers[0]];
    if (teamMembers.length > 1) {
      organizationNode.employee = teamMembers.slice(1);
    }
  }

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: site.name,
        description: site.description || metadata.description,
        inLanguage: "en-IN",
        publisher: {
          "@id": `${baseUrl}/#organization`,
        },
        copyrightHolder: {
          "@id": `${baseUrl}/#organization`,
        },
        hasPart: uniqueNavLinks.map((_, index) => ({
          "@id": `${baseUrl}/#nav-${index + 1}`,
        })),
      },
      organizationNode,
      ...uniqueNavLinks.map((link, index) => ({
        "@type": "SiteNavigationElement",
        "@id": `${baseUrl}/#nav-${index + 1}`,
        name: link.name,
        url: toAbsoluteUrl(link.href),
      })),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}
