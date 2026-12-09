import { site } from "@/data/site";

type ServiceSchemaProps = {
  name: string;
  description: string;
  path: string;
  serviceType?: string;
  offers?: Array<{
    name: string;
    description: string;
    price?: number;
    priceCurrency?: string;
    unitText?: string;
  }>;
};

export function ServiceSchema({
  name,
  description,
  path,
  serviceType,
  offers,
}: ServiceSchemaProps) {
  const baseUrl = site.url.replace(/\/+$/, "");
  const normalizedPath = path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`;
  const serviceUrl = `${baseUrl}${normalizedPath === "/" ? "" : normalizedPath}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceUrl}#service`,
    name,
    description,
    ...(serviceType ? { serviceType } : {}),
    url: serviceUrl,
    provider: {
      "@id": `${baseUrl}/#organization`,
    },
    areaServed: [
      {
        "@type": "Country",
        name: "India",
      },
      "Worldwide",
    ],
    ...(offers && offers.length > 0
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${name} Options`,
            itemListElement: offers.map((offer) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: offer.name,
                description: offer.description,
              },
              ...(offer.price
                ? {
                    priceSpecification: {
                      "@type": "UnitPriceSpecification",
                      price: offer.price,
                      priceCurrency: offer.priceCurrency || "INR",
                      ...(offer.unitText ? { unitText: offer.unitText } : {}),
                    },
                  }
                : {}),
            })),
          },
        }
      : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}
