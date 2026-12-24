import { site } from "@/data/site";

export const dynamic = "force-static";

const DISALLOWED_PATHS = [
  "/private/",
  "/admin/",
  "/pricing",
  "/pricing.md",
  "/calc",
];

// Explicit allowlist for search, citation, and live user-fetch bots.
// Each named group repeats DISALLOWED_PATHS because specific user-agent rules override "*".
const ALLOWED_SEARCH_BOTS = [
  "Googlebot",
  "Bingbot",
  "Applebot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
];

// Aligned with Content-Signal: ai-train=no, search=yes, ai-input=yes.
// Blocking Google-Extended, GPTBot, and ClaudeBot only opts out of model training;
// it does NOT affect Google Search, AI Overviews, ChatGPT Search, or Claude Search.
const BLOCKED_TRAINING_BOTS = [
  "CCBot",
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
  "Bytespider",
];

export function GET() {
  const baseUrl = site.url.replace(/\/+$/, "");

  const allowBlock = (agent: string) =>
    [
      `User-agent: ${agent}`,
      "Allow: /",
      ...DISALLOWED_PATHS.map((p) => `Disallow: ${p}`),
    ].join("\n");

  const blockAll = (agent: string) => [`User-agent: ${agent}`, "Disallow: /"].join("\n");

  const blocks = [
    allowBlock("*"),
    ...ALLOWED_SEARCH_BOTS.map(allowBlock),
    ...BLOCKED_TRAINING_BOTS.map(blockAll),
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
