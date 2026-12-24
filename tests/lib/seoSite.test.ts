import test from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import path from "node:path";
import { buildSiteMetadata, NON_INDEXABLE_ROUTES } from "@/lib/seoMetadata";
import { buildFullLlmsCompendium, prefersMarkdown, resolveRouteMarkdown } from "@/lib/agentMarkdown";
import { GET as getRobotsTxt } from "@/app/robots.txt/route";
import { buildBreadcrumbNodes } from "@/components/seo/PageSchema";
import { site } from "@/data/site";

test("buildSiteMetadata - complete OG, Twitter, canonical, and AI markdown alternate", () => {
  const meta = buildSiteMetadata({
    title: "MedBase clinic software: queue, records and billing | BrandBase",
    description: "MedBase runs a general, dental or skin clinic from one place.",
    path: "/medbase",
    keywords: ["medbase", "clinic software"],
  });

  assert.deepStrictEqual(meta.title, {
    absolute: "MedBase clinic software: queue, records and billing | BrandBase",
  });
  assert.strictEqual(
    meta.alternates?.canonical,
    `${site.url}/medbase`
  );
  assert.strictEqual(
    (meta.alternates?.types as Record<string, string>)?.["text/markdown"],
    `${site.url}/api/agent-markdown?path=%2Fmedbase`
  );

  const og = meta.openGraph as Record<string, unknown>;
  assert.strictEqual(og.type, "website");
  assert.strictEqual(og.locale, "en_IN");
  assert.strictEqual(og.siteName, site.name);
  assert.strictEqual(og.url, `${site.url}/medbase`);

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
  const node = buildBreadcrumbNodes("/medbase", "Clinic system", [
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
    `${site.url}/medbase`
  );
});

test("resolveRouteMarkdown - returns page-specific markdown for every indexable route", () => {
  const routes = [
    "/",
    "/medbase",
    "/foodbase",
    "/custom-systems",
    "/website-solutions/premium-static-websites",
    "/website-solutions/custom-web-design",
    "/website-solutions/ecommerce-development",
    "/growth-solutions/brand-management",
    "/growth",
    "/our-work",
    "/about",
    "/contact",
  ];

  for (const route of routes) {
    const res = resolveRouteMarkdown(route);
    assert.strictEqual(res.found, true, `${route} should be found`);
    assert.strictEqual(res.noIndex, false, `${route} should be indexable`);
    assert.ok(res.markdown.length > 200, `${route} markdown should be substantial`);
    assert.ok(
      !res.markdown.includes("booking.brandbase.in"),
      `${route} markdown must not cite unlinked booking subdomain`
    );
  }

  const medbaseMd = resolveRouteMarkdown("/medbase").markdown;
  assert.ok(medbaseMd.includes("₹18,000 to ₹32,000"), "/medbase markdown should include setup price range");
  assert.ok(medbaseMd.includes("English, Hindi, Marathi"), "/medbase markdown should list patient portal languages");

  const foodbaseMd = resolveRouteMarkdown("/foodbase").markdown;
  assert.ok(foodbaseMd.includes("₹18,000 to ₹30,000"), "/foodbase markdown should include setup price range");
  assert.ok(foodbaseMd.includes("Telegram"), "/foodbase markdown should mention Telegram alerts");

  const customMd = resolveRouteMarkdown("/custom-systems").markdown;
  assert.ok(customMd.includes("From ₹15,000"), "/custom-systems markdown should include starting price");
  assert.ok(customMd.includes("A recruiting desk"), "/custom-systems markdown should include recruiting desk example");
  assert.ok(customMd.includes("A deal tracker"), "/custom-systems markdown should include deal tracker example");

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
  // llms-full.txt is served by app/llms-full.txt/route.ts, built from the same data
  const llmsFull = buildFullLlmsCompendium();

  assert.strictEqual(llms, wellKnownLlms, "llms.txt and .well-known/llms.txt must match");
  assert.ok(llmsFull.length > 10000, "llms-full.txt should be comprehensive");
  for (const retired of [
    "/management-solutions/education",
    "/management-solutions/health",
    "/management-solutions/food-hospitality",
    "clinic.brandbase.in",
    "table.brandbase.in",
    "/blog",
    "/process",
  ]) {
    assert.ok(!llms.includes(retired), `llms.txt must not reference old/retired ${retired}`);
    assert.ok(!llmsFull.includes(retired), `llms-full.txt must not reference old/retired ${retired}`);
  }
  for (const current of ["/medbase", "/foodbase", "medbase.brandbase.in", "foodbase.brandbase.in"]) {
    assert.ok(llms.includes(current), `llms.txt must include ${current}`);
    assert.ok(llmsFull.includes(current), `llms-full.txt must include ${current}`);
  }
});

test("robots.txt separates AI search vs training bots and disallows pricing/calc", async () => {
  const res = getRobotsTxt();
  const body = await res.text();

  assert.strictEqual(res.status, 200);
  assert.ok(body.includes(`Sitemap: ${site.url}/sitemap.xml`));
  for (const allowedBot of ["Googlebot", "Bingbot", "OAI-SearchBot", "Claude-SearchBot", "PerplexityBot"]) {
    assert.ok(
      body.includes(`User-agent: ${allowedBot}\nAllow: /\nDisallow: /private/\nDisallow: /admin/\nDisallow: /pricing\nDisallow: /pricing.md\nDisallow: /calc`),
      `Must allow ${allowedBot} while repeating disallowed paths`
    );
  }
  for (const blockedBot of ["CCBot", "GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "Bytespider"]) {
    assert.ok(body.includes(`User-agent: ${blockedBot}\nDisallow: /`), `Must disallow training bot ${blockedBot}`);
  }
  assert.ok(body.includes("Disallow: /pricing"), "Must disallow /pricing in robots.txt");
  assert.ok(body.includes("Disallow: /calc"), "Must disallow /calc in robots.txt");
  assert.ok(!body.includes("Content-Signal:"), "Must not emit unknown Content-Signal directive in robots.txt");
});

test("buildSiteMetadata - homepage exposes consistent text/markdown alternate", () => {
  const meta = buildSiteMetadata({
    title: site.title,
    description: site.description,
    path: "/",
  });
  assert.strictEqual(
    (meta.alternates?.types as Record<string, string>)?.["text/markdown"],
    `${site.url}/api/agent-markdown?path=%2F`
  );
});

test("dedicated OG images exist for all indexable primary pages", () => {
  const expected = [
    "home.png",
    "medbase.png",
    "foodbase.png",
    "custom-systems.png",
    "static-websites.png",
    "custom-web-design.png",
    "ecommerce.png",
    "growth.png",
    "brand-management.png",
    "our-work.png",
    "about.png",
    "contact.png",
  ];
  for (const file of expected) {
    const filePath = path.join(process.cwd(), "public", "images", "og", file);
    assert.ok(fs.existsSync(filePath), `Missing OG image: ${file}`);
  }
});

test("prefersMarkdown - negotiates strictly when markdown outranks HTML", () => {
  assert.strictEqual(prefersMarkdown("text/markdown"), true);
  assert.strictEqual(prefersMarkdown("text/markdown;q=1.0, text/html;q=0.5"), true);
  assert.strictEqual(prefersMarkdown("text/html, application/xhtml+xml, text/markdown;q=0.1"), false);
  assert.strictEqual(prefersMarkdown("text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"), false);
  assert.strictEqual(prefersMarkdown("*/*"), false);
  assert.strictEqual(prefersMarkdown(""), false);
});
