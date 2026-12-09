import { site } from "@/data/site";

export const dynamic = "force-static";

const PROTECTED_PATHS = [
  "/private/",
  "/admin/",
  "/calc",
  "/pricing",
  "/pricing.md",
];

const SEARCH_AND_AI_AGENTS = [
  "*",
  "Googlebot",
  "Google-Extended",
  "GoogleOther",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "Applebot",
  "Applebot-Extended",
  "Meta-ExternalAgent",
  "DuckAssistBot",
  "Amazonbot",
];

export function GET() {
  const baseUrl = site.url.replace(/\/+$/, "");

  const blocks = SEARCH_AND_AI_AGENTS.map((agent) => {
    const lines = [
      `User-agent: ${agent}`,
      "Content-Signal: ai-train=no, search=yes, ai-input=yes",
      "Allow: /",
      ...PROTECTED_PATHS.map((p) => `Disallow: ${p}`),
    ];
    return lines.join("\n");
  });

  blocks.push(["User-agent: CCBot", "Disallow: /"].join("\n"));

  const body = [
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
