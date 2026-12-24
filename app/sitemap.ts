import { MetadataRoute } from "next";
import { site, work } from "@/data/site";
import { growth } from "@/data/growth";
import {
  brand,
  clinic,
  customSystems,
  customWeb,
  ecommerce,
  restaurant,
  staticSites,
} from "@/data/pages";
import { NON_INDEXABLE_ROUTES } from "@/lib/seoMetadata";

export const dynamic = "force-static";

type SitemapEntryConfig = {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
  lastModified: string;
  images?: string[];
};

// Grounded in actual content modification dates across routes.
const REVAMP_LAST_MOD = "2026-12-23";
const CUSTOM_LAST_MOD = "2026-12-24";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = site.url.replace(/\/+$/, "");
  const nonIndexablePathSet = new Set<string>(NON_INDEXABLE_ROUTES);

  const toImageUrl = (src: string) =>
    `${baseUrl}${encodeURI(src.startsWith("/") ? src : `/${src}`)}`;

  const entries: SitemapEntryConfig[] = [
    {
      path: "/",
      priority: 1,
      changeFrequency: "weekly",
      lastModified: REVAMP_LAST_MOD,
      images: [
        "/images/og/home.png",
        clinic.modules.screen.src,
        restaurant.modules.screen.src,
        "/images/products/custom/deal.png",
      ],
    },
    {
      path: clinic.path,
      priority: 0.9,
      changeFrequency: "weekly",
      lastModified: REVAMP_LAST_MOD,
      images: [
        "/images/og/medbase.png",
        ...(clinic.demo?.screens.map((s) => s.src) ?? [clinic.modules.screen.src]),
      ],
    },
    {
      path: restaurant.path,
      priority: 0.9,
      changeFrequency: "weekly",
      lastModified: REVAMP_LAST_MOD,
      images: [
        "/images/og/foodbase.png",
        ...(restaurant.demo?.screens.map((s) => s.src) ?? [
          restaurant.modules.screen.src,
        ]),
      ],
    },
    {
      path: customSystems.path,
      priority: 0.9,
      changeFrequency: "weekly",
      lastModified: CUSTOM_LAST_MOD,
      images: [
        "/images/og/custom-systems.png",
        ...(customSystems.demo?.screens.map((s) => s.src) ?? [
          customSystems.modules.screen.src,
        ]),
      ],
    },
    {
      path: staticSites.path,
      priority: 0.9,
      changeFrequency: "weekly",
      lastModified: REVAMP_LAST_MOD,
      images: ["/images/og/static-websites.png", staticSites.modules.screen.src],
    },
    {
      path: customWeb.path,
      priority: 0.9,
      changeFrequency: "weekly",
      lastModified: REVAMP_LAST_MOD,
      images: ["/images/og/custom-web-design.png", customWeb.modules.screen.src],
    },
    {
      path: ecommerce.path,
      priority: 0.9,
      changeFrequency: "weekly",
      lastModified: REVAMP_LAST_MOD,
      images: ["/images/og/ecommerce.png", ecommerce.modules.screen.src],
    },
    {
      path: growth.path,
      priority: 0.9,
      changeFrequency: "weekly",
      lastModified: REVAMP_LAST_MOD,
      images: [
        "/images/og/growth.png",
        "/images/growth/dental.png",
        "/images/growth/bakery.png",
      ],
    },
    {
      path: brand.path,
      priority: 0.9,
      changeFrequency: "weekly",
      lastModified: REVAMP_LAST_MOD,
      images: ["/images/og/brand-management.png", brand.modules.screen.src],
    },
    {
      path: "/our-work",
      priority: 0.9,
      changeFrequency: "weekly",
      lastModified: REVAMP_LAST_MOD,
      images: [
        "/images/og/our-work.png",
        ...work.map((w) => w.image),
        "/images/products/custom/deal.png",
        "/images/products/custom/conversation.png",
        "/images/products/custom/board.png",
      ],
    },
    {
      path: "/about",
      priority: 0.8,
      changeFrequency: "monthly",
      lastModified: REVAMP_LAST_MOD,
      images: ["/images/og/about.png"],
    },
    {
      path: "/contact",
      priority: 0.8,
      changeFrequency: "monthly",
      lastModified: REVAMP_LAST_MOD,
      images: ["/images/og/contact.png"],
    },
    {
      path: "/legal-notice",
      priority: 0.4,
      changeFrequency: "yearly",
      lastModified: REVAMP_LAST_MOD,
    },
    {
      path: "/privacy-policy",
      priority: 0.4,
      changeFrequency: "yearly",
      lastModified: REVAMP_LAST_MOD,
    },
    {
      path: "/terms",
      priority: 0.4,
      changeFrequency: "yearly",
      lastModified: REVAMP_LAST_MOD,
    },
  ];

  return entries
    .filter((entry) => !nonIndexablePathSet.has(entry.path))
    .map((entry) => ({
      url: `${baseUrl}${entry.path}`,
      lastModified: new Date(`${entry.lastModified}T00:00:00.000Z`),
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
      ...(entry.images?.length
        ? { images: Array.from(new Set(entry.images)).map(toImageUrl) }
        : {}),
    }));
}
