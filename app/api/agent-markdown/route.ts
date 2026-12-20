import { NextRequest, NextResponse } from "next/server";
import { resolveRouteMarkdown } from "@/lib/agentMarkdown";

export const dynamic = "force-dynamic";

function estimateTokens(text: string): number {
  return Math.ceil(text.length / 4);
}

const LINK_HEADER =
  '</.well-known/api-catalog>; rel="api-catalog", </llms.txt>; rel="describedby"; type="text/markdown", </llms-full.txt>; rel="alternate"; type="text/markdown"';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const headerPath = request.headers.get("x-agent-path");
  const rawPath = headerPath || searchParams.get("path") || "/";

  const { markdown, found } = resolveRouteMarkdown(rawPath);
  const tokenCount = estimateTokens(markdown);

  const headers: Record<string, string> = {
    "Content-Type": "text/markdown; charset=utf-8",
    "X-Markdown-Tokens": tokenCount.toString(),
    "Content-Signal": "ai-train=no, search=yes, ai-input=yes",
    // Prevent search engines from indexing alternate markdown API URLs discovered
    // via <link rel="alternate" type="text/markdown">; HTML pages remain canonical.
    "X-Robots-Tag": "noindex, nofollow",
    Vary: "Accept",
    "Cache-Control": found
      ? "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400"
      : "no-store",
    Link: LINK_HEADER,
  };

  return new NextResponse(markdown, {
    status: found ? 200 : 404,
    headers,
  });
}
