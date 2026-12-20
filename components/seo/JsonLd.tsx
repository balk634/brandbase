import { masterConfig } from "@/config/master";
import { nav, site } from "@/data/site";

export function JsonLd() {
  const { metadata, contact } = masterConfig;
  const baseUrl = site.url.replace(/\/+$/, "");
  const sameAs = [contact.social.linkedin, contact.social.instagram].filter(Boolean);
  const toAbsoluteUrl = (path: string) =>
    `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;

  const catalogGroups = nav.groups.map((group) => ({
    "@type": "OfferCatalog",
    name: group.title,
    description: group.note,
    itemListElement: group.links
      .filter((link) => link.href.startsWith("/"))
      .map((service) => ({
        "@type": "Service",
        name: service.label,
        url: toAbsoluteUrl(service.href),
      })),
  }));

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
    image: `${baseUrl}/images/og/home.png`,
    description: site.description,
    foundingLocation: {
      "@type": "Place",
      name: `${site.city}, India`,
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
      "Restaurant management software",
      "Foodbase restaurant POS and KDS",
      "Custom business management systems",
      "Custom CRM development",
      "B2B portal and dealer software",
      "Customer and staff apps",
      "Next.js web development",
      "eCommerce development",
      "Brand management",
      "Workflow automation",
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
        availableLanguage: ["English", "Hindi", "Marathi"],
      },
    ],
    telephone: contact.phone,
    email: site.email,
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
