import { MetadataRoute } from "next";
import { masterConfig } from "@/config/master";
import { NAVIGATION, FOOTER_COLUMNS } from "@/config/navigation";
import { NON_INDEXABLE_ROUTES } from "@/lib/seoMetadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = masterConfig.metadata.baseUrl;
  const nonIndexablePathSet = new Set<string>(NON_INDEXABLE_ROUTES);

  const siteLastModified = new Date();

  const staticPaths = new Set<string>();
  const addPath = (path: string) => {
    if (!path || typeof path !== "string") return;
    if (!path.startsWith("/")) return;
    const normalized = path !== "/" ? path.replace(/\/+$/, "") : "/";
    staticPaths.add(normalized);
  };

  addPath("/");
  addPath("/pitchdecks");
  addPath("/our-work");

  for (const item of NAVIGATION) {
    addPath(item.href);
    for (const sub of item.subItems ?? []) addPath(sub.href);
  }

  for (const col of FOOTER_COLUMNS) {
    for (const link of col.links) addPath(link.href);
  }

  const staticRoutes = Array.from(staticPaths).map((path) => {
    const depth = path === "/" ? 0 : path.split("/").filter(Boolean).length;
    const priority = path === "/" ? 1 : depth === 1 ? 0.9 : 0.8;

    return {
      url: `${baseUrl}${path}`,
      lastModified: siteLastModified,
      changeFrequency: "weekly" as const,
      priority,
    };
  }).filter((route) => !nonIndexablePathSet.has(new URL(route.url).pathname));

  return staticRoutes;
}
