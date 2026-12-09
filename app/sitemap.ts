import { MetadataRoute } from "next";
import { site, work } from "@/data/site";
import {
  brand,
  clinic,
  customWeb,
  ecommerce,
  restaurant,
  staticSites,
} from "@/data/pages";
import { NON_INDEXABLE_ROUTES } from "@/lib/seoMetadata";

type SitemapEntryConfig = {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
  images?: string[];
};

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = site.url.replace(/\/+$/, "");
  const nonIndexablePathSet = new Set<string>(NON_INDEXABLE_ROUTES);
  const lastModified = new Date();

  const toImageUrl = (src: string) =>
    `${baseUrl}${encodeURI(src.startsWith("/") ? src : `/${src}`)}`;

  const entries: SitemapEntryConfig[] = [
    {
      path: "/",
      priority: 1,
      changeFrequency: "weekly",
      images: [
        "/og-counter.png",
        clinic.modules.screen.src,
        restaurant.modules.screen.src,
        "/custom/deal.png",
      ],
    },
    {
      path: clinic.path,
      priority: 0.9,
      changeFrequency: "weekly",
      images: [clinic.modules.screen.src],
    },
    {
      path: restaurant.path,
      priority: 0.9,
      changeFrequency: "weekly",
      images:
        restaurant.demo?.screens.map((s) => s.src) ?? [
          restaurant.modules.screen.src,
        ],
    },
    {
      path: staticSites.path,
      priority: 0.9,
      changeFrequency: "weekly",
      images: [staticSites.modules.screen.src],
    },
    {
      path: customWeb.path,
      priority: 0.9,
      changeFrequency: "weekly",
      images: [customWeb.modules.screen.src],
    },
    {
      path: ecommerce.path,
      priority: 0.9,
      changeFrequency: "weekly",
      images: [ecommerce.modules.screen.src],
    },
    {
      path: brand.path,
      priority: 0.9,
      changeFrequency: "weekly",
      images: [brand.modules.screen.src],
    },
    {
      path: "/our-work",
      priority: 0.9,
      changeFrequency: "weekly",
      images: [
        ...work.map((w) => w.image),
        "/custom/deal.png",
        "/custom/board.png",
        "/custom/conversation.png",
        "/custom/assistant.png",
      ],
    },
    {
      path: "/about",
      priority: 0.8,
      changeFrequency: "monthly",
    },
    {
      path: "/contact",
      priority: 0.8,
      changeFrequency: "monthly",
    },
    {
      path: "/pitchdecks",
      priority: 0.7,
      changeFrequency: "monthly",
    },
    {
      path: "/legal-notice",
      priority: 0.4,
      changeFrequency: "yearly",
    },
    {
      path: "/privacy-policy",
      priority: 0.4,
      changeFrequency: "yearly",
    },
    {
      path: "/terms",
      priority: 0.4,
      changeFrequency: "yearly",
    },
  ];

  return entries
    .filter((entry) => !nonIndexablePathSet.has(entry.path))
    .map((entry) => ({
      url: `${baseUrl}${entry.path}`,
      lastModified,
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
      ...(entry.images?.length
        ? { images: Array.from(new Set(entry.images)).map(toImageUrl) }
        : {}),
    }));
}
