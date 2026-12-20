import { site } from "@/data/site";

export const dynamic = "force-static";

const DISALLOWED_PATHS = [
  "/private/",
  "/admin/",
  "/pricing",
  "/pricing.md",
  "/calc",
];

export function GET() {
  const baseUrl = site.url.replace(/\/+$/, "");

  const blocks = [
    [
      "User-agent: *",
      "Allow: /",
      ...DISALLOWED_PATHS.map((p) => `Disallow: ${p}`),
    ].join("\n"),
    ["User-agent: CCBot", "Disallow: /"].join("\n"),
  ];

  const body =
    [
      ...blocks,
      `Sitemap: ${baseUrl}/sitemap.xml`,
      `# AI Context: ${baseUrl}/llms.txt`,
      `# Full AI Context: ${baseUrl}/llms-full.txt`,
    ].join("\n\n") + "\n";

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
