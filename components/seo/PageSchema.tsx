import { site } from "@/data/site";

export type CrumbItem = {
  label: string;
  href?: string;
};

type PageSchemaProps = {
  path: string;
  title: string;
  description: string;
  pageType?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  crumbs?: CrumbItem[];
  imageUrl?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageCaption?: string;
  dateModified?: string;
  speakableSelectors?: string[];
  extra?: Record<string, unknown>[];
};

function toAbsoluteUrl(path: string) {
  const baseUrl = site.url.replace(/\/+$/, "");
  if (!path || path === "/") return baseUrl;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${baseUrl}${normalized.replace(/\/+$/, "")}`;
}

export function buildBreadcrumbNodes(path: string, title: string, crumbs?: CrumbItem[]) {
  const pageUrl = toAbsoluteUrl(path);
  const items: Array<{ name: string; url: string }> = [];

  if (crumbs && crumbs.length > 0) {
    for (let i = 0; i < crumbs.length; i++) {
      const c = crumbs[i];
      const isLast = i === crumbs.length - 1;
      if (c.href) {
        items.push({ name: c.label, url: toAbsoluteUrl(c.href) });
      } else if (isLast) {
        items.push({ name: c.label, url: pageUrl });
      }
    }
  } else if (path !== "/") {
    items.push({ name: "Home", url: toAbsoluteUrl("/") });
    items.push({ name: title, url: pageUrl });
  }

  if (items.length < 2) return null;

  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function PageSchema({
  path,
  title,
  description,
  pageType = "WebPage",
  crumbs,
  imageUrl = "/images/og/home.png",
  imageWidth = 1200,
  imageHeight = 630,
  imageCaption,
  dateModified,
  speakableSelectors = [".h-hero", ".lead", ".faq__a"],
  extra = [],
}: PageSchemaProps) {
  const baseUrl = site.url.replace(/\/+$/, "");
  const pageUrl = toAbsoluteUrl(path);
  const resolvedImage = /^https?:\/\//i.test(imageUrl)
    ? imageUrl
    : `${baseUrl}${imageUrl.startsWith("/") ? imageUrl : `/${imageUrl}`}`;

  const breadcrumbNode = buildBreadcrumbNodes(path, title, crumbs);

  const webPageNode: Record<string, unknown> = {
    "@type": pageType,
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: title,
    description,
    inLanguage: "en-IN",
    ...(dateModified ? { dateModified } : {}),
    isPartOf: { "@id": `${baseUrl}/#website` },
    about: { "@id": `${baseUrl}/#organization` },
    publisher: { "@id": `${baseUrl}/#organization` },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: resolvedImage,
      width: imageWidth,
      height: imageHeight,
      ...(imageCaption ? { caption: imageCaption } : {}),
    },
    ...(speakableSelectors.length > 0
      ? {
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: speakableSelectors,
          },
        }
      : {}),
  };

  if (breadcrumbNode) {
    webPageNode.breadcrumb = { "@id": `${pageUrl}#breadcrumb` };
  }

  const graph = [
    webPageNode,
    ...(breadcrumbNode ? [breadcrumbNode] : []),
    ...extra,
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}
