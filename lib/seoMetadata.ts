import type { Metadata } from "next";
import { masterConfig } from "@/config/master";
import { site } from "@/data/site";

export const NON_INDEXABLE_ROUTES = ["/calc", "/pricing"] as const;
const nonIndexablePathSet = new Set<string>(NON_INDEXABLE_ROUTES);

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
};

type SiteMetadataInput = PageMetadataInput & {
  ogType?: "website" | "article";
  image?: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
};

export function normalizePath(path: string) {
  if (!path || path === "/") return "/";
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized.replace(/\/+$/, "") || "/";
}

export function toAbsoluteUrl(url: string, base: string = masterConfig.metadata.baseUrl) {
  if (/^https?:\/\//i.test(url)) return url;
  const baseUrl = base.replace(/\/+$/, "");
  const normalizedPath = normalizePath(url);
  return `${baseUrl}${normalizedPath}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const canonicalPath = normalizePath(path);
  const shouldNoIndex = noIndex || nonIndexablePathSet.has(canonicalPath);
  const openGraphImages = masterConfig.metadata.openGraph.images?.map((image) => ({
    ...image,
    url: toAbsoluteUrl(image.url),
  }));
  const mergedKeywords = Array.from(
    new Set(
      (keywords ?? masterConfig.metadata.keywords)
        .map((keyword) => keyword.trim())
        .filter(Boolean)
    )
  );

  return {
    title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: toAbsoluteUrl(canonicalPath),
    },
    openGraph: {
      ...masterConfig.metadata.openGraph,
      url: toAbsoluteUrl(canonicalPath),
      title,
      description,
      images: openGraphImages,
    },
    twitter: {
      ...masterConfig.metadata.twitter,
      title,
      description,
      images: openGraphImages?.[0]?.url,
    },
    robots: shouldNoIndex
      ? {
          index: false,
          follow: true,
          googleBot: {
            index: false,
            follow: true,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-snippet": -1,
            "max-image-preview": "large",
            "max-video-preview": -1,
          },
        },
  };
}

const DEFAULT_SITE_OG_IMAGE = {
  url: "/images/og/home.png",
  width: 1200,
  height: 630,
  alt: "BrandBase: software for clinics, restaurants and growing businesses, built in Mumbai",
};

export function buildSiteMetadata({
  title,
  description,
  path,
  keywords,
  noIndex = false,
  ogType = "website",
  image = DEFAULT_SITE_OG_IMAGE,
}: SiteMetadataInput): Metadata {
  const canonicalPath = normalizePath(path);
  const canonicalUrl = toAbsoluteUrl(canonicalPath, site.url);
  const shouldNoIndex = noIndex || nonIndexablePathSet.has(canonicalPath);
  const ogImageUrl = toAbsoluteUrl(image.url, site.url);
  const markdownUrl =
    canonicalPath === "/"
      ? `${site.url}/llms.txt`
      : `${site.url}/api/agent-markdown?path=${encodeURIComponent(canonicalPath)}`;

  const mergedKeywords = keywords?.length
    ? Array.from(new Set(keywords.map((k) => k.trim()).filter(Boolean)))
    : undefined;

  return {
    title: { absolute: title },
    description,
    ...(mergedKeywords ? { keywords: mergedKeywords } : {}),
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    publisher: site.name,
    alternates: {
      canonical: canonicalUrl,
      ...(!shouldNoIndex
        ? {
            languages: {
              "en-IN": canonicalUrl,
              "x-default": canonicalUrl,
            },
            types: {
              "text/markdown": markdownUrl,
            },
          }
        : {}),
    },
    openGraph: {
      type: ogType,
      locale: "en_IN",
      siteName: site.name,
      url: canonicalUrl,
      title,
      description,
      images: [
        {
          url: ogImageUrl,
          width: image.width,
          height: image.height,
          alt: image.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
    robots: shouldNoIndex
      ? {
          index: false,
          follow: true,
          googleBot: {
            index: false,
            follow: true,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-snippet": -1,
            "max-image-preview": "large",
            "max-video-preview": -1,
          },
        },
  };
}
