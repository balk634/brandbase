import test from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import path from "node:path";
import { buildSiteMetadata, NON_INDEXABLE_ROUTES } from "@/lib/seoMetadata";
import { resolveRouteMarkdown } from "@/lib/agentMarkdown";
import { buildBreadcrumbNodes } from "@/components/seo/PageSchema";
import { site } from "@/data/site";

test("buildSiteMetadata - complete OG, Twitter, canonical, and AI markdown alternate", () => {
  const meta = buildSiteMetadata({
    title: "MedBase clinic software: queue, records and billing | BrandBase",
    description: "MedBase runs a general, dental or skin clinic from one place.",
    path: "/management-solutions/health",
    keywords: ["medbase", "clinic software"],
  });

  assert.deepStrictEqual(meta.title, {
    absolute: "MedBase clinic software: queue, records and billing | BrandBase",
  });
  assert.strictEqual(
    meta.alternates?.canonical,
    `${site.url}/management-solutions/health`
  );
  assert.strictEqual(
    (meta.alternates?.types as Record<string, string>)?.["text/markdown"],
    `${site.url}/api/agent-markdown?path=%2Fmanagement-solutions%2Fhealth`
  );

  const og = meta.openGraph as Record<string, unknown>;
  assert.strictEqual(og.type, "website");
  assert.strictEqual(og.locale, "en_IN");
  assert.strictEqual(og.siteName, site.name);
  assert.strictEqual(og.url, `${site.url}/management-solutions/health`);

  const tw = meta.twitter as Record<string, unknown>;
  assert.strictEqual(tw.card, "summary_large_image");
  assert.strictEqual(tw.title, "MedBase clinic software: queue, records and billing | BrandBase");
});

test("buildSiteMetadata - respects NON_INDEXABLE_ROUTES", () => {
  for (const route of NON_INDEXABLE_ROUTES) {
    const meta = buildSiteMetadata({
      title: "Private Route",
      description: "Private description",
      path: route,
    });
    assert.deepStrictEqual(meta.robots, {
      index: false,
      follow: true,
      googleBot: { index: false, follow: true },
    });
    assert.strictEqual(meta.alternates?.types, undefined);
  }
});

test("buildBreadcrumbNodes - filters non-linked group labels and builds valid BreadcrumbList", () => {
  const node = buildBreadcrumbNodes("/management-solutions/health", "Clinic system", [
    { label: "Home", href: "/" },
    { label: "Back office" },
    { label: "Clinic system" },
  ]);

  assert.ok(node);
  assert.strictEqual(node["@type"], "BreadcrumbList");
  assert.strictEqual(node.itemListElement.length, 2);
  assert.strictEqual(node.itemListElement[0].item, site.url);
  assert.strictEqual(
    node.itemListElement[1].item,
    `${site.url}/management-solutions/health`
  );
});

test("resolveRouteMarkdown - returns page-specific markdown for every indexable route", () => {
  const routes = [
    "/",
    "/management-solutions/health",
    "/management-solutions/food-hospitality",
    "/website-solutions/premium-static-websites",
    "/website-solutions/custom-web-design",
    "/website-solutions/ecommerce-development",
    "/growth-solutions/brand-management",
    "/our-work",
    "/about",
    "/contact",
  ];

  for (const route of routes) {
    const res = resolveRouteMarkdown(route);
    assert.strictEqual(res.found, true, `${route} should be found`);
    assert.strictEqual(res.noIndex, false, `${route} should be indexable`);
    assert.ok(res.markdown.length > 200, `${route} markdown should be substantial`);
  }

  const pricing = resolveRouteMarkdown("/pricing");
  assert.strictEqual(pricing.found, true);
  assert.strictEqual(pricing.noIndex, true);

  const missing = resolveRouteMarkdown("/does-not-exist-xyz");
  assert.strictEqual(missing.found, false);
});

test("AI discovery files exist and exclude retired URLs", () => {
  const llms = fs.readFileSync(path.join(process.cwd(), "public", "llms.txt"), "utf8");
  const wellKnownLlms = fs.readFileSync(
    path.join(process.cwd(), "public", ".well-known", "llms.txt"),
    "utf8"
  );
  const llmsFull = fs.readFileSync(
    path.join(process.cwd(), "public", "llms-full.txt"),
    "utf8"
  );

  assert.strictEqual(llms, wellKnownLlms, "llms.txt and .well-known/llms.txt must match");
  assert.ok(llmsFull.length > 10000, "llms-full.txt should be comprehensive");
  for (const retired of ["/management-solutions/education", "/blog", "/process"]) {
    assert.ok(!llms.includes(retired), `llms.txt must not reference retired ${retired}`);
  }
});
